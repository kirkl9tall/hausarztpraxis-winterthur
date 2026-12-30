/* The clinic for JSON-LD. Every page points to this one @id.
   No rating, no founding date and no coordinates: none of them is confirmed. */
import { SITE, PHONES, OPEN_DAYS, OPENING } from './siteData';
import { TEAM } from './team';

export const CLINIC_ID = `${SITE.url}/#clinic`;
export const doctorId = (slug) => `${SITE.url}/team/${slug}#person`;

const international = ({ tel }) => tel.replace(/^(\+41)(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');
export const phoneForSchema = (line) => international(PHONES[line]);

/* Short version, used as provider or employer on the inner pages */
export const CLINIC = {
  '@type': 'MedicalClinic',
  '@id': CLINIC_ID,
  name: SITE.name,
  url: SITE.url,
  telephone: phoneForSchema('hausarzt'),
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.addressStreet,
    postalCode: '8400',
    addressLocality: 'Winterthur',
    addressRegion: 'ZH',
    addressCountry: 'CH',
  },
};

/* Full version, homepage only */
export const CLINIC_FULL = {
  '@context': 'https://schema.org',
  ...CLINIC,
  email: SITE.email,
  logo: `${SITE.url}${SITE.logoUrl}`,
  image: `${SITE.url}/og-image.jpg`,
  medicalSpecialty: ['https://schema.org/PrimaryCare', 'https://schema.org/Urologic', 'https://schema.org/Cardiovascular'],
  hasMap: SITE.googleBusiness,
  sameAs: [SITE.facebook, SITE.instagram],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Urologie',
    telephone: phoneForSchema('urologie'),
    availableLanguage: ['de', 'en', 'ru', 'ar'],
  },
  openingHoursSpecification: OPENING.map(([opens, closes]) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: OPEN_DAYS.map((d) => d.day),
    opens,
    closes,
  })),
  knowsLanguage: ['de', 'en', 'ar', 'ru'],
  employee: TEAM.map((d) => ({
    '@type': 'Person',
    '@id': doctorId(d.slug),
    name: d.name,
    jobTitle: d.role,
    url: `${SITE.url}/team/${d.slug}`,
  })),
};

/* items: [name, path] from the homepage to the current page */
export const breadcrumb = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${SITE.url}${items[items.length - 1][1]}#breadcrumb`,
  itemListElement: [['Startseite', ''], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE.url}${path}`,
  })),
});
