import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { DrawerHost } from '@/components/drawers/DrawerHost';

export const metadata: Metadata = {
  title: 'SNEAKS — кроссовки для твоего стиля',
  description: 'Каталог оригинальных кроссовок. Комфорт, дизайн, движение. Быстрая доставка по всей России.',
  openGraph: {
    title: 'SNEAKS — кроссовки для твоего стиля',
    description: 'Комфорт. Дизайн. Движение.',
    type: 'website',
    locale: 'ru_RU',
  },
};

export const viewport: Viewport = { themeColor: '#111113', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap&subset=cyrillic"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <DrawerHost />
      </body>
    </html>
  );
}
