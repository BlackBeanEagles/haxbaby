export function validateNote(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const message = value.normalize('NFKC').replace(/\s+/g, ' ').trim();
  if (
    message.length < 3 ||
    message.length > 180 ||
    /[<>]|https?:|www\.|\S+@\S+|\p{Cc}/iu.test(message)
  )
    return null;
  return message;
}
const json = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
export async function handleGuestbook(
  request: Request,
  env: { DB?: D1Database; GUESTBOOK_MODERATOR_ID?: string; OFFICE_PROXY_SECRET?: string },
) {
  const url = new URL(request.url);
  if (!env.DB)
    return json({ error: 'The guestbook is taking a short break. Please try again later.' }, 503);
  const identity = request.headers.get('oai-authenticated-user-id');
  const moderator = Boolean(
    identity && env.GUESTBOOK_MODERATOR_ID && identity === env.GUESTBOOK_MODERATOR_ID,
  );
  if (request.method === 'GET') {
    const pending = url.searchParams.get('review') === '1';
    if (pending && !moderator)
      return json({ error: 'Only the office keeper can review notes.' }, 403);
    const result = await env.DB.prepare(
      'SELECT id,message,created_at FROM guestbook_notes WHERE status = ? ORDER BY created_at DESC LIMIT 30',
    )
      .bind(pending ? 'pending' : 'approved')
      .all();
    return json({ notes: result.results, canReview: moderator });
  }
  if (!['POST', 'PATCH'].includes(request.method))
    return json({ error: 'Method not allowed.' }, 405);
  if (request.headers.get('Origin') !== url.origin)
    return json({ error: 'Please use the guestbook form on this site.' }, 403);
  if (!request.headers.get('Content-Type')?.includes('application/json'))
    return json({ error: 'Expected a note.' }, 415);
  // Read with a strict byte limit even when Content-Length is absent.
  const reader = request.body?.getReader();
  if (!reader) return json({ error: 'Empty note.' }, 400);
  let bytes = new Uint8Array(0);
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (bytes.length + value.length > 2048) {
      await reader.cancel();
      return json({ error: 'That note is too long.' }, 413);
    }
    const merged = new Uint8Array(bytes.length + value.length);
    merged.set(bytes);
    merged.set(value, bytes.length);
    bytes = merged;
  }
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(new TextDecoder().decode(bytes));
    if (!body || typeof body !== 'object') throw Error();
  } catch {
    return json({ error: 'That note could not be read.' }, 400);
  }
  if (request.method === 'PATCH') {
    if (!moderator) return json({ error: 'Only the office keeper can review notes.' }, 403);
    if (typeof body.id !== 'string' || !['approve', 'reject'].includes(String(body.action)))
      return json({ error: 'Choose approve or reject.' }, 400);
    await env.DB.prepare('UPDATE guestbook_notes SET status = ? WHERE id = ? AND status = ?')
      .bind(body.action === 'approve' ? 'approved' : 'rejected', body.id, 'pending')
      .run();
    return json({ ok: true });
  }
  const message = validateNote(body.message);
  if (!message)
    return json({ error: 'Use 3–180 characters, without links, contact details, or markup.' }, 400);
  const day = new Date().toISOString().slice(0, 10);
  const sender = identity || (await guestbookSender(request, env.OFFICE_PROXY_SECRET));
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${url.hostname}:${day}:${sender}`),
  );
  const key = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  const result = await env.DB.prepare(
    "INSERT INTO guestbook_notes (id,message,status,sender_key,created_at) SELECT ?,?,'pending',?,? WHERE (SELECT count(*) FROM guestbook_notes WHERE sender_key = ?) < 3",
  )
    .bind(crypto.randomUUID(), message, key, Date.now(), key)
    .run();
  if (!result.meta.changes)
    return json({ error: 'Three notes are plenty for one day. Visit again tomorrow.' }, 429);
  return json(
    {
      ok: true,
      message: 'Your note is waiting for review. Thank you for leaving a little kindness.',
    },
    202,
  );
}

/** Only an authenticated gateway may supply the original visitor's address. */
export async function guestbookSender(request: Request, secret?: string): Promise<string> {
  const provided = request.headers.get('x-office-proxy-secret');
  if (secret && provided && provided.length <= 256) {
    const digest = async (value: string) =>
      new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
    const [expected, actual] = await Promise.all([digest(secret), digest(provided)]);
    let difference = 0;
    for (let i = 0; i < expected.length; i++) difference |= expected[i] ^ actual[i];
    if (difference === 0) {
      const client = request.headers.get('x-real-ip')?.trim();
      if (client && client.length <= 64 && /^[\da-f:.]+$/i.test(client)) return client;
    }
  }
  return request.headers.get('CF-Connecting-IP') || 'anonymous';
}
