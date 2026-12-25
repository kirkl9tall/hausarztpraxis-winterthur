/* ══════════════════════════════════════════════════════════════
   JSON-LD Structured Data – Hausarztpraxis Winterthur
   All URLs use the canonical domain (ohne www).
   ══════════════════════════════════════════════════════════════ */

const CANONICAL = 'https://hausarztpraxis-winterthur.ch';

/* ── MedicalBusiness + LocalBusiness Schema ── */
const medicalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "MedicalClinic"],
  "@id": "https://hausarztpraxis-winterthur.ch/#clinic",
  "name": "Hausarztpraxis Winterthur",
  "alternateName": [
    "Jerumed Praxis Winterthur",
    "Eichgutpraxis Winterthur",
    "Arztpraxis Winterthur",
    "Ärzte Winterthur",
    "Ärztezentrum Winterthur",
    "Gesundheitszentrum Winterthur",
    "Gemeinschaftspraxis Winterthur",
    "Praxis Eichgutstrasse Winterthur"
  ],
  "url": CANONICAL,
  "mainEntityOfPage": CANONICAL,
  "logo": "https://hausarztpraxis-winterthur.ch/logo.png",
  "image": [
    "https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp",
    "https://hausarztpraxis-winterthur.ch/og-image.jpg"
  ],
  "photo": "https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp",
  "description": "Ihre moderne Hausarztpraxis und medizinisches Zentrum in Winterthur an der Eichgutstrasse 1: Allgemeinmedizin, Urologie, Beschneidung, Vasektomie, EKG und Labor. Neue Patientinnen und Patienten herzlich willkommen.",
  "keywords": "Hausarzt Winterthur, Arzt Winterthur, Ärzte Winterthur, Urologie Winterthur, Urologe Winterthur, Vasektomie Winterthur, Beschneidung Winterthur, Kinderbeschneidung, Allgemeinmedizin, 8400 Winterthur, Hausarzt in der Nähe, Neue Patienten",
  "telephone": "+41 52 212 35 36",
  "email": "info@hausarztpraxis-winterthur.ch",
  "foundingDate": "2018",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Eichgutstrasse 1",
    "addressLocality": "Winterthur",
    "postalCode": "8400",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.5001,
    "longitude": 8.7238
  },
  "areaServed": [
    { "@type": "City", "name": "Winterthur", "sameAs": "https://www.wikidata.org/wiki/Q9125" },
    { "@type": "AdministrativeArea", "name": "Winterthur Bahnhof" },
    { "@type": "AdministrativeArea", "name": "Oberwinterthur" },
    { "@type": "AdministrativeArea", "name": "Seen" },
    { "@type": "AdministrativeArea", "name": "Hegi" },
    { "@type": "AdministrativeArea", "name": "Wülflingen" },
    { "@type": "AdministrativeArea", "name": "Töss" },
    { "@type": "AdministrativeArea", "name": "Veltheim" },
    { "@type": "AdministrativeArea", "name": "Kanton Zürich" }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "worstRating": "1",
    "reviewCount": "47"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "availableLanguage": [
    { "@type": "Language", "name": "German", "alternateName": "de" },
    { "@type": "Language", "name": "English", "alternateName": "en" },
    { "@type": "Language", "name": "Arabic", "alternateName": "ar" },
    { "@type": "Language", "name": "Italian", "alternateName": "it" },
    { "@type": "Language", "name": "Russian", "alternateName": "ru" }
  ],
  "medicalSpecialty": [
    "General Practice",
    "PrimaryCare",
    "Urology",
    "Emergency",
    "Allgemeinmedizin",
    "Innere Medizin",
    "Urologie",
    "Kardiologie"
  ],
  "hasMap": "https://maps.google.com/?q=Hausarztpraxis+Winterthur+Eichgutstrasse",
  "priceRange": "$$",
  "currenciesAccepted": "CHF",
  "paymentAccepted": "Krankenkasse, Barzahlung, Kreditkarte",
  "sameAs": [
    "https://praxen-jerumed.ch",
    "https://praxis-altstetten.ch/",
    "https://praxis-seefeld.ch/",
    "https://hausarztpraxis-duebendorf.ch/",
    "https://spitex-jerumed.ch/",
    "https://www.med-esthec.ch"
  ],
  "parentOrganization": {
    "@type": "MedicalOrganization",
    "@id": "https://praxen-jerumed.ch/#organization",
    "name": "Praxen Jerumed"
  },
  "employee": [
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#jamil-alsaaydeh`,
      "name": "Dr. med. Jamil Alsaaydeh",
      "jobTitle": "Facharzt für Urologie",
      "url": `${CANONICAL}/team/dr-jamil-alsaaydeh`
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#awad-abuawad`,
      "name": "Dipl. Arzt Awad Abuawad",
      "jobTitle": "Praktischer Arzt / Allgemeinmedizin FMH",
      "url": `${CANONICAL}/team/dipl-arzt-awad-abuawad`
    },
    {
      "@type": "Physician",
      "@id": `${CANONICAL}/#mohammad-kassar`,
      "name": "Dr. med. Mohammad Kassar",
      "jobTitle": "Facharzt Kardiologie / Allgemeine Innere Medizin FMH",
      "url": `${CANONICAL}/team/dr-med-mohammad-kassar`
    }
  ],
  "medicalService": [
    { "@type": "MedicalProcedure", "name": "Akutsprechstunde & Notfalltermine Winterthur" },
    { "@type": "MedicalProcedure", "name": "Hausärztliche Grundversorgung & Allgemeinmedizin" },
    { "@type": "MedicalProcedure", "name": "Urologische Diagnostik & Therapie Winterthur" },
    { "@type": "MedicalProcedure", "name": "Vasektomie (Unterbindung beim Mann)" },
    { "@type": "MedicalProcedure", "name": "Beschneidung (Zirkumzision Kinder & Erwachsene)" },
    { "@type": "MedicalProcedure", "name": "EKG Winterthur" },
    { "@type": "MedicalProcedure", "name": "Labordiagnostik Winterthur" },
    { "@type": "MedicalProcedure", "name": "Röntgen Winterthur" },
    { "@type": "MedicalProcedure", "name": "Fahreignungsabklärung Winterthur" },
    { "@type": "MedicalProcedure", "name": "Lungenuntersuchung / Spirometrie" },
    { "@type": "MedicalTherapy", "name": "PRP Therapie Winterthur" },
    { "@type": "MedicalTherapy", "name": "Eiseninfusion Winterthur" },
    { "@type": "MedicalProcedure", "name": "Vorsorgeuntersuchung Winterthur" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 1",
        "description": "Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 2",
        "description": "Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Verkehrsmedizinische Untersuchung Stufe 3",
        "description": "Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Fahreignungsuntersuchung",
        "description": "Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Strassenverkehrsuntersuchung",
        "description": "Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      },
      {
        "@type": "Offer",
        "name": "Ärztliche Untersuchung für den Führerausweis",
        "description": "Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).",
        "category": "Verkehrsmedizin",
        "url": `${CANONICAL}/verkehrsmedizin`,
        "priceCurrency": "CHF"
      }
    ]
  }
};

