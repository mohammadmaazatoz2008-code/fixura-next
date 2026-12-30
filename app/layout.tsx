import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { IconSprite } from '@/components/Icon';
import { QuickContact } from '@/components/QuickContact';
import { FooterQuote } from '@/components/QuickQuote';
import { QuoteProvider } from '@/components/QuoteProvider';
import { SITE_URL } from '@/data/site';
import './globals.css';

const dmSans = localFont({ src: './fonts/dmsans.woff2', weight: '100 1000', variable: '--font-dm', display: 'swap' });
const newsreader = localFont({ src: './fonts/newsreader.woff2', weight: '470', variable: '--font-news', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Fixura — Home Maintenance, Repairs, Fit-out & CCTV in Dubai',
  description:
    'Explore Fixura home maintenance and repairs in Dubai, from AC, plumbing and electrical work to renovation, interior fit-out and CCTV installation.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#151715',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body>
        <a href="#main" className="fixed -top-40 left-4 z-50 bg-white p-4 focus:top-4">
          Skip to content
        </a>
        <IconSprite />
        <QuoteProvider>
          <Header />
          <main id="main">{children}</main>
          <FooterQuote />
          <Footer />
          <QuickContact />
        </QuoteProvider>
      </body>
    </html>
  );
}
