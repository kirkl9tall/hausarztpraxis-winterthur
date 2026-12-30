/** Old addresses and their new one. Each goes there in a single step.
    ":rest*" also covers everything below the address.
    nginx on the server has rules of its own for some of these addresses. They answer first. */
const BOOKING = 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking';
const MOVED = [
  // Verkehrsmedizin
  ['/verkehrsmed', '/verkehrsmedizin'],
  ['/verkeh', '/verkehrsmedizin'],
  ['/winterthur/verkehrsmedizin', '/verkehrsmedizin'],
  ['/leistungen/verkehrsmedizin', '/verkehrsmedizin'],
  ['/leistungen/fahreignungsabklaerung', '/verkehrsmedizin'],

  // Check-up: one page instead of two
  ['/leistungen/check-ups', '/leistungen/vorsorge-checkup'],

  // Doctors
  ['/doctor/dr-med-jamil-alsaaydeh-facharzt-urologie-fmh/:rest*', '/team/dr-jamil-alsaaydeh'],
  ['/doctor/dr-a-abuawad-dipl-arzt-allgemeinmedizin-fmh/:rest*', '/team/dipl-arzt-awad-abuawad'],
  ['/:slug(doctor|praxis-team|Abteilung)/:rest*', '/team'],

  // Services
  ['/:base(service|leistungen-alt)/urologie/:rest*', '/leistungen/urologie'],
  ['/leistungen-alt/:slug(vasektomie|beschneidung)/:rest*', '/leistungen/beschneidung-vasektomie'],
  ['/:base(leistungen|leistungen-alt)/:slug(notfallpraxis-walk-in|walk-in-notfall|notfall|walk-in)/:rest*', '/leistungen/akutsprechstunde'],
  ['/:slug(notfallpraxis-walk-in|walk-in|notfall)/:rest*', '/leistungen/akutsprechstunde'],
  ['/:slug(service|leistungen-unserer-praxis|leistungen-alt|hauseigene-apotheke)/:rest*', '/leistungen'],

  // Base pages
  ['/home/:rest*', '/'],
  ['/kontakt/:rest*', '/#contact'],
  ['/kontakt-impressum/:rest*', '/impressum'],

  // Old WordPress sitemaps
  ['/:file(sitemap_index|page-sitemap|post-sitemap|service-sitemap|doctor-sitemap|author-sitemap|category-sitemap|gallery-item-sitemap|gallery-item-type-sitemap|page|post|post_service|post_doctor|post_gallery-item|post_faq|post_testimonial|taxonomy_category|taxonomy_gallery-item-type).xml', '/sitemap.xml'],
];

/* Photos that got a new name */
const MOVED_IMAGES = [
  ['/banner.webp', '/images/praxis/empfang-hausarztpraxis-winterthur.webp'],
  ['/images/praxis/:name(Empfang|1x).webp', '/images/praxis/empfang-hausarztpraxis-winterthur.webp'],
  ['/images/team/Dr.%20Awad.webp', '/images/team/awad-abuawad.webp'],
  ['/images/team/Dr.-med.-Jamil-Alsaaydeh.webp', '/images/team/jamil-alsaaydeh.webp'],
  ['/images/team/Dr%20Mohamed%20Kassar.webp', '/images/team/mohammad-kassar.webp'],
  ['/images/services/Herzuntersuchung.webp', '/images/services/ekg-elektroden.webp'],
  ['/images/services/Labor.webp', '/images/services/labor-blutproben.webp'],
  ['/images/services/Lungenuntersuchungen.webp', '/images/services/lungen-abhoeren.webp'],
  ['/images/services/Eisenmangel.webp', '/images/services/eiseninfusion-tropf.webp'],
  ['/images/services/Urologie.webp', '/images/team/jamil-alsaaydeh.webp'],
  ['/logo.png', '/images/logo.webp'],
  ['/images/logo.png', '/images/logo.webp'],
];
const RULES = [...MOVED, ...MOVED_IMAGES];

const HOST = 'https://hausarztpraxis-winterthur.ch';
const WWW = [{ type: 'host', value: 'www.hausarztpraxis-winterthur.ch' }];

/* Only what the site needs: Analytics (after consent) and the map (after a click) */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: https:",
  "connect-src 'self' https:",
  'frame-src https://maps.google.com https://www.google.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  /* middleware.js removes the slash, so an old address with a slash also needs one step only */
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  images: { deviceSizes: [320, 420, 640, 768, 1024, 1200], imageSizes: [96, 128, 256, 384] },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      /* Not permanent: the booking address belongs to another company */
      { source: '/:slug(termin|termin-buchen|booking|make-an-appointment)/:rest*', destination: BOOKING, permanent: false },
      ...RULES.map(([source, to]) => ({ source, has: WWW, destination: `${HOST}${to}`, permanent: true })),
      { source: '/:path*', has: WWW, destination: `${HOST}/:path*`, permanent: true },
      ...RULES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

module.exports = nextConfig;
