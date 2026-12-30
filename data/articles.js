/* Articles and news of /ratgeber. The answers are read from the practice's texts (serviceTexts.js,
   homeFaq.js) and never retyped, so an article cannot contradict a service page. Only headings and
   intros are written here, without medical claims. New medical text needs a doctor's approval first.
   Do not write for "ohne Termin", "Notfall" or "Walk-in": the practice works by appointment only.
   Order: the first article is the large one. Add date: 'YYYY-MM-DD' when an article goes online;
   without it no date is shown.
   Import this file in server components only. */
import { SITE } from './siteData';
import { SERVICE_TEXTS } from './serviceTexts';
import { getService } from './services';
import { homeAnswer } from './homeFaq';

const found = (value, where) => {
  if (!value) throw new Error(`Text not found: ${where}`);
  return value;
};
const section = (slug, heading) =>
  found(SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading), `${slug} / ${heading}`);
const text = (slug, heading) => found(section(slug, heading).text, `${slug} / ${heading}`);
const answer = (slug, q) =>
  found(SERVICE_TEXTS[slug].faqs.find((f) => f.q === q)?.a, `${slug} / ${q}`);

export const TOPICS = {
  fachgebiete: 'Urologie & Herz',
  beschwerden: 'Beschwerden',
  praxis: 'Termin & Praxis',
};

