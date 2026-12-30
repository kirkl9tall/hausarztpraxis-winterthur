import '@/styles/globals.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import { Figtree } from 'next/font/google';
import { SITE } from '@/data/siteData';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import CookieConsent from '@/components/CookieConsent';
import ScrollMotion from '@/components/ScrollMotion';
import AnalyticsTracker from '@/components/AnalyticsTracker';

/* The font is served from our own domain */
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

/* Title, description, canonical and share data come from each page (data/pageMeta.js) */
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  twitter: { card: 'summary_large_image' },
  // The files are in public/. Keep them out of app/: the same name in both places answers with an error.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '192x192', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: { google: 'CcK2iSrSAIus0x8gHaRxTkOmkNREkOmiLrod5cCpNS0' },
  other: { 'geo.region': 'CH-ZH', 'geo.placename': 'Winterthur' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#15366c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de-CH" className={figtree.variable}>
      <body>
        <a href="#main" className="skipLink">Zum Inhalt springen</a>
        <CookieConsent />
        <AnalyticsTracker />
        <ScrollMotion />
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