/* ── MedicalProcedure Schemas (jede Leistung einzeln) ── */
const medicalProcedureSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Herzuntersuchung (EKG)',
    procedureType: 'https://schema.org/DiagnosticProcedure',
    description:
      'Umfassende kardiologische Diagnostik mit modernsten EKG-Geräten. Ruhe-EKG und Langzeit-EKG zur Früherkennung von Herzrhythmusstörungen.',
    bodyLocation: 'Herz',
    howPerformed: 'Nicht-invasives Elektrokardiogramm (EKG) in der Praxis',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Lungenuntersuchung (Spirometrie)',
    procedureType: 'https://schema.org/DiagnosticProcedure',
    description:
      'Spirometrie und Lungenfunktionstests für eine präzise Diagnose der Atemwege bei Asthma, COPD und anderen Lungenerkrankungen.',
    bodyLocation: 'Lunge',
    howPerformed: 'Spirometrie-Messung direkt in der Praxis',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Röntgenuntersuchung',
    procedureType: 'https://schema.org/DiagnosticProcedure',
    description:
      'Hausärztliche Röntgenabklärung und Indikationsstellung mit koordinierter Zuweisung an Radiologiepartner.',
    howPerformed: 'Digitales Röntgen in der Praxis',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Ohrenspülung',
    procedureType: 'https://schema.org/TherapeuticProcedure',
    description:
      'Professionelle Ohrenreinigung und Cerumen-Entfernung für besseres Hören und Wohlbefinden.',
    bodyLocation: 'Ohr / Gehörgang',
    howPerformed: 'Schonende professionelle Spülung',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Check-ups & Atteste',
    procedureType: 'https://schema.org/DiagnosticProcedure',
    description:
      'Medizinische Check-ups, Gesundheitsatteste und Fahreignungsabklärung – schnell und unkompliziert.',
    howPerformed: 'Klinische Untersuchung, Blutentnahme und ärztliche Beurteilung',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Eisenmangel- und Mineralinfusion',
    procedureType: 'https://schema.org/TherapeuticProcedure',
    description:
      'Intravenöse Eisen- und Mineralinfusionen zur Behandlung von chronischer Müdigkeit und Leistungsminderung.',
    howPerformed: 'Massgeschneiderte intravenöse Infusion in der Praxis',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Labordiagnostik',
    procedureType: 'https://schema.org/DiagnosticProcedure',
    description:
      'Umfassende Laboranalysen mit schnellen Ergebnissen: Blutbild, Entzündungswerte, Stoffwechsel- und Schilddrüsenparameter.',
    howPerformed: 'Blut- und Urinanalyse im hauseigenen Praxislabor',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Urologische Untersuchung',
    procedureType: 'https://schema.org/DiagnosticProcedure',
    description:
      'Fachärztliche urologische Diagnostik und Therapie: Blasenbeschwerden, Harnwegsinfekte, Nierenerkrankungen und Prostataprobleme.',
    bodyLocation: 'Harnwege, Nieren, Prostata',
    howPerformed: 'Ultraschall, Laboranalysen und klinische Untersuchung',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'PRP-Therapie (Eigenblutbehandlung)',
    procedureType: 'https://schema.org/TherapeuticProcedure',
    description:
      'Platelet-Rich Plasma Therapie zur natürlichen Geweberegeneration und Hautverjüngung. 100% natürlich aus eigenem Blut.',
    howPerformed: 'Blutentnahme, Zentrifugation und Reinjektion des plättchenreichen Plasmas',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Vasektomie (Unterbindung)',
    procedureType: 'https://schema.org/SurgicalProcedure',
    description:
      'Vasektomie (Unterbindung beim Mann) als sichere und dauerhafte Verhütungsmethode. Fachärztliche Durchführung in unserer Praxis.',
    bodyLocation: 'Männliche Geschlechtsorgane',
    howPerformed: 'Kleinchirurgischer Eingriff in Lokalanästhesie',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Beschneidung (Zirkumzision)',
    procedureType: 'https://schema.org/SurgicalProcedure',
    description:
      'Fachärztliche Durchführung der Beschneidung (Zirkumzision) für Kinder und Erwachsene aus medizinischen oder religiös-kulturellen Gründen in Winterthur.',
    bodyLocation: 'Männliche Geschlechtsorgane',
    howPerformed: 'Ambulanter chirurgischer Eingriff in Lokalanästhesie',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: 'Akutsprechstunde & Notfalltermine Winterthur',
    procedureType: 'https://schema.org/MedicalProcedure',
    description:
      'Akutversorgung und Behandlung von Notfällen nach Voranmeldung in Winterthur direkt an der Eichgutstrasse 1 (3 Gehminuten vom Hauptbahnhof).',
    howPerformed: 'Sorgfältige klinische Erstabklärung und Behandlung nach Terminvereinbarung vor Ort',
    url: CANONICAL,
    availableService: { '@id': `${CANONICAL}/#clinic` },
  },
];

