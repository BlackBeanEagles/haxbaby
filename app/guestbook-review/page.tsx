'use client';
import { useTranslation } from '@/lib/office/locale';
import { Guestbook } from '@/components/office/guestbook';
export default function Review() {
  const { t } = useTranslation();
  return (
    <main className="plain-page">
      <a href="/">{t('The front desk')}</a>
      <Guestbook review />
    </main>
  );
}
