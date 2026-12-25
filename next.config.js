/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'praxis-seefeld.ch',
        pathname: '/wp-content/**',
      },
    ],
  },

  /* ── www → non-www redirect (Canonical-Domain) ── */
  async redirects() {
    return [
      {
        source: '/verkehrsmed',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkehrsmed/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkeh',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkeh/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/winterthur/verkehrsmedizin',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/winterthur/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/verkehrsmedizin',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/fahreignungsabklaerung',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/leistungen/fahreignungsabklaerung/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/verkehrsmedizin/',
        destination: '/verkehrsmedizin',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.hausarztpraxis-winterthur.ch' }],
        destination: 'https://hausarztpraxis-winterthur.ch/:path*',
        permanent: true, // 301 redirect
      },

      // Base pages & Contact redirects
      { source: '/home', destination: '/', permanent: true },
      { source: '/home/:path*', destination: '/', permanent: true },
      { source: '/kontakt', destination: '/#contact', permanent: true },
      { source: '/kontakt/:path*', destination: '/#contact', permanent: true },
      { source: '/kontakt-impressum/:path*', destination: '/impressum', permanent: true },
      { source: '/impressum/', destination: '/impressum', permanent: true },
      { source: '/datenschutz/', destination: '/datenschutz', permanent: true },
      { source: '/cookies/', destination: '/cookies', permanent: true },
      { source: '/make-an-appointment', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/make-an-appointment/:path*', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/termin', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/termin/:path*', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/termin-buchen', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/termin-buchen/:path*', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/booking', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },
      { source: '/booking/:path*', destination: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking', permanent: false },

      // Team & Doctor profiles
      { source: '/doctor/dr-med-jamil-alsaaydeh-facharzt-urologie-fmh', destination: '/team/dr-jamil-alsaaydeh', permanent: true },
      { source: '/doctor/dr-med-jamil-alsaaydeh-facharzt-urologie-fmh/:path*', destination: '/team/dr-jamil-alsaaydeh', permanent: true },
      { source: '/doctor/dr-a-abuawad-dipl-arzt-allgemeinmedizin-fmh', destination: '/team/dipl-arzt-awad-abuawad', permanent: true },
      { source: '/doctor/dr-a-abuawad-dipl-arzt-allgemeinmedizin-fmh/:path*', destination: '/team/dipl-arzt-awad-abuawad', permanent: true },
      { source: '/doctor/dr-raja-rahmani-praxisleitung', destination: '/#team', permanent: true },
      { source: '/doctor/dr-raja-rahmani-praxisleitung/:path*', destination: '/#team', permanent: true },
      { source: '/doctor/:path*', destination: '/#team', permanent: true },
      { source: '/praxis-team', destination: '/#team', permanent: true },
      { source: '/praxis-team/:path*', destination: '/#team', permanent: true },
      { source: '/Abteilung/:path*', destination: '/#team', permanent: true },
      { source: '/team', destination: '/#team', permanent: true },
      { source: '/team/', destination: '/#team', permanent: true },

      // Services redirects
      { source: '/leistungen', destination: '/#services', permanent: true },
      { source: '/leistungen/', destination: '/#services', permanent: true },
      { source: '/service/urologie', destination: '/leistungen/urologie', permanent: true },
      { source: '/service/urologie/:path*', destination: '/leistungen/urologie', permanent: true },
      { source: '/leistungen-alt/urologie', destination: '/leistungen/urologie', permanent: true },
      { source: '/leistungen-alt/urologie/:path*', destination: '/leistungen/urologie', permanent: true },
      { source: '/leistungen-alt/vasektomie', destination: '/leistungen/beschneidung-vasektomie', permanent: true },
      { source: '/leistungen-alt/vasektomie/:path*', destination: '/leistungen/beschneidung-vasektomie', permanent: true },
      { source: '/leistungen-alt/beschneidung', destination: '/leistungen/beschneidung-vasektomie', permanent: true },
      { source: '/leistungen-alt/beschneidung/:path*', destination: '/leistungen/beschneidung-vasektomie', permanent: true },
      { source: '/leistungen/notfallpraxis-walk-in', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen/notfallpraxis-walk-in/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen/walk-in-notfall', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen/walk-in-notfall/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/notfallpraxis-walk-in', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/notfallpraxis-walk-in/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/walk-in', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/walk-in/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/notfall', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/notfall/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen-alt/notfall', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen-alt/notfall/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen-alt/walk-in', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/leistungen-alt/walk-in/:path*', destination: '/leistungen/akutsprechstunde', permanent: true },
      { source: '/service/:path*', destination: '/#services', permanent: true },
      { source: '/leistungen-unserer-praxis', destination: '/#services', permanent: true },
      { source: '/leistungen-unserer-praxis/:path*', destination: '/#services', permanent: true },
      { source: '/leistungen-alt', destination: '/#services', permanent: true },
      { source: '/leistungen-alt/:path*', destination: '/#services', permanent: true },
      { source: '/hauseigene-apotheke', destination: '/#services', permanent: true },
      { source: '/hauseigene-apotheke/:path*', destination: '/#services', permanent: true },

      // Old WordPress sitemaps → new sitemap
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/page-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/service-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/doctor-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/author-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/category-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/gallery-item-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/gallery-item-type-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/page.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post_service.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post_doctor.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post_gallery-item.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post_faq.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post_testimonial.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/taxonomy_category.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/taxonomy_gallery-item-type.xml', destination: '/sitemap.xml', permanent: true },
    ];
  },
};

module.exports = nextConfig;

