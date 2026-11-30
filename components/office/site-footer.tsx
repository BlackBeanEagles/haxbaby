'use client';
import { useTranslation } from '@/lib/office/locale';
export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer>
      <span>{t('A little lost is still a little adventure.')}</span>
      <nav aria-label={t('Footer')}>
        <a href="/archive">{t('The archive')}</a>
        <a href="/about">{t('About this place')}</a>
        <span>
          {t('Made with a little kindness')}
          <span aria-hidden="true">{t('\u2733')}</span>
        </span>
      </nav>
    </footer>
  );
}
