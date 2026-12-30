/* Doctors: name, title, languages and bio exactly as in the practice's text.
   Do not add other titles, other practices or years of experience.
   "sections" reads the text of the services, so a profile cannot contradict them.
   Import this file in server components only. */
import { SERVICE_TEXTS } from './serviceTexts';
import { homeAnswer } from './homeFaq';

const text = (slug, heading) => {
  const found = SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading)?.text;
  if (!found) throw new Error(`Text not found: ${slug} / ${heading}`);
  return found;
};
const answer = (slug, q) => {
  const found = SERVICE_TEXTS[slug].faqs.find((f) => f.q === q);
  if (!found) throw new Error(`Question not found: ${slug} / ${q}`);
  return found;
};
const home = (q) => ({ q, a: homeAnswer(q) });

const REFERRAL = home('Brauche ich für die Urologie oder Kardiologie eine Überweisung?');
const COSTS = home('Was kostet eine Konsultation?');

export const TEAM = [
  {
    "slug": "dipl-arzt-awad-abuawad",
    "name": "Dipl. Arzt Awad Abuawad",
    "role": "Praktischer Arzt",
    "photo": "/images/team/awad-abuawad.webp",
    "languages": "Deutsch, Arabisch",
    "bio": "Awad Abuawad ist Praktischer Arzt mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Dr. med. (RO) Saskia Rodriguez die Praxen Jerumed. Sein Staatsexamen hat er 2014 in Deutschland abgelegt; es ist seit 2016 in der Schweiz anerkannt. Er besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Als Hausarzt ist er erste Anlaufstelle bei akuten und chronischen Beschwerden, in der Vorsorge und bei der Koordination mit Fachärztinnen und Fachärzten. Sprachen: Deutsch, Arabisch.",
    "title": "Dipl. Arzt Awad Abuawad | Hausarzt Winterthur",
    "metaDesc": "Dipl. Arzt Awad Abuawad, Praktischer Arzt und Hausarzt in der Hausarztpraxis Winterthur. Sprachen: Deutsch, Arabisch. Online buchen, nur mit Termin.",
    "field": "Hausarztmedizin",
    "phoneLine": "hausarzt",
    "serviceSlugs": [
      "allgemeine-untersuchung",
      "akutsprechstunde",
      "chronische-krankheiten",
      "vorsorge-checkup",
      "labor"
    ]
  },
  {
    "slug": "dr-jamil-alsaaydeh",
    "name": "Dr. med. Jamil Alsaaydeh",
    "role": "Facharzt für Urologie",
    "photo": "/images/team/jamil-alsaaydeh.webp",
    "languages": "Deutsch, Englisch, Russisch, Arabisch",
    "bio": "Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie FMH. Er studierte Medizin in Charkiw (Ukraine), wo er 2006 promovierte, und war als Oberarzt und Belegarzt tätig. Seine Schwerpunkte sind Andrologie, Kinderurologie sowie die Urologie der Frau und die funktionelle Urologie; zudem hat er Erfahrung in der medikamentösen Tumortherapie. Er hat sich unter anderem in Urodynamik, Uro-Sonographie und Sexualmedizin weitergebildet. Sprachen: Deutsch, Englisch, Russisch, Arabisch.",
    "title": "Dr. med. Jamil Alsaaydeh | Urologe in Winterthur",
    "metaDesc": "Dr. med. Jamil Alsaaydeh, Urologe in der Hausarztpraxis Winterthur. Sprachen: Deutsch, Englisch, Russisch, Arabisch. Tel. 052 551 00 49, nur mit Termin.",
    "field": "Urologie",
    "phoneLine": "urologie",
    "serviceSlugs": [
      "urologie",
      "beschneidung-vasektomie"
    ]
  },
  {
    "slug": "dr-med-mohammad-kassar",
    "name": "PD Dr. med. Mohammad Kassar",
    "role": "Facharzt für Kardiologie, Privatdozent",
    "photo": "/images/team/mohammad-kassar.webp",
    "languages": "Deutsch, Arabisch, Englisch",
    "bio": "PD Dr. med. Mohammad Kassar ist Facharzt für Kardiologie (eidgenössischer Facharzttitel 2023) und Privatdozent. Sein Staatsexamen hat er 2015 in Deutschland abgelegt; es ist seit 2017 in der Schweiz anerkannt. In seiner Sprechstunde klärt er Herzbeschwerden ab – zum Beispiel Brustschmerzen, Herzrhythmusstörungen, Atemnot oder Bluthochdruck – und berät zur Vorbeugung von Herz-Kreislauf-Krankheiten. Sprachen: Deutsch, Arabisch, Englisch.",
    "title": "PD Dr. med. Mohammad Kassar | Kardiologe Winterthur",
    "metaDesc": "PD Dr. med. Mohammad Kassar, Kardiologe in der Hausarztpraxis Winterthur. Sprachen: Deutsch, Arabisch, Englisch. Online buchen, nur mit Termin.",
    "field": "Kardiologie",
    "phoneLine": "hausarzt",
    "serviceSlugs": [
      "kardiologie",
      "herzuntersuchung"
    ]
  }
];

