'use client';
import { useTranslation } from '@/lib/office/locale';
export default function About() {
  const { t } = useTranslation();
  return (
    <main className="plain-page">
      <a className="eyebrow" href="/">
        {t('THE DEPARTMENT OF LOST PAGES')}
      </a>
      <h1>
        {t('A small office')}
        <br />
        {t('for')}
        <em>{t('wrong turns.')}</em>
      </h1>
      <p>
        {t(
          'The internet is full of dead ends. We thought one of them could be a place that looks after you.',
        )}
      </p>
      <p>
        {t(
          'Meet Pip, our ghost archivist. Pip files misplaced pages alongside odd socks and unfinished somedays. You can open a drawer, stamp a discovery, or simply go home. You never have to solve a puzzle to leave.',
        )}
      </p>
      <h2>{t('A little about the build')}</h2>
      <p>
        {t(
          'Created for haX.baby\u2019s 404 Hackathon, in the Cute world. The illustrations are original SVG, with system fonts, no external image downloads, and no automatic audio. Personal notes stay in your browser.',
        )}
      </p>
      <p>
        {t(
          'AI disclosure: OpenAI Codex assisted with the concept, illustration, implementation, documentation, and testing. Built with React and Vinext on the supplied Sites starter.',
        )}
      </p>
      <a className="primary-button" href="/">
        {t('Back to the front desk')}
      </a>
    </main>
  );
}