export const ARTICLES = [
  {
    slug: 'erster-besuch-beim-urologen',
    serviceSlug: 'urologie',
    img: '/images/services/arzt-bespricht-unterlagen.webp',
    imgAlt: 'Arzt bespricht Unterlagen mit einer Patientin',
    topic: 'fachgebiete',
    title: 'Zum ersten Mal beim Urologen: Was Sie erwartet',
    metaTitle: 'Erster Besuch beim Urologen in Winterthur',
    metaDesc: 'Erster Termin beim Urologen in Winterthur: typische Gründe, Ablauf der Untersuchung, was Sie mitbringen und wer bezahlt. Sprechstunde nur mit Termin.',
    intro: 'Mit welchen Beschwerden Sie kommen können, was im ersten Termin passiert und was Sie mitbringen.',
    sections: [
      { heading: 'Mit welchen Beschwerden gehe ich zum Urologen?', text: text('urologie', 'Was ist das?') },
      { heading: 'Was passiert im ersten Termin?', text: text('urologie', 'Ablauf') },
      { heading: 'Was bringe ich mit?', text: text('urologie', 'Termin') },
      { heading: 'Brauche ich eine Überweisung?', text: homeAnswer('Brauche ich für die Urologie oder Kardiologie eine Überweisung?') },
      { heading: 'Unter welcher Nummer erreiche ich die Urologie?', text: homeAnswer('Wie erreiche ich die Urologie?') },
    ],
  },
  {
    slug: 'herzstolpern-druck-auf-der-brust',
    serviceSlug: 'kardiologie',
    img: '/images/services/ekg-elektroden.webp',
    imgAlt: 'EKG-Kabel auf einem EKG-Ausdruck',
    topic: 'fachgebiete',
    title: 'Herzstolpern oder Druck auf der Brust: Was tun?',
    metaTitle: 'Herzstolpern: Wann zum Kardiologen?',
    metaDesc: 'Herzstolpern, Herzrasen, Druck auf der Brust: wann Sie 144 wählen, was das EKG zeigt und was der Kardiologe in Winterthur abklärt. Nur mit Termin.',
    intro: 'Wann Sie sofort Hilfe holen und was in der Sprechstunde abgeklärt wird.',
    sections: [
      { heading: 'Wann wähle ich sofort 144?', text: text('kardiologie', 'Dringende Fälle'), urgent: true },
      { heading: 'Welche Beschwerden klärt der Kardiologe ab?', text: text('kardiologie', 'Was ist das?') },
      { heading: 'Was zeigt ein EKG?', text: text('herzuntersuchung', 'Was ist das?') },
      { heading: 'Ist ein EKG schmerzhaft?', text: answer('herzuntersuchung', 'Ist ein EKG schmerzhaft?') },
      { heading: 'Wie läuft der Termin beim Kardiologen ab?', text: text('kardiologie', 'Ablauf') },
      { heading: 'Wer bezahlt die Abklärung?', text: text('kardiologie', 'Kosten') },
    ],
  },
  {
    slug: 'ueberweisung-hausarztmodell-hmo-telmed',
    serviceSlug: 'ueberweisung-koordination',
    img: '/images/services/bericht-auf-klemmbrett.webp',
    imgAlt: 'Notizen auf einem Klemmbrett',
    topic: 'praxis',
    title: 'Hausarztmodell, HMO, Telmed: Wann brauche ich eine Überweisung?',
    metaTitle: 'Überweisung bei Hausarzt-, HMO- und Telmed-Modell',
    metaDesc: 'Hausarzt-, HMO- oder Telmed-Modell: wann Sie eine Überweisung brauchen und wer sie ausstellt. Hausarztpraxis in Winterthur, Sprechstunde nur mit Termin.',
    intro: 'Was Ihr Versicherungsmodell für den Besuch bei einer Fachärztin oder einem Facharzt bedeutet.',
    sections: [
      { heading: 'Bei welchem Modell brauche ich eine Überweisung?', text: text('ueberweisung-koordination', 'Hausarztmodell') },
      { heading: 'Gilt das auch für Urologie und Kardiologie in der Praxis?', text: homeAnswer('Brauche ich für die Urologie oder Kardiologie eine Überweisung?') },
      { heading: 'Was kläre ich vor dem ersten Termin mit der Krankenkasse?', text: homeAnswer('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?') },
      { heading: 'Wie läuft die Überweisung ab?', text: text('ueberweisung-koordination', 'Ablauf') },
      { heading: 'Was kostet die Koordination?', text: text('ueberweisung-koordination', 'Kosten') },
    ],
  },
  {
    slug: 'blutwerte-wann-ist-das-resultat-da',
    serviceSlug: 'labor',
    topic: 'beschwerden',
    title: 'Blut abgenommen: Wann ist das Resultat da?',
    metaTitle: 'Blutwerte: Wann ist das Resultat da?',
    metaDesc: 'Welche Blutwerte noch während der Konsultation vorliegen, welche ins externe Labor gehen und wann Sie nüchtern kommen. Hausarzt Winterthur, nur mit Termin.',
    intro: 'Welche Werte rasch vorliegen, welche ins externe Labor gehen und wann Sie nüchtern kommen.',
    sections: [
      { heading: 'Wie schnell liegen die Resultate vor?', text: answer('labor', 'Wie schnell liegen die Resultate vor?') },
      { heading: 'Welche Werte bestimmt die Praxis selbst?', text: text('labor', 'Ablauf') },
      { heading: 'Was lässt sich mit Blut und Urin abklären?', text: text('labor', 'Was ist das?') },
      { heading: 'Muss ich nüchtern kommen?', text: text('labor', 'Vorbereitung') },
      { heading: 'Wer bezahlt die Untersuchung?', text: text('labor', 'Kosten') },
    ],
  },
  {
    slug: 'harnwegsinfekt-hausarzt-oder-urologie',
    serviceSlug: 'akutsprechstunde',
    img: '/images/services/blutroehrchen-zentrifuge.webp',
    imgAlt: 'Ein Probenröhrchen wird in eine Zentrifuge gestellt',
    topic: 'fachgebiete',
    title: 'Harnwegsinfekt: Hausarzt oder Urologie?',
    metaTitle: 'Harnwegsinfekt: Hausarzt oder Urologie?',
    metaDesc: 'Harnwegsinfekt oder häufiger Harndrang: wann die Akutsprechstunde passt und wann die Urologie. Praxis in Winterthur, Sprechstunde nur mit Termin.',
    intro: 'Beide Sprechstunden sind in derselben Praxis. So finden Sie die richtige Nummer.',
    sections: [
      { heading: 'Wann bin ich in der Akutsprechstunde richtig?', text: text('akutsprechstunde', 'Was ist das?') },
      { heading: 'Wie wird ein Infekt abgeklärt?', text: text('akutsprechstunde', 'Ablauf') },
      { heading: 'Wann ist die urologische Sprechstunde die richtige?', text: text('urologie', 'Was ist das?') },
      { heading: 'Welche Nummer wähle ich?', text: homeAnswer('Wie erreiche ich die Urologie?') },
      { heading: 'Was mache ich, wenn die Praxis geschlossen ist?', text: answer('akutsprechstunde', 'Was mache ich, wenn die Praxis geschlossen ist?'), urgent: true },
    ],
  },
  {
    slug: 'ohr-verstopft-wattestaebchen',
    serviceSlug: 'ohrenspuelung',
    topic: 'beschwerden',
    title: 'Ohr verstopft: Warum Wattestäbchen nicht helfen',
    metaTitle: 'Ohr verstopft? Warum Wattestäbchen nicht helfen',
    metaDesc: 'Druck im Ohr, schlechteres Hören: warum Wattestäbchen schaden, wie die Ohrenspülung in Winterthur abläuft und wann nicht gespült wird. Nur mit Termin.',
    intro: 'Woher der Druck im Ohr kommt und wie der Gehörgang wieder frei wird.',
    sections: [
      { heading: 'Woher kommt das Gefühl, dass das Ohr zu ist?', text: text('ohrenspuelung', 'Was ist das?') },
      { heading: 'Warum schaden Wattestäbchen?', text: answer('ohrenspuelung', 'Warum sollte man keine Wattestäbchen verwenden?') },
      { heading: 'Wie läuft die Ohrenspülung ab?', text: text('ohrenspuelung', 'Ablauf') },
      { heading: 'Wann darf nicht gespült werden?', text: text('ohrenspuelung', 'Wann nicht?') },
      { heading: 'Wer bezahlt die Ohrenspülung?', text: text('ohrenspuelung', 'Kosten') },
    ],
  },
  {
    slug: 'praxis-geschlossen-wer-hilft',
    serviceSlug: 'akutsprechstunde',
    topic: 'praxis',
    title: 'Mittwoch, Freitag, Wochenende: Wer hilft, wenn die Praxis zu ist?',
    metaTitle: 'Praxis geschlossen: Wer hilft in Winterthur?',
    metaDesc: 'Krank am Mittwoch, Freitag oder Wochenende? Diese Nummern helfen in Winterthur, und so erhalten Sie rasch einen Termin. Unsere Sprechstunde nur mit Termin.',
    intro: 'Welche Nummer Sie wählen und wie Sie danach rasch einen Termin erhalten.',
    sections: [
      { heading: 'Wen rufe ich in dringenden Fällen an?', text: text('akutsprechstunde', 'Dringende Fälle'), urgent: true },
      { heading: 'Wann ist die Praxis offen?', text: homeAnswer('Brauche ich für jeden Besuch einen Termin?') },
      { heading: 'Wie erhalte ich rasch einen Termin?', text: answer('akutsprechstunde', 'Bekomme ich noch am selben Tag einen Termin?') },
      { heading: 'Erhalte ich ein Arztzeugnis?', text: answer('akutsprechstunde', 'Erhalte ich ein Arztzeugnis für meinen Arbeitgeber?') },
    ],
  },
  {
    slug: 'fahrkontrolle-ab-75-vorbereiten',
    serviceSlug: 'verkehrsmedizin',
    topic: 'praxis',
    title: 'Führerausweis ab 75: So bereiten Sie die Kontrolle vor',
    metaTitle: 'Führerausweis ab 75: Kontrolle vorbereiten',
    metaDesc: 'Kontrolle ab 75 Jahren in Winterthur: was untersucht wird, was Sie mitbringen, wie oft sie nötig ist und wer sie bezahlt. Untersuchung nur mit Termin.',
    intro: 'Was geprüft wird, was Sie einpacken und wie lange es dauert.',
    sections: [
      { heading: 'Wann muss ich zur Kontrolle?', text: answer('verkehrsmedizin', 'Ab welchem Alter muss ich zur Kontrolluntersuchung?') },
      { heading: 'Was wird untersucht?', text: text('verkehrsmedizin', 'Ablauf') },
      { heading: 'Was bringe ich mit?', text: text('verkehrsmedizin', 'Mitbringen') },
      { heading: 'Wer bezahlt die Kontrolle?', text: text('verkehrsmedizin', 'Kosten') },
    ],
  },
  {
    slug: 'erster-termin-checkliste',
    serviceSlug: 'allgemeine-untersuchung',
    topic: 'praxis',
    title: 'Neu in Winterthur? Checkliste für den ersten Hausarzttermin',
    metaTitle: 'Erster Hausarzttermin in Winterthur: Checkliste',
    metaDesc: 'Neuer Hausarzt in Winterthur: was Sie zum ersten Termin mitbringen, wie die Untersuchung abläuft und was sie kostet. Sprechstunde nur mit Termin.',
    intro: 'Was Sie einpacken, was wir untersuchen und was Sie vorher klären.',
    sections: [
      { heading: 'Nehmen Sie neue Patientinnen und Patienten auf?', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?') },
      { heading: 'Was bringe ich mit?', text: homeAnswer('Was muss ich zum ersten Termin mitbringen?') },
      { heading: 'Was passiert bei der ersten Untersuchung?', text: text('allgemeine-untersuchung', 'Ablauf') },
      { heading: 'Welche Sprachen sprechen Sie?', text: homeAnswer('Welche Sprachen sprechen Sie?') },
      { heading: 'Was kostet die Konsultation?', text: homeAnswer('Was kostet eine Konsultation?') },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesFor = (serviceSlug) => ARTICLES.filter((a) => a.serviceSlug === serviceSlug);

/* "Aktuelles" on /ratgeber. To add news: put a new entry at the top, with date: 'YYYY-MM-DD'
   when the date is confirmed. Only confirmed facts. */
export const NEWS = [
  { title: 'Kardiologie in der Praxis', text: getService('kardiologie').text, href: '/leistungen/kardiologie', link: 'Zur Kardiologie-Sprechstunde' },
  { title: 'Eigene Nummer für die Urologie', text: homeAnswer('Wie erreiche ich die Urologie?'), href: '/leistungen/urologie', link: 'Zur Urologie-Sprechstunde' },
  { title: 'Neue Patientinnen und Patienten', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?').replace(/^Ja\. /, ''), href: SITE.bookingUrl, link: 'Termin online buchen' },
];
