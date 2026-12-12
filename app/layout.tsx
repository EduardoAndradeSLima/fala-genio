import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import '@/components/site/platform.css';
import { WebMCPTools } from '@/components/site/webmcp-tools';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Fala, Gênio',
  description: 'Estude diferentes matérias com tutores de IA, pratique com quizzes e acompanhe seu progresso.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <WebMCPTools />
        {process.env.VERCEL_ENV === 'production' && <Analytics />}
        {children}
      </body>
    </html>
  );
}
