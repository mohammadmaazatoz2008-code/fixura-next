import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { IconSprite } from '@/components/Icon';
import { QuickContact } from '@/components/QuickContact';
import { FooterQuote } from '@/components/QuickQuote';
import { QuoteProvider } from '@/components/QuoteProvider';
import { GA_ID, GSC_VERIFICATION, SITE_URL } from '@/data/site';
import './globals.css';

const dmSans = localFont({ src: './fonts/dmsans.woff2', weight: '100 1000', variable: '--font-dm', display: 'swap' });
const newsreader = localFont({ src: './fonts/newsreader.woff2', weight: '470', variable: '--font-news', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Lets Google show large photos and full snippets in results. Draft pages replace this with their own noindex.
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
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
    <html lang="en-AE" className={`${dmSans.variable} ${newsreader.variable}`}>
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
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
