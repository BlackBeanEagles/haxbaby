'use client';
import { useTranslation } from '@/lib/office/locale';
export default function Archive() {
  const { t } = useTranslation();
  return (
    <main className="plain-page">
      <a className="eyebrow" href="/">
        {t('THE DEPARTMENT OF LOST PAGES')}
      </a>
      <p className="eyebrow">{t('LOST PROPERTY \u00B7 OPEN TO THE CURIOUS')}</p>
      <h1>
        {t('The things')}
        <br />
        {t('left')}
        <em>{t('behind.')}</em>
      </h1>
      <p>{t('Every drawer has a story. These are a few of ours.')}</p>
      <div className="archive-list">
        <article>
          <span>{t('PERSONAL EFFECTS')}</span>
          <h2>{t('A very important sock')}</h2>
          <p>
            {t(
              'Found under a hyperlink, Tuesday. Blue, probably. Its partner sends a postcard every winter.',
            )}
          </p>
        </article>
        <article>
          <span>{t('UNFINISHED BUSINESS')}</span>
          <h2>{t('A perfectly good someday')}</h2>
          <p>
            {t(
              'Handed in by someone waiting for the right moment. Still warm. Please collect whenever you\u2019re ready.',
            )}
          </p>
        </article>
        <article>
          <span>{t('DIGITAL WANDERERS')}</span>
          <h2>{t('A page that wandered away')}</h2>
          <p>
            {t(
              'Last seen at an address that no longer exists. If you find it, tell it there is no paperwork for coming back.',
            )}
          </p>
          <a href="/a-page-that-wandered-away">{t('Visit its last known address')}</a>
        </article>
      </div>
      <a className="primary-button" href="/">
        {t('Back to the front desk')}
      </a>
    </main>
  );
}
