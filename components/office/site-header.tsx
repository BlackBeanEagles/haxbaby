'use client';
import { useTranslation } from '@/lib/office/locale';
import { LanguagePicker } from '@/lib/office/locale';
import { LittleStar } from './office-artwork';
interface Props {
  sound: boolean;
  toggleSound: () => void;
  soundError: string;
  found: number[];
  open: (index: number) => void;
}
export function SiteHeader({ sound, toggleSound, soundError, found, open }: Props) {
  const { t } = useTranslation();
  return (
    <>
      {t(' ')}
      <header className="header">
        <a className="brand" href="/" aria-label={t('The Department of Lost Pages home')}>
          <span className="brand-seal">
            <LittleStar />
          </span>
          <span>
            {t('THE DEPARTMENT')}
            <br />
            {t('OF LOST PAGES')}
            <span className="brand-period">{t('.')}</span>
          </span>
        </a>
        <div className="header-right">
          <LanguagePicker />
          <button className="sound-toggle" onClick={toggleSound} aria-pressed={sound}>
            <span aria-hidden="true">{t(sound ? '♫' : '♪')}</span>
            {t(' Sound ')}
            {t(sound ? 'on' : 'off')}
          </button>
          <button className="pass-button" onClick={() => open(3)}>
            <span aria-hidden="true">{t('\u2733')}</span>
            {t(' Visitor pass ')}
            <b>
              {t(found.length)}
              {t('/3')}
            </b>
          </button>
          <a className="home-link" href="/">
            {t('Back to somewhere')}
            {t(' ')}
            <span className="home-icon" aria-hidden="true">
              {t('\u2302')}
            </span>
          </a>
        </div>
      </header>
      {t(
        soundError && (
          <p className="sound-error" role="status">
            {t(soundError)}
          </p>
        ),
      )}
    </>
  );
}
