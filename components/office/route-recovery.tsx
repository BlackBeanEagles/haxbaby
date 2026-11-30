'use client';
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
      {' '}
      <section className="recovery" aria-labelledby="recovery-heading">
        <div className="recovery-heading">
          <span className="folder-symbol" aria-hidden="true">
            ⌕
          </span>
          <div>
            <p className="eyebrow">LET’S RETRACE YOUR STEPS</p>
            <h2 id="recovery-heading">Looking for something specific?</h2>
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
            Search this department
          </label>
          <input
            ref={search}
            id="search"
            placeholder="A page, a place, a little direction…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            aria-controls="route-results"
          />
          <kbd aria-hidden="true">/</kbd>
          <button type="submit" aria-label="Find a page">
            Find it <span aria-hidden="true">⌕</span>
          </button>
        </form>
      </section>
      {(searched || normalized) && (
        <section id="route-results" className="search-results" aria-live="polite">
          <div className="results-heading">
            <h2>
              {matches.length
                ? 'A few places that do exist'
                : 'No matching file. These places are still open.'}
            </h2>
            <button
              onClick={() => {
                setQuery('');
                setSearched(false);
                search.current?.focus();
              }}
              aria-label="Clear search"
            >
              Clear
            </button>
          </div>
          <div className="route-grid">
            {(matches.length ? matches : routes).map((r) => (
              <a href={r.href} key={r.href}>
                <strong>{r.title}</strong>
                <span>{r.description}</span>
                <code>{r.href}</code>
              </a>
            ))}
          </div>
        </section>
      )}
      {!home && (
        <div className="case-line">
          <span>
            YOUR MISSING ADDRESS <code>{path}</code>
          </span>
          <a href={guess.href}>
            Perhaps you meant {guess.href === '/' ? 'the front desk' : guess.href}?
          </a>
        </div>
      )}
    </>
  );
}
