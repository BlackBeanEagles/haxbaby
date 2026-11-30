'use client';
import { useTranslation } from '@/lib/office/locale';
import { useMemo, useState } from 'react';
import { createCaseFile } from '@/lib/office/case-file';
import {
  createPostcard,
  downloadPostcard,
  type PipHat,
  type PostcardScene,
} from '@/lib/office/postcard';
export function UrlCase({ path }: { path: string }) {
  const { t } = useTranslation();
  const dossier = useMemo(() => createCaseFile(path), [path]);
  const [inspected, setInspected] = useState(false);
  return (
    <section className="url-case" aria-labelledby="case-title">
      <div>
        <p className="eyebrow">{t('PIP\u2019S URL DETECTIVE DESK')}</p>
        <h2 id="case-title">{t('Every wrong turn leaves a clue.')}</h2>
        <p>
          {t('Case ')}
          <code>{dossier.number}</code>
          {t(' \u00B7 ')}
          <span>{t(dossier.shelf)}</span>
        </p>
      </div>
      <div>
        <p>{t(dossier.story)}</p>
        <button
          className="text-button"
          onClick={() => setInspected((v) => !v)}
          aria-expanded={inspected}
        >
          {t(inspected ? 'Close the case file' : 'Inspect this address')}
        </button>
        {inspected && (
          <div className="case-evidence" role="status">
            <span>{t('Recovered words')}</span>
            <div>
              {dossier.words.length ? (
                dossier.words.map((word) => <code key={word}>{word}</code>)
              ) : (
                <span>{t('A quiet address. Even silence is a clue.')}</span>
              )}
            </div>
            <p>{t('Pip has tied a little string around this case. Your way home stays open.')}</p>
            <a href="/">{t('Return to the front desk')}</a>
          </div>
        )}
      </div>
    </section>
  );
}
export function PostcardBooth() {
  const { t } = useTranslation();
  const [hat, setHat] = useState<PipHat>('beret');
  const [scene, setScene] = useState<PostcardScene>('office');
  const [message, setMessage] = useState('A little lost. A little found.');
  const svg = useMemo(() => createPostcard(message, hat, scene), [message, hat, scene]);
  return (
    <section className="postcard-booth" aria-labelledby="postcard-title">
      <div className="booth-copy">
        <p className="eyebrow">{t('PIP\u2019S POSTCARD BOOTH')}</p>
        <h2 id="postcard-title">{t('Send yourself a little wonder.')}</h2>
        <p>
          {t(
            'Choose a hat, find a setting, and write a note. Your postcard is made right here in your browser.',
          )}
        </p>
        <fieldset>
          <legend>{t('Pip\u2019s hat')}</legend>
          <div className="choice-row">
            {(['none', 'beret', 'party'] as const).map((value, i) => (
              <button key={value} aria-pressed={hat === value} onClick={() => setHat(value)}>
                {t(['No hat', 'A red beret', 'Party hat'][i])}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t('A place to remember')}</legend>
          <div className="choice-row">
            {(['office', 'garden', 'night'] as const).map((value, i) => (
              <button key={value} aria-pressed={scene === value} onClick={() => setScene(value)}>
                {t(['The office', 'The garden', 'Starry night'][i])}
              </button>
            ))}
          </div>
        </fieldset>
        <label htmlFor="postcard-message">{t('Your message')}</label>
        <textarea
          id="postcard-message"
          value={message}
          maxLength={120}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
        />
        <button className="primary-button" onClick={() => downloadPostcard(svg)}>
          {t('Download your postcard ')}
          <span aria-hidden="true">{t('\u2661')}</span>
        </button>
        <p className="small-note">{t('An SVG keepsake. Your message isn\u2019t uploaded.')}</p>
      </div>
      <div className="postcard-preview">
        <img
          src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)}
          alt={t('Preview of your personalized postcard with Pip')}
          width={1000}
          height={700}
        />
        <span>{t('Made for a human who took a detour.')}</span>
      </div>
    </section>
  );
}
export function SecretDrawer({ unlocked }: { unlocked: boolean }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState(false);
  return (
    <section
      className={'secret-drawer ' + (open ? 'secret-open' : '')}
      aria-labelledby="secret-title"
    >
      <div>
        <p className="eyebrow">{t('A DRAWER WITH NO LABEL')}</p>
        <h2 id="secret-title">{t('Some things are found by kindness.')}</h2>
        <p>
          {t(
            unlocked
              ? 'Three stamps. A small brass key. Pip has been waiting to show you something.'
              : 'Find the three little wonders. Something else is waiting quietly behind the cabinet.',
          )}
        </p>
        <button
          className="activity-button"
          disabled={!unlocked}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {t(
            !unlocked
              ? 'Waiting for three stamps'
              : open
                ? 'Close the fourth drawer'
                : 'Open the secret fourth drawer',
          )}
        </button>
      </div>
      {open && unlocked && (
        <div className="secret-room">
          <div className={'secret-lamp ' + (lit ? 'is-lit' : '')} aria-hidden="true">
            ✳
          </div>
          <h3>{t('The room for things not yet found.')}</h3>
          <p>
            {t(
              'Pip was the first thing this department ever lost. No address. No name. Just a small ghost holding an empty envelope.',
            )}
          </p>
          <p>
            {t(
              'Someone wrote “you belong here” on a scrap of paper and left the light on. Pip has been leaving it on for everyone else ever since.',
            )}
          </p>
          <button className="text-button" onClick={() => setLit((v) => !v)} aria-pressed={lit}>
            {t(lit ? 'A light left on for the next visitor' : 'Leave the little light on')}
          </button>
          {lit && (
            <p role="status" className="letter-signature">
              {t('You belong here, too.')}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
