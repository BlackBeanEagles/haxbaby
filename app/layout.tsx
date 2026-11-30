import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'The Department of Lost Pages',
  description:
    'A small office for things that took a wrong turn. Find your missing page, open a drawer, and make your way home.',
  icons: { icon: '/favicon.svg' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