/* Below the bio: what a patient wants to know before the first visit */
export const DOCTOR_MORE = {
  'dipl-arzt-awad-abuawad': {
    sections: [
      { heading: 'Der erste Termin beim Hausarzt', text: text('allgemeine-untersuchung', 'Ablauf') },
      { heading: 'Betreuung bei chronischen Krankheiten', text: text('chronische-krankheiten', 'Ablauf') },
      { heading: 'Plötzlich krank', text: text('akutsprechstunde', 'Ablauf') },
      { heading: 'Überweisung an Fachärztinnen und Fachärzte', text: text('ueberweisung-koordination', 'Hausarztmodell') },
    ],
    faqs: [
      home('Nehmen Sie neue Patientinnen und Patienten auf?'),
      home('Was muss ich zum ersten Termin mitbringen?'),
      home('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?'),
      COSTS,
    ],
  },
  'dr-jamil-alsaaydeh': {
    sections: [
      { heading: 'Womit Sie in die urologische Sprechstunde kommen können', text: text('urologie', 'Was ist das?') },
      { heading: 'Der erste Termin beim Urologen', text: text('urologie', 'Ablauf') },
      { heading: 'Vasektomie und Beschneidung', text: homeAnswer('Welche urologischen Behandlungen bieten Sie an?'), link: ['Mehr zu Beschneidung und Vasektomie', '/leistungen/beschneidung-vasektomie'] },
      { heading: 'Termin und Unterlagen', text: text('urologie', 'Termin') },
      { heading: 'Kosten und Überweisung', text: text('urologie', 'Kosten') },
    ],
    faqs: [
      home('Wie erreiche ich die Urologie?'),
      REFERRAL,
      answer('urologie', 'Behandelt der Urologe auch Frauen?'),
      answer('urologie', 'Welche Sprachen spricht Dr. med. Jamil Alsaaydeh?'),
    ],
  },
  'dr-med-mohammad-kassar': {
    sections: [
      { heading: 'Womit Sie in die kardiologische Sprechstunde kommen können', text: text('kardiologie', 'Was ist das?') },
      { heading: 'Der erste Termin beim Kardiologen', text: text('kardiologie', 'Ablauf') },
      { heading: 'Termin und Unterlagen', text: text('kardiologie', 'Termin') },
      { heading: 'Kosten und Überweisung', text: text('kardiologie', 'Kosten') },
    ],
    faqs: [
      REFERRAL,
      answer('kardiologie', 'Was tue ich bei plötzlichen starken Brustschmerzen?'),
      answer('herzuntersuchung', 'Ist ein EKG schmerzhaft?'),
      answer('kardiologie', 'Welche Sprachen spricht PD Dr. med. Mohammad Kassar?'),
    ],
  },
};
