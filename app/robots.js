/* ══════════════════════════════════════════════════════════════
   Dynamic Robots.txt – Hausarztpraxis Winterthur
   Generates /robots.txt automatically.
   ══════════════════════════════════════════════════════════════ */

const CANONICAL = 'https://hausarztpraxis-winterthur.ch';

export default function robots() {
  return {
    rules: [
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${CANONICAL}/sitemap.xml`,
  };
}
