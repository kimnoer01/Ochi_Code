import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ochi Code — Belajar Coding Tanpa Batas',
  description: 'Platform belajar pemrograman dari pemula hingga expert.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
