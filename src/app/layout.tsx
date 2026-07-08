import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Savanna OS',
  description: 'Sistema operacional de gestão para casas noturnas e eventos'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
