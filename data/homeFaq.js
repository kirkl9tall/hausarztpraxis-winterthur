/* Questions of the homepage: the one source for the visible list and the FAQPage JSON-LD.
   The wording is approved by the practice, so do not rephrase it here. */
export const HOME_FAQ = [
  {
    "q": "Nehmen Sie neue Patientinnen und Patienten auf?",
    "a": "Ja. Die Hausarztpraxis Winterthur nimmt neue Patientinnen und Patienten jeden Alters auf, in der Hausarztmedizin und in der Urologie. Einen Termin buchen Sie online oder unter 052 212 35 36."
  },
  {
    "q": "Brauche ich für jeden Besuch einen Termin?",
    "a": "Ja, wir arbeiten nur mit Termin – so bleiben die Wartezeiten kurz. Die Praxis ist Montag, Dienstag und Donnerstag geöffnet. Online können Sie rund um die Uhr buchen."
  },
  {
    "q": "Wie erreiche ich die Urologie?",
    "a": "Für die urologische Sprechstunde rufen Sie direkt 052 551 00 49 an oder buchen online. Für alle anderen Anliegen gilt die Hausarzt-Nummer 052 212 35 36."
  },
  {
    "q": "Welche urologischen Behandlungen bieten Sie an?",
    "a": "Dr. med. Jamil Alsaaydeh, Facharzt für Urologie, klärt Beschwerden von Blase, Prostata, Nieren und Harnwegen bei Frauen und Männern ab. In der Praxis führt er zudem Vasektomien und Beschneidungen durch."
  },
  {
    "q": "Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?",
    "a": "Rufen Sie uns an: Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag. Ausserhalb der Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55 (gratis, rund um die Uhr). Bei Lebensgefahr wählen Sie 144."
  },
  {
    "q": "Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?",
    "a": "Wir rechnen mit allen Schweizer Krankenkassen über die Grundversicherung ab. Haben Sie ein Hausarzt-, HMO- oder Telmed-Modell, prüfen Sie bitte vor dem ersten Termin, ob unsere Praxis auf der Liste Ihrer Krankenkasse steht."
  },
  {
    "q": "Brauche ich für die Urologie oder Kardiologie eine Überweisung?",
    "a": "Mit einem Hausarzt-, HMO- oder Telmed-Modell brauchen Sie meist eine Überweisung – diese stellen wir Ihnen in der Praxis direkt aus. Mit einem Standardmodell können Sie direkt einen Termin buchen."
  },
  {
    "q": "Was kostet eine Konsultation?",
    "a": "Ärztliche Leistungen werden nach dem Tarif TARDOC über die Grundversicherung abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Einige Leistungen zahlt die Grundversicherung nicht, zum Beispiel bestimmte Check-ups, verkehrsmedizinische Untersuchungen oder Longevity-Behandlungen. Wir informieren Sie vorher über die Kosten."
  },
  {
    "q": "Was muss ich zum ersten Termin mitbringen?",
    "a": "Ihre Versichertenkarte, eine Liste Ihrer Medikamente, Ihren Impfausweis und – falls vorhanden – Berichte oder Laborresultate früherer Ärztinnen und Ärzte."
  },
  {
    "q": "Welche Untersuchungen machen Sie direkt in der Praxis?",
    "a": "Im Praxislabor untersuchen wir Blut und Urin; viele Resultate liegen noch während der Konsultation vor. Zudem machen wir EKG und Lungenfunktionstests (Spirometrie). Für Röntgenbilder melden wir Sie direkt bei einem Radiologie-Institut an."
  },
  {
    "q": "Welche Sprachen sprechen Sie?",
    "a": "Deutsch, Englisch, Arabisch und Russisch – je nach Ärztin oder Arzt."
  },
  {
    "q": "Wie komme ich zur Praxis?",
    "a": "Sie finden uns an der Eichgutstrasse 1 in 8400 Winterthur."
  }
];

export const homeAnswer = (q) => {
  const found = HOME_FAQ.find((f) => f.q === q);
  if (!found) throw new Error(`Question not found: ${q}`);
  return found.a;
};