/* ══ FAQPage Schema (boosts AI Overviews + Featured Snippets) ══ */
const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': [
    {
      '@type': 'Question',
      'name': 'Nimmt die Hausarztpraxis Winterthur neue Patientinnen und Patienten auf?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Ja, wir nehmen jederzeit gerne neue Patientinnen und Patienten für die hausärztliche Grundversorgung sowie für die urologische Sprechstunde auf. Wir arbeiten mit allen Schweizer Krankenkassen zusammen (Grundversicherung KVG, Hausarzt- und HMO-Modelle).'
      }
    },
    {
      '@type': 'Question',
      'name': 'Bieten Sie kurzfristige Akuttermine bei plötzlichen Beschwerden an?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Ja, bei akuten Beschwerden und dringenden gesundheitlichen Anliegen vergeben wir nach vorheriger Voranmeldung zeitnahe Termine am selben Tag. Termine können bequem online oder telefonisch unter 052 212 35 36 vereinbart werden.'
      }
    },
    {
      '@type': 'Question',
      'name': 'Welche urologischen Behandlungen und ambulanten Eingriffe werden angeboten?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Unser Facharzt für Urologie, Dr. med. Jamil Alsaaydeh, bietet spezialisierte Diagnostik und Therapien für Nieren, Blase und Prostata sowie ambulante kleinchirurgische Eingriffe in Lokalanästhesie: die dauerhafte Vasektomie (Sterilisation des Mannes) sowie die fachgerechte, schonende Beschneidung (Zirkumzision) für Kinder und Erwachsene aus medizinischen Gründen oder religiös-kulturellen Traditionen.'
      }
    },
    {
      '@type': 'Question',
      'name': 'Welche diagnostischen Abklärungen stehen direkt in der Praxis zur Verfügung?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Dank moderner technischer Ausstattung verfügen wir über ein praxiseigenes Sofortlabor (Blut- und Entzündungswerte liegen in wenigen Minuten vor), Ruhe- und Langzeit-EKG, Lungenfunktionstests (Spirometrie) sowie modernen Ultraschall für Allgemeinmedizin und Urologie.'
      }
    }
  ]
};

