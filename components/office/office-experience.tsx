'use client';
import { useTranslation } from '@/lib/office/locale';
import { useEffect, useRef, useState } from 'react';
import { OfficeDrawing } from './office-artwork';
import { files, pipLines, RECEIPT_VIEW } from '@/lib/office/content';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { RouteRecovery } from './route-recovery';
import { DiscoveryCounter } from './discovery-counter';
import { DiscoveryDialog } from './discovery-dialog';
import { UrlCase, PostcardBooth, SecretDrawer } from './feature-counter';
import { Guestbook } from './guestbook';
import { OfflineControls } from './offline-controls';
import { useChimes } from '@/hooks/use-chimes';
import { useVisitorProgress } from '@/hooks/use-visitor-progress';
export default function Office({ home = false }: { home?: boolean }) {
  const { t } = useTranslation();
  const [path, setPath] = useState('/a-page-that-wandered-away');
  const [selected, setSelected] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const {
    found,
    markFound,
    note,
    setNote,
    saveStatus,
    setSaveStatus,
    saveNote,
    returning,
    storageWarning,
    restart,
  } = useVisitorProgress();
  const [speech, setSpeech] = useState('Psst. The drawers have stories.');
  const { sound, soundError, toggleSound, chime } = useChimes();
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const pipIndex = useRef(0);
  useEffect(() => {
    setPath(window.location.pathname);
  }, []);
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
    if (selected === null) dialog.current?.close();
    if (selected !== null) dialog.current?.querySelector<HTMLElement>('#file-title')?.focus();
  }, [selected]);
  function hello() {
    setSpeech(pipLines[pipIndex.current % pipLines.length]);
    pipIndex.current++;
    chime();
  }
  function open(index: number) {
    if (!dialog.current?.open) lastTrigger.current = document.activeElement as HTMLElement;
    setReady(found.includes(index));
    setSelected(index);
    chime();
  }
  function close() {
    dialog.current?.close();
    setSelected(null);
    lastTrigger.current?.focus();
  }
  function stamp() {
    if (selected === null || selected >= files.length || !ready || found.includes(selected)) return;
    const next = markFound(selected);
    setSpeech(
      next.length === files.length
        ? 'Three little wonders. One officially found human.'
        : 'A little less lost. A little more lovely.',
    );
    chime(true);
  }
  const nextFile = files.findIndex((_, i) => !found.includes(i));
  const complete = found.length === files.length;
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        {t('Skip to the front desk')}
      </a>
      <SiteHeader
        sound={sound}
        toggleSound={toggleSound}
        soundError={soundError}
        found={found}
        open={open}
      />
      {t(
        storageWarning && (
          <p className="storage-warning" role="status">
            {t(storageWarning)}
          </p>
        ),
      )}
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="tiny-cross">{t('\u2733')}</span>
              {t(
                home ? 'A SMALL OFFICE. A BIG SOFT SPOT.' : 'ERROR 404 · MISPLACED, NOT FORGOTTEN',
              )}
            </p>
            <h1>
              {t(
                home ? (
                  <>
                    {t('Every lost page')}
                    <br />
                    {t('deserves a')}
                    <br />
                    <em>{t('way home.')}</em>
                  </>
                ) : (
                  <>
                    {t('Some pages')}
                    <br />
                    {t('take a little')}
                    <br />
                    <em>{t('detour.')}</em>
                  </>
                ),
              )}
            </h1>
            <p className="hero-description">
              {t(
                home
                  ? 'Welcome to the internet’s lost-and-found. Meet Pip, open a drawer, and turn a wrong turn into a little wonder.'
                  : 'The page you’re looking for has wandered off. Pip’s filed a report. While we look, there are a few other things that need finding.',
              )}
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={home ? '/a-page-that-wandered-away' : '/'}>
                {t(home ? 'Take a wrong turn' : 'Let’s get you home')}
                <span aria-hidden="true">{t('\u2302')}</span>
              </a>
              <button
                className="text-button"
                onClick={() => open(nextFile === -1 ? RECEIPT_VIEW : nextFile)}
              >
                {t('Stay for a little wonder')}
              </button>
            </div>
            <div className="mini-pass">
              <div className="mini-stamps" aria-hidden="true">
                {t(
                  ['♧', '✳', '♡'].map((symbol, i) => (
                    <span key={i} className={found.includes(i) ? 'collected' : ''}>
                      {t(found.includes(i) ? '✓' : symbol)}
                    </span>
                  )),
                )}
              </div>
              <button onClick={() => open(RECEIPT_VIEW)}>
                {t(
                  complete
                    ? 'Your visitor receipt is ready'
                    : `${found.length} of 3 little wonders found`,
                )}
                <small>
                  {t(
                    returning
                      ? 'Welcome back. Your place is saved.'
                      : 'No rush. No wrong answers. Just a detour.',
                  )}
                </small>
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="big-404" aria-hidden="true">
              {t('404')}
              <span className="code-star">{t('\u2733')}</span>
            </div>
            <OfficeDrawing onOpen={open} onPip={hello} found={found} speech={speech} />
            <button
              className="file-sticker"
              onClick={() => open(RECEIPT_VIEW)}
              aria-label={t('Open your visitor pass')}
            >
              <span>
                {t(
                  complete ? (
                    <>
                      {t('OFFICIALLY')}
                      <br />
                      {t('FILED AS')}
                    </>
                  ) : (
                    <>
                      {t('NOT ALL WHO')}
                      <br />
                      {t('WANDER ARE')}
                    </>
                  ),
                )}
              </span>
              <strong>{t(complete ? 'found.' : 'lost.')}</strong>
            </button>
          </div>
        </section>
        <RouteRecovery home={home} path={path} dialogOpen={selected !== null} />
        {t(!home && <UrlCase path={path} />)}
        <DiscoveryCounter found={found} open={open} complete={complete} nextFile={nextFile} />
        <SecretDrawer unlocked={complete} />
        <PostcardBooth />
        <Guestbook />
        <OfflineControls />
      </main>
      <SiteFooter />

      <DiscoveryDialog
        dialog={dialog}
        selected={selected}
        close={close}
        open={open}
        ready={ready}
        setReady={setReady}
        found={found}
        stamp={stamp}
        notes={{ note, setNote, saveStatus, setSaveStatus, saveNote }}
        onRestart={() => {
          restart();
          setSpeech('A fresh page. A fresh little adventure.');
          close();
        }}
      />
    </div>
  );
}
