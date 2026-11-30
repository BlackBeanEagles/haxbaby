import type { Metadata } from 'next';
import './globals.css';
import { LocaleProvider } from '@/lib/office/locale';
export const metadata: Metadata = {
  title: 'The Department of Lost Pages',
  description:
    'A small office for things that took a wrong turn. Find your missing page, open a drawer, and make your way home.',
  icons: { icon: '/favicon.svg' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
