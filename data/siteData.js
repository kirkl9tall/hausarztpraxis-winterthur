/* ══════════════════════════════════════════════
   Practice details, menu and partners: the one source for the whole site
   ══════════════════════════════════════════════ */

const HOURS = 'Mo, Di, Do 09:00–13:00 und 14:00–18:00';
const CLOSED = 'Mi, Fr, Sa, So geschlossen';
const HOURS_NOTE = 'Sprechstunde nur mit Termin';

export const SITE = {
  name: 'Hausarztpraxis Winterthur',
  url: 'https://hausarztpraxis-winterthur.ch',
  bookingUrl: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking',
  email: 'praxis-winterthur@hin.ch',
  address: 'Eichgutstrasse 1, 8400 Winterthur',
  addressStreet: 'Eichgutstrasse 1',
  addressCity: '8400 Winterthur',
  hours: HOURS,
  closed: CLOSED,
  hoursNote: HOURS_NOTE,
  hoursFull: `${HOURS} · ${CLOSED} · ${HOURS_NOTE}`,
  mapEmbed: 'https://maps.google.com/maps?q=Eichgutstrasse%201%2C%208400%20Winterthur&z=16&ie=UTF8&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Eichgutstrasse%201%2C%208400%20Winterthur',
  /* Facebook and Instagram are the shared accounts of all Praxen Jerumed; the Google profile is Winterthur's own */
  facebook: 'https://www.facebook.com/people/Praxen-Jerumed/61561645107988/',
  instagram: 'https://www.instagram.com/praxenjerumed/',
  googleBusiness: 'https://www.google.com/maps?cid=3431201059397173840',
  logoUrl: '/images/logo.webp',
};

/* Two lines. Never put both numbers in one link: a patient would reach the wrong one. */
export const PHONES = {
  hausarzt: { line: 'hausarzt', label: 'Hausarzt', number: '052 212 35 36', tel: '+41522123536' },
  urologie: { line: 'urologie', label: 'Urologie', number: '052 551 00 49', tel: '+41525510049' },
};
/* Both lines, the one that fits the page first */
export const phonesFor = (line) =>
  line === 'urologie' ? [PHONES.urologie, PHONES.hausarzt] : [PHONES.hausarzt, PHONES.urologie];

/* Outside opening hours */
export const AERZTEFON = { number: '0800 33 66 55', tel: '+41800336655' };

/* "day" is the English name for JSON-LD and for finding today */
export const OPENING = [['09:00', '13:00'], ['14:00', '18:00']];
export const OPEN_DAYS = [
  { short: 'Mo', name: 'Montag', day: 'Monday' },
  { short: 'Di', name: 'Dienstag', day: 'Tuesday' },
  { short: 'Do', name: 'Donnerstag', day: 'Thursday' },
];

/* Absolute links, so the menu also works from the inner pages */
export const NAV_LINKS = [
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Urologie', href: '/leistungen/urologie' },
  { label: 'Kardiologie', href: '/leistungen/kardiologie' },
  { label: 'Team', href: '/team' },
  { label: 'Ratgeber', href: '/ratgeber' },
  { label: 'Kontakt', href: '/#contact' },
];

/* More links in the footer */
export const LOCAL_LINKS = [
  { label: 'Neue Patientinnen und Patienten', href: '/hausarzt-winterthur' },
  { label: 'Häufige Fragen', href: '/#faq' },
  { label: 'Regenerative Medizin & Longevity', href: '/#naturmedizin' },
  { label: 'PRP-Therapie (Eigenblut)', href: '/leistungen/prp-therapie' },
];

export const FOOTER_PARTNERS = [
  { label: 'Praxen Jerumed', link: 'https://praxen-jerumed.ch/' },
  { label: 'Hausarztpraxis Dübendorf', link: 'https://hausarztpraxis-duebendorf.ch/' },
  { label: 'Hausarztpraxis Zürich-Altstetten', link: 'https://praxis-altstetten.ch/' },
  { label: 'Hausarztpraxis am Seefeld', link: 'https://www.praxis-seefeld.ch/' },
  { label: 'Praxis Felsenau', link: 'https://praxis-felsenau.ch/' },
  { label: 'Ästhetische Medizin', link: 'https://www.med-esthec.ch/' },
  { label: 'Jerumed Shop', link: 'https://jerumed.com/' },
  { label: 'Labor Team', link: 'https://www.laborteam.ch/' },
];

/* Used by the Longevity section. Do not change. */
export const NATURMEDIZIN = [
  { title: "Vitamin-C-Hochdosis IV", desc: "Stärkt das Immunsystem, wirkt antioxidativ und unterstützt bei Infektanfälligkeit und chronischer Erschöpfung.", price: "ab CHF 250" },
  { title: "NAD+ Infusion", desc: "Das «Anti-Aging-Molekül» fördert die zelluläre Energieproduktion und ist hocheffektiv bei chronischer Müdigkeit.", price: "ab CHF 450" },
  { title: "Glutathion-Infusion", desc: "Das stärkste körpereigene Antioxidans zur Entgiftung und zum Schutz vor oxidativem Stress.", price: "ab CHF 280" },
  { title: "Eisen-Infusion", desc: "Schnelle Behandlung von Eisenmangel — eine der häufigsten Ursachen für ständige Müdigkeit und Erschöpfung.", price: "ab CHF 200" },
  { title: "Aminosäuren-Infusion", desc: "Bausteine für Muskelaufbau, Neurotransmitter-Balance und mentale Klarheit bei Erschöpfungszuständen.", price: "ab CHF 300" },
  { title: "Vitamin-Shots (B12, D3)", desc: "Schnelle intramuskuläre Versorgung mit Vitamin B12, D3 oder B-Komplex gegen Müdigkeit und Antriebslosigkeit.", price: "ab CHF 50" },
  { title: "Ozon-Eigenbluttherapie", desc: "Verbessert die Sauerstoffversorgung der Zellen, wirkt durchblutungsfördernd und aktiviert das Immunsystem.", price: "ab CHF 180" },
  { title: "PRP-Eigenbluttherapie", desc: "Plättchenreiches Plasma zur natürlichen Geweberegeneration bei Gelenk- und Hautproblemen.", price: "ab CHF 350" },
  { title: "Peptidtherapie", desc: "Spezifische Aminosäureketten zur Unterstützung von Heilungsprozessen und Anti-Aging.", price: "ab CHF 300" },
  { title: "Rotlichttherapie", desc: "Fördert die Durchblutung und unterstützt die zelluläre Energieproduktion in den Mitochondrien.", price: "ab CHF 80" },
  { title: "PEMF-Therapie", desc: "Pulsierende Magnetfeldtherapie zur Verbesserung der Mikrozirkulation und Zellregeneration.", price: "ab CHF 100" },
  { title: "Mikronährstofftherapie", desc: "Gezielte, laborbasierte Supplementierung zum Ausgleich von Defiziten und Stoffwechseloptimierung.", price: "ab CHF 150" },
  { title: "Stressmedizin & Burnout", desc: "Ganzheitliche Konzepte zur Cortisol-Regulation, Resilienz-Stärkung und Behandlung von Erschöpfung.", price: "ab CHF 200" },
  { title: "Long-Covid-Therapie", desc: "Spezialprogramm bei Post-Covid-Fatigue, Atembeschwerden und anhaltender Erschöpfung.", price: "ab CHF 300" },
  { title: "Hormonoptimierung", desc: "Diagnostik und Ausgleich hormoneller Dysbalancen mit bioidentischen Hormonen.", price: "ab CHF 350" },
];