import './globals.css';
import type { Metadata } from 'next';
import { MainNav } from '@/components/layout/main-nav';

export const metadata: Metadata = {
  title: 'Forge',
  description: 'Skill-based slow-content collaborative creative ecosystem'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MainNav />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
