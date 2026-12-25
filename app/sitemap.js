/* ══════════════════════════════════════════════════════════════
   Dynamic Sitemap – Hausarztpraxis Winterthur
   Generates /sitemap.xml automatically.
   All URLs use the canonical domain (ohne www).
   ══════════════════════════════════════════════════════════════ */

const CANONICAL = 'https://hausarztpraxis-winterthur.ch';

export default function sitemap() {
  return [
    {
      url: CANONICAL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${CANONICAL}/hausarzt-winterthur`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${CANONICAL}/verkehrsmedizin`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${CANONICAL}/leistungen/akutsprechstunde`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${CANONICAL}/leistungen/urologie`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/beschneidung-vasektomie`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/herzuntersuchung`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/lungenuntersuchungen`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/roentgenuntersuchung`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/ohrenspuelung`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/leistungen/check-ups`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/leistungen/mineralmangel`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/labor`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/therapien`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/leistungen/vorsorge-checkup`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/leistungen/prp-therapie`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${CANONICAL}/leistungen/fahreignungsabklaerung`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/team/dr-jamil-alsaaydeh`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/team/dipl-arzt-awad-abuawad`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/team/dr-med-mohammad-kassar`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${CANONICAL}/impressum`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${CANONICAL}/datenschutz`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${CANONICAL}/cookies`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
