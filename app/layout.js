import '@/styles/globals.css';
import '@/styles/components.css';
import JsonLd from '@/components/JsonLd';
import StickyContactWidget from '@/components/StickyContactWidget';
import Script from 'next/script';
import Analytics from '@/components/Analytics';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const CANONICAL_URL = 'https://hausarztpraxis-winterthur.ch';

export const metadata = {
  title: "Hausarzt & Arztpraxis Winterthur | Allgemeinmedizin & Urologie",
  description:
    "Hausarztpraxis in Winterthur an der Eichgutstrasse 1: Allgemeinmedizin, Urologie, Labor & persönliche Beratung. Neue Patienten willkommen. Jetzt buchen!",
  keywords: [
    "Hausarzt Winterthur",
    "Arztpraxis Winterthur",
    "Allgemeinmedizin Winterthur",
    "Urologie Winterthur",
    "Vasektomie Winterthur",
    "Dr. Awad Abuawad",
    "Dr. Jamil Alsaaydeh",
  ],
  metadataBase: new URL("https://hausarztpraxis-winterthur.ch"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://hausarztpraxis-winterthur.ch",
    siteName: "Hausarztpraxis Winterthur",
    title: "Hausarzt & Arztpraxis Winterthur | Allgemeinmedizin & Urologie",
    description:
      "Hausarztpraxis in Winterthur an der Eichgutstrasse 1: Allgemeinmedizin, Urologie, Labor & persönliche Beratung. Neue Patienten willkommen. Jetzt buchen!",
    locale: "de_CH",
    images: [
      {
        url: "https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp",
        width: 1200,
        height: 900,
        alt: "Empfang der Hausarztpraxis Winterthur",
        type: "image/webp",
      },
      {
        url: "https://hausarztpraxis-winterthur.ch/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Empfang der Hausarztpraxis Winterthur",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hausarzt & Arztpraxis Winterthur | Allgemeinmedizin & Urologie",
    description:
      "Hausarztpraxis in Winterthur an der Eichgutstrasse 1: Allgemeinmedizin, Urologie, Labor & persönliche Beratung. Neue Patienten willkommen. Jetzt buchen!",
    images: ["https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },

  /* ── Favicons ── */
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/favicon.webp', type: 'image/webp' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },



  /* ── Google Search Console verification ── */
  verification: {
    google: 'CcK2iSrSAIus0x8gHaRxTkOmkNREkOmiLrod5cCpNS0',
  },

  /* ── Weitere SEO-relevante Felder ── */
  category: 'health',
  classification: 'Medical Practice',
};

import { DM_Serif_Display, Inter } from 'next/font/google';

const dmSerif = DM_Serif_Display({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--f-head',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--f-body',
});

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${dmSerif.variable} ${inter.variable}`}>
      <body>
        <JsonLd />
        <SiteHeader />
        <StickyContactWidget />
        <Analytics />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
