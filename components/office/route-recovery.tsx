'use client';
import { useTranslation } from '@/lib/office/locale';
import { useEffect, useRef, useState } from 'react';
import { routes } from '@/lib/office/content';
import { suggestRoute, searchRoutes } from '@/lib/office/routes';
export function RouteRecovery({
  home,
  path,
  dialogOpen,
}: {
  home: boolean;
  path: string;
  dialogOpen: boolean;
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const normalized = query.trim();
  const matches = searchRoutes(query);
  const guess = suggestRoute(path);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !dialogOpen &&
        !target.closest('input,textarea,[contenteditable="true"]')
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [dialogOpen]);
  return (
    <>
      {t(' ')}
      <section className="recovery" aria-labelledby="recovery-heading">
        <div className="recovery-heading">
          <span className="folder-symbol" aria-hidden="true">
            {t('\u2315')}
          </span>
          <div>
            <p className="eyebrow">{t('LET\u2019S RETRACE YOUR STEPS')}</p>
            <h2 id="recovery-heading">{t('Looking for something specific?')}</h2>
          </div>
        </div>
        <form
          className="search-form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
        >
          <label className="sr-only" htmlFor="search">
            {t('Search this department')}
          </label>
          <input
            ref={search}
            id="search"
            placeholder={t('A page, a place, a little direction\u2026')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            aria-controls="route-results"
          />
          <kbd aria-hidden="true">{t('/')}</kbd>
          <button type="submit" aria-label={t('Find a page')}>
            {t('Find it')}
            <span aria-hidden="true">{t('\u2315')}</span>
          </button>
        </form>
      </section>
      {t(
        (searched || normalized) && (
          <section id="route-results" className="search-results" aria-live="polite">
            <div className="results-heading">
              <h2>
                {t(
                  matches.length
                    ? 'A few places that do exist'
                    : 'No matching file. These places are still open.',
                )}
              </h2>
              <button
                onClick={() => {
                  setQuery('');
                  setSearched(false);
                  search.current?.focus();
                }}
                aria-label={t('Clear search')}
              >
                {t('Clear')}
              </button>
            </div>
            <div className="route-grid">
              {t(
                (matches.length ? matches : routes).map((r) => (
                  <a href={r.href} key={r.href}>
                    <strong>{t(r.title)}</strong>
                    <span>{t(r.description)}</span>
                    <code>{t(r.href)}</code>
                  </a>
                )),
              )}
            </div>
          </section>
        ),
      )}
      {t(
        !home && (
          <div className="case-line">
            <span>
              {t('YOUR MISSING ADDRESS')}
              <code>{t(path)}</code>
            </span>
            <a href={guess.href}>
              {t('Perhaps you meant')} {t(guess.href === '/' ? 'the front desk' : guess.href)}
              {t('?')}
            </a>
          </div>
        ),
      )}
    </>
  );
}