/* ── WebSite Schema (für Sitelinks-Suchfeld) ── */
const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${CANONICAL}/#website`,
  name: 'Hausarztpraxis Winterthur',
  url: CANONICAL,
  inLanguage: 'de-CH',
  publisher: { '@id': `${CANONICAL}/#clinic` },
};

/* ── Doctors Schema ── */
const doctorsSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${CANONICAL}/#jamil-alsaaydeh`,
    name: 'Dr. med. Jamil Alsaaydeh',
    jobTitle: 'Facharzt für Urologie',
    description: 'Facharzt für Urologie in Winterthur. Spezialisiert auf Prostataerkrankungen, Blasenbeschwerden, Vasektomie und Beschneidung.',
    image: `${CANONICAL}/images/team/Dr.-med.-Jamil-Alsaaydeh.webp`,
    url: `${CANONICAL}/team/dr-jamil-alsaaydeh`,
    medicalSpecialty: ['Urology', 'GeneralPractice'],
    worksFor: { '@id': `${CANONICAL}/#clinic` },
    address: { '@type': 'PostalAddress', streetAddress: 'Eichgutstrasse 1', addressLocality: 'Winterthur', postalCode: '8400', addressCountry: 'CH' },
    telephone: '+41 52 212 35 36',
    knowsLanguage: ['de', 'ar', 'en', 'ru']
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${CANONICAL}/#awad-abuawad`,
    name: 'Dipl. Arzt Awad Abuawad',
    jobTitle: 'Praktischer Arzt / Allgemeinmedizin FMH',
    description: 'Diplomierter Arzt für Allgemeinmedizin in Winterthur. Ganzheitliche Grundversorgung und persönliche Betreuung.',
    image: `${CANONICAL}/images/team/Dr. Awad.webp`,
    url: `${CANONICAL}/team/dipl-arzt-awad-abuawad`,
    medicalSpecialty: 'GeneralPractice',
    worksFor: { '@id': `${CANONICAL}/#clinic` },
    address: { '@type': 'PostalAddress', streetAddress: 'Eichgutstrasse 1', addressLocality: 'Winterthur', postalCode: '8400', addressCountry: 'CH' },
    telephone: '+41 52 212 35 36',
    knowsLanguage: ['de', 'ar']
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${CANONICAL}/#mohammad-kassar`,
    name: 'Dr. med. Mohammad Kassar',
    jobTitle: 'Facharzt Kardiologie / Allgemeine Innere Medizin FMH',
    description: 'Facharzt für Kardiologie und Allgemeine Innere Medizin in Winterthur. Kardiologische Diagnostik und Herz-Kreislauf-Prävention.',
    image: `${CANONICAL}/images/team/Dr Mohamed Kassar.webp`,
    url: `${CANONICAL}/team/dr-med-mohammad-kassar`,
    medicalSpecialty: ['Cardiology', 'GeneralPractice'],
    worksFor: { '@id': `${CANONICAL}/#clinic` },
    address: { '@type': 'PostalAddress', streetAddress: 'Eichgutstrasse 1', addressLocality: 'Winterthur', postalCode: '8400', addressCountry: 'CH' },
    telephone: '+41 52 212 35 36',
    knowsLanguage: ['de', 'ar', 'en']
  }
];

/* ── BreadcrumbList Schema ── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Startseite',
      item: CANONICAL,
    },
  ],
};

/* ══════════ Exportierte Komponente ══════════ */
export function HomepageJsonLd() {
  return (
    <>
      {/* Breadcrumbs for Homepage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {/* FAQPage – Matches visible FAQs on homepage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema),
        }}
      />
      {/* MedicalProcedure – jede Leistung */}
      {medicalProcedureSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}

export default function JsonLd() {
  return (
    <>
      {/* MedicalBusiness / Praxis */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalBusinessSchema),
        }}
      />
      {/* WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
    </>
  );
}
