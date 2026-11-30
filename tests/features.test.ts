import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createCaseFile } from '../lib/office/case-file.ts';
import { createPostcard } from '../lib/office/postcard.ts';
import { validateNote, handleGuestbook, guestbookSender } from '../lib/office/guestbook.ts';
import { translations } from '../lib/office/translations.ts';
test('case files are deterministic, bounded and react to URL words', () => {
  assert.deepEqual(createCaseFile('/moon/music'), createCaseFile('/moon/music'));
  assert.equal(createCaseFile('/garden/seeds').shelf, 'The little greenhouse');
  assert.ok(createCaseFile('/%ZZ').number);
  assert.ok(createCaseFile('/' + 'word/'.repeat(500)).words.length <= 5);
});
test('postcard messages are XML escaped and scene/hat choices change the image', () => {
  const svg = createPostcard('<script>alert("x")</script>', 'party', 'night');
  assert.ok(!svg.includes('<script>'));
  assert.ok(svg.includes('&lt;script&gt;'));
  assert.notEqual(svg, createPostcard('hello', 'none', 'garden'));
});
test('guestbook validation rejects links, contact details, markup and excessive text', () => {
  assert.equal(validateNote('  You found your way.  '), 'You found your way.');
  for (const value of [
    'x',
    'a'.repeat(181),
    'https://example.com',
    'me@example.com',
    '<script>',
    'www.example.com',
    null,
  ])
    assert.equal(validateNote(value), null);
});
test('review is authorized on the server and cross-origin writes are rejected', async () => {
  const DB = {
    prepare: () => ({ bind: () => ({ all: async () => ({ results: [] }) }) }),
  } as unknown as D1Database;
  const env = { DB, GUESTBOOK_MODERATOR_ID: 'keeper' };
  assert.equal(
    (await handleGuestbook(new Request('https://office.test/api/guestbook?review=1'), env)).status,
    403,
  );
  assert.equal(
    (
      await handleGuestbook(
        new Request('https://office.test/api/guestbook?review=1', {
          headers: { 'oai-authenticated-user-id': 'keeper' },
        }),
        env,
      )
    ).status,
    200,
  );
  assert.equal(
    (
      await handleGuestbook(
        new Request('https://office.test/api/guestbook', {
          method: 'POST',
          headers: { Origin: 'https://elsewhere.test' },
        }),
        env,
      )
    ).status,
    403,
  );
});
test('gateway visitor addresses require the server secret and a bounded address', async () => {
  const request = (secret: string, client = '192.0.2.8') =>
    new Request('https://office.test/api/guestbook', {
      headers: {
        'CF-Connecting-IP': '192.0.2.1',
        'x-real-ip': client,
        'x-office-proxy-secret': secret,
      },
    });
  assert.equal(await guestbookSender(request('correct'), 'correct'), '192.0.2.8');
  assert.equal(await guestbookSender(request('forged'), 'correct'), '192.0.2.1');
  assert.equal(await guestbookSender(request('correct')), '192.0.2.1');
  assert.equal(
    await guestbookSender(request('correct', 'arbitrary visitor'), 'correct'),
    '192.0.2.1',
  );
});
test('Hindi and Spanish cover primary navigation and all activity instructions', () => {
  for (const label of [
    'Let’s get you home',
    'Close the file',
    'Stamp this as found',
    'Add a little sunlight',
    'Give it a sip of water',
    'Say “you’ve got this”',
    'Open Pip’s envelope',
    'Inspect this address',
    'Download your postcard',
    'Open the secret fourth drawer',
    'Keep this office offline',
  ]) {
    assert.ok(translations[label]?.hi, label);
    assert.ok(translations[label]?.es, label);
  }
});
test('offline navigation preserves real 404 semantics and never serves cached APIs', async () => {
  const listeners: Record<string, (event: unknown) => void> = {};
  let fail = true;
  const cache = {
    match: async (key: unknown) =>
      key === '/__offline-ready'
        ? new Response('ready')
        : key === '/a-page-that-wandered-away'
          ? new Response('<main>lost</main>', { status: 404 })
          : undefined,
  };
  const scope = {
    self: {
      addEventListener: (name: string, fn: (event: unknown) => void) => (listeners[name] = fn),
      location: { origin: 'https://office.test' },
    },
    caches: { keys: async () => ['lost-pages-office-test'], open: async () => cache },
    fetch: async () => {
      if (fail) throw Error('offline');
      return new Response('real 404', { status: 404 });
    },
    Response,
    URL,
  };
  vm.runInNewContext(fs.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8'), scope);
  async function navigate(path: string) {
    let result: Promise<Response> | undefined;
    listeners.fetch({
      request: { url: 'https://office.test' + path, method: 'GET', mode: 'navigate' },
      respondWith: (response: Promise<Response>) => (result = response),
    });
    return result ? await result : null;
  }
  assert.equal((await navigate('/deep/unknown/page'))?.status, 404);
  assert.equal(await navigate('/api/guestbook'), null);
  assert.equal(await navigate('/guestbook-review'), null);
  fail = false;
  assert.equal(await (await navigate('/unknown'))?.text(), 'real 404');
});
