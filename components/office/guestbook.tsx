'use client';
import { useTranslation } from '@/lib/office/locale';
import { useEffect, useState } from 'react';
interface Note {
  id: string;
  message: string;
  created_at: number;
}
export function Guestbook({ review = false }: { review?: boolean }) {
  const { t } = useTranslation();
  const [notes, setNotes] = useState<Note[]>([]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [canReview, setCanReview] = useState(false);
  async function load() {
    try {
      const r = await fetch('/api/guestbook' + (review ? '?review=1' : ''), { cache: 'no-store' });
      const data = (await r.json()) as {
        error?: string;
        notes: Note[];
        canReview: boolean;
        message: string;
      };
      if (!r.ok) throw Error(data.error);
      setNotes(data.notes);
      setCanReview(data.canReview);
      setStatus('');
    } catch (e) {
      setStatus(
        e instanceof TypeError
          ? 'The guestbook needs a connection. The office is still here.'
          : e instanceof Error
            ? e.message
            : 'The guestbook is taking a short break. Please try again later.',
      );
    }
  }
  useEffect(() => {
    void load();
  }, [review]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const r = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = (await r.json()) as {
        error?: string;
        notes: Note[];
        canReview: boolean;
        message: string;
      };
      if (!r.ok) throw Error(data.error);
      setStatus(data.message);
      setMessage('');
    } catch (e) {
      setStatus(
        e instanceof TypeError
          ? 'The guestbook is offline. Your note has not been sent.'
          : e instanceof Error
            ? e.message
            : 'The guestbook is offline. Your note has not been sent.',
      );
    } finally {
      setBusy(false);
    }
  }
  async function moderate(id: string, action: 'approve' | 'reject') {
    setBusy(true);
    try {
      const r = await fetch('/api/guestbook', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      });
      const data = (await r.json()) as {
        error?: string;
        notes: Note[];
        canReview: boolean;
        message: string;
      };
      if (!r.ok) throw Error(data.error);
      await load();
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'The review could not be saved.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="guestbook" aria-labelledby="guestbook-title">
      <div className="desk-heading">
        <div>
          <p className="eyebrow">{t('THE GUESTBOOK OF THE LOST')}</p>
          <h2 id="guestbook-title">
            {t(
              review
                ? 'Notes waiting for a little care.'
                : 'A little kindness for the next person.',
            )}
          </h2>
        </div>
        <div>
          <button className="text-button" onClick={() => void load()} disabled={busy}>
            {t('Refresh notes')}
          </button>
          {canReview && !review && (
            <a className="review-link" href="/guestbook-review">
              {t('Review pending notes')}
            </a>
          )}
        </div>
      </div>
      {!review && (
        <form onSubmit={submit}>
          <label htmlFor="guestbook-message">{t('Leave a short note for a fellow wanderer')}</label>
          <textarea
            id="guestbook-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            minLength={3}
            maxLength={180}
            required
            rows={3}
          />
          <p>
            {t(
              'Your note will be public after review. No contact details, links, or personal information, please.',
            )}
          </p>
          <button className="activity-button" disabled={busy}>
            {t(busy ? 'Tucking it into the queue…' : 'Leave a little kindness')}
          </button>
        </form>
      )}
      <p className="guestbook-status" role="status">
        {t(status)}
      </p>
      <div className="guestbook-notes">
        {notes.map((note) => (
          <article key={note.id}>
            <span className="eyebrow">{t('A FELLOW WANDERER')}</span>
            <p>{note.message}</p>
            {review && (
              <div>
                <button disabled={busy} onClick={() => void moderate(note.id, 'approve')}>
                  {t('Approve')}
                </button>
                <button disabled={busy} onClick={() => void moderate(note.id, 'reject')}>
                  {t('Keep private')}
                </button>
              </div>
            )}
          </article>
        ))}
        {!notes.length && !status && (
          <p>
            {t(
              review
                ? 'The review tray is empty.'
                : 'The guestbook is waiting for its first approved note. Pip has saved a space.',
            )}
          </p>
        )}
      </div>
    </section>
  );
}
