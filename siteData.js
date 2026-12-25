/* ══════════════════════════════════════════════
   Hausarztpraxis Winterthur – Site Data
   ══════════════════════════════════════════════ */

export const SITE = {
  name: "Hausarztpraxis Winterthur",
  shortName: "Hausarztpraxis Winterthur",
  bookingUrl: "https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking",
  phone: "052 212 35 36",
  phoneTel: "0522123536",
  phoneUro: "052 551 00 49",
  phoneTelUro: "0525510049",
  email: "Praxis-winterthur@hin.ch",
  address: "Eichgutstrasse 1, CH-8400 Winterthur",
  addressStreet: "Eichgutstrasse 1",
  addressCity: "CH-8400 Winterthur",
  hours: "Mo, Di, Do: 09:00–13:00 & 14:00–18:00 | Mi, Fr, Sa & So: Geschlossen",
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  googleReviewUrl: "https://www.google.com/maps/place/Eichgutstrasse+1,+8400+Winterthur",
  mapEmbed: "https://maps.google.com/maps?q=Eichgutstrasse%201%208400%20Winterthur&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsLink: "https://maps.google.com/?q=Eichgutstrasse+1+8400+Winterthur",
  logoUrl: "/images/logo.webp",
  praxisPhotos: [
    { src: "/images/praxis/Empfang.webp", alt: "Empfang der Hausarztpraxis Winterthur" },
  ],
};

export const SERVICES = [
  {
    slug: "herzuntersuchung",
    title: "Herzuntersuchung",
    img: "/images/services/Herzuntersuchung.webp",
    short: "Umfassende kardiologische Diagnostik mit EKG.",
    full: "Umfassende kardiologische Diagnostik mit modernsten EKG-Geräten für Ihre Herzgesundheit. Wir führen Ruhe-EKGs und Langzeit-EKGs durch, um Herzrhythmusstörungen und andere kardiale Auffälligkeiten frühzeitig zu erkennen. Bei Bedarf überweisen wir Sie an spezialisierte Kardiologen in der Region.",
  },
  {
    slug: "lungenuntersuchungen",
    title: "Lungenuntersuchungen",
    img: "/images/services/Lungenuntersuchungen.webp",
    short: "Spirometrie und Lungenfunktionstests.",
    full: "Spirometrie und Lungenfunktionstests für eine präzise Diagnose Ihrer Atemwege. Ob Asthma, COPD oder andere Lungenerkrankungen – wir klären Ihre Beschwerden sorgfältig ab. Unsere modernen Spirometriesysteme ermöglichen schnelle und zuverlässige Messungen direkt in unserer Praxis.",
  },
  {
    slug: "roentgenuntersuchung",
    title: "Röntgenuntersuchung",
    img: "/images/services/Röntgenuntersuchung.webp",
    short: "Hausärztliche Abklärung & Zuweisung zur Radiologie.",
    full: "Hausärztliche Abklärung bei Verdacht auf Frakturen und Zuweisung für schnelle und zuverlässige Bildgebung. Ob Thorax-Röntgen, Knochen oder Gelenke – wir liefern Ihnen schnelle Resultate ohne lange Wartezeiten.",
  },
  {
    slug: "ohrenspuelung",
    title: "Ohrenspülung",
    img: "/images/services/Ohrenspülung.webp",
    short: "Professionelle Ohrenreinigung und -spülung.",
    full: "Professionelle Ohrenreinigung und -spülung für besseres Hören und Wohlbefinden. Verstopfte Gehörgänge durch Cerumen (Ohrenschmalz) können zu Hörminderung und Beschwerden führen. Wir entfernen Cerumen schonend und effektiv, sodass Sie sofort wieder besser hören können.",
  },
  {
    slug: "check-ups",
    title: "Check-ups & Atteste",
    img: "/images/services/Fahreignungsabklärung.webp",
    short: "Medizinische Check-ups und Ausstellung von Attesten.",
    full: "Medizinische Check-ups und Ausstellung von Gesundheitsattesten – schnell und unkompliziert. Ob für den Beruf, den Sport oder allgemeine Vorsorge, wir führen die notwendigen Untersuchungen sorgfältig durch und stellen Ihnen das entsprechende ärztliche Attest aus.",
  },
  {
    slug: "mineralmangel",
    title: "Mineral- & Eisenmangel",
    img: "/images/services/Eisenmangel.webp",
    short: "Behandlung bei Mineral- und Eisenmangel mittels Infusion.",
    full: "Behandlung von Erschöpfung und Müdigkeit bei Mineral- und Eisenmangel mittels Infusionen. Ein Mangel an essenziellen Mineralien oder Eisen ist eine der häufigsten Ursachen für chronische Müdigkeit und Leistungsminderung. In unserer Praxis bieten wir Ihnen eine schnelle und effektive Behandlung durch massgeschneiderte intravenöse Infusionen an.",
  },
  {
    slug: "labor",
    title: "Labor",
    img: "/images/services/Labor.webp",
    short: "Modernste Laborgeräte für schnelle Analysen.",
    full: "Modernste Laborgeräte für schnelle Ergebnisse und umfassende Analysen. Unser Praxislabor deckt ein breites Spektrum an Laboruntersuchungen ab: von Blutbild und Entzündungswerten bis zu Stoffwechsel- und Schilddrüsenparametern. Viele Ergebnisse liegen innerhalb weniger Minuten vor.",
  },
  {
    slug: "therapien",
    title: "Therapien",
    img: "/images/services/Leistungen und Therapien.webp",
    short: "Infusionstherapien, Impfungen und individuelle Behandlungen.",
    full: "Unser therapeutisches Angebot umfasst Infusionstherapien (Eisen, Vitamine), Impfberatungen, Reisemedizin, Wundversorgung und kleinchirurgische Eingriffe. Wir erstellen für Sie einen individuellen Therapieplan, der auf Ihre Bedürfnisse abgestimmt ist.",
  },
  {
    slug: "vorsorge-checkup",
    title: "Vorsorge & Check-up",
    img: "/images/services/Weitere Untersuchungen.webp",
    short: "Gesundheitschecks und Vorsorgeuntersuchungen.",
    full: "Umfassende Vorsorgeuntersuchungen und Gesundheitschecks für Ihre langfristige Gesundheit. Wir bieten individuelle Check-ups, reisemedizinische Beratung, Ernährungsberatung und gezielte Früherkennung von Risikofaktoren..",
  },
  {
    slug: "urologie",
    title: "Urologie, Vasektomie & Beschneidung",
    img: "/images/services/Urologie.webp",
    short: "Fachärztliche Diagnostik und Therapie der Harnwege, Vasektomie & Beschneidung.",
    full: "Unsere urologische Sprechstunde bietet Ihnen fachärztliche Diagnostik und Therapie aller Erkrankungen der Harnwege und Nieren. Wir behandeln Blasenbeschwerden, Harnwegsinfekte, Nierenerkrankungen sowie Prostataprobleme. Zudem bieten wir spezialisierte Eingriffe wie die Vasektomie (Unterbindung beim Mann) und die Beschneidung (Zirkumzision) an. Dank moderner Ultraschallgeräte und Laboranalysen direkt in unserer Praxis erhalten Sie schnelle und präzise Befunde. Für weiterführende Behandlungen arbeiten wir eng mit spezialisierten urologischen Zentren zusammen. Tel. Urologie: 052 551 00 49.",
  },
  {
    slug: "prp-therapie",
    title: "PRP-Therapie (Eigenblut)",
    img: "/images/prp-banner.webp",
    short: "Eigenblutbehandlung zur Geweberegeneration und Verjüngung.",
    full: "Die PRP-Therapie (Platelet-Rich Plasma oder Eigenblutbehandlung) ist eine hochwirksame, 100% natürliche Behandlung zur Regeneration und Verjüngung von Gewebe. Gewonnen aus Ihrem eigenen Blut, fördern konzentrierte Wachstumsfaktoren die Zellerneuerung, Kollagenbildung und Haarfollikel-Regeneration. Ideal für Hautverjüngung (Vampir-Lifting) und Haarausfall, wird diese Therapie unter höchsten medizinischen Standards direkt in unserer Praxis durchgeführt.",
  },
  {
    slug: "fahreignungsabklaerung",
    title: "Fahreignungsabklärung Stufe I bis III",
    img: "/images/services/Fahreignungsabklärung.webp",
    short: "Medizinische Abklärung der Fahreignung Stufe I bis III.",
    full: "Medizinische Abklärung der Fahreignung Stufe I bis III – schnell und unkompliziert. Ab einem bestimmten Alter oder bei bestimmten Erkrankungen ist eine ärztliche Bestätigung der Fahreignung notwendig. Wir führen die Untersuchung gemäss den Richtlinien des Strassenverkehrsamtes durch und stellen Ihnen das entsprechende Attest aus.",
  },
  {
    slug: "akutsprechstunde",
    title: "Akutsprechstunde & Dringliche Termine",
    img: "/images/praxis/Empfang.webp",
    short: "Reine Termin-Akutsprechstunde bei plötzlichen Beschwerden nach Voranmeldung.",
    full: "Bei akuten gesundheitlichen Beschwerden wie starken Infekten, Schmerzen oder kleineren Verletzungen vergeben wir dringliche Termine am selben Tag. Eine vorherige telefonische (052 212 35 36) oder Online-Voranmeldung ist zwingend erforderlich – wir sind keine offene Walk-in-Notfallstation.",
  },
  {
    slug: "beschneidung-vasektomie",
    title: "Beschneidung & Vasektomie",
    img: "/images/services/Urologie.webp",
    short: "Fachärztliche Zirkumzision (Kinder & Erwachsene) und Vasektomie durch Urologen.",
    full: "Facharzt Dr. med. Jamil Alsaaydeh führt in Winterthur ambulante Eingriffe durch: die fachgerechte, schonende Beschneidung (Zirkumzision) für Neugeborene, Kinder und Erwachsene aus medizinischer Indikation oder religiös-kulturellen Gründen sowie die schmerzarme Vasektomie (Sterilisation beim Mann).",
  },
];

export const TEAM = [
  {
    name: "Dr. med. Jamil Alsaaydeh",
    role: "Facharzt für Urologie",
    initials: "JA",
    photo: "/images/team/Dr.-med.-Jamil-Alsaaydeh.webp",
    bio: "Dr. med. Jamil Alsaaydeh ist Ihr Arzt des Vertrauens in Winterthur. Als Facharzt für Allgemeinmedizin bietet er eine umfassende hausärztliche Betreuung für die gesamte Familie. Mit einem besonderen Schwerpunkt auf Urologie deckt er ein breites Spektrum medizinischer Leistungen ab – von der Vorsorge und Diagnostik bis hin zu spezialisierten urologischen Untersuchungen und Behandlungen. Sein Ziel ist eine ganzheitliche, patientennahe Versorgung, die auf Vertrauen und Qualität aufbaut.",
    languages: "Deutsch, Arabisch, Englisch, Russisch",
    profileUrl: "/team/dr-jamil-alsaaydeh"
  },
  {
    name: "Dr. med. Mohammad Kassar",
    role: "Facharzt für Innere Medizin und Kardiologie",
    initials: "MK",
    photo: "/images/team/Dr Mohamed Kassar.webp",
    bio: "Dr. med. Mohammad Kassar ist Facharzt für Innere Medizin und Kardiologie mit langjähriger klinischer Erfahrung. Seine Schwerpunkte liegen in der kardiologischen Funktionsdiagnostik (EKG, Langzeit-Blutdruck), der internistischen Grundversorgung und der kardiovaskulären Prävention.",
    languages: "Deutsch, Arabisch, Englisch",
    profileUrl: "/team/dr-med-mohammad-kassar"
  },
  {
    name: "Dipl. Arzt Awad Abuawad",
    role: "Facharzt für Allgemeinmedizin",
    initials: "AA",
    photo: "/images/team/Dr. Awad.webp",
    bio: "Dipl. Arzt Awad Abuawad ist Facharzt für Allgemeinmedizin mit über 20 Jahren Erfahrung in der Grundversorgung. Er betreut Patientinnen und Patienten aller Altersgruppen. Sein Schwerpunkt liegt auf der ganzheitlichen Betreuung, Prävention und der persönlichen Arzt-Patient-Beziehung.",
    languages: "Deutsch, Arabisch",
    profileUrl: "/team/dipl-arzt-awad-abuawad"
  }, 
];

export const FOOTER_SERVICES = [
  { label: "Hausarzt Winterthur", link: "/hausarzt-winterthur" },
  { label: "Akutsprechstunde", link: "/leistungen/akutsprechstunde" },
  { label: "Urologie & Männergesundheit", link: "/leistungen/urologie" },
  { label: "Beschneidung & Vasektomie", link: "/leistungen/beschneidung-vasektomie" },
  { label: "Herzuntersuchung (EKG)", index: 0 },
  { label: "Lungenuntersuchungen (Spirometrie)", index: 1 },
  { label: "Röntgenuntersuchung", index: 2 },
  { label: "Ohrenspülung", index: 3 },
  { label: "Check-ups & Atteste", index: 4 },
  { label: "Eisenmangel & Infusionen", index: 5 },
  { label: "Praxislabor & Schnelltests", index: 6 },
  { label: "PRP-Therapie (Eigenblut)", index: 10 },
  { label: "Fahreignungsabklärung Stufe I–III", index: 11 },
];

export const FOOTER_PARTNERS = [
  { label: "Jerumed Shop", link: "https://jerumed.com" },
  { label: "Praxen Jerumed", link: "https://praxen-jerumed.ch/en" },
  { label: "Ästhetische Medizin", link: "https://www.med-esthec.ch" },
  { label: "Hausarztpraxis am Seefeld", link: "https://praxis-seefeld.ch" },
  { label: "Hausarztpraxis Altstetten", link: "https://praxis-altstetten.ch" },
  { label: "Hausarztpraxis Duebendorf", link: "https://hausarztpraxis-duebendorf.ch" },
  { label: "Spitex Jerumed", link: "https://spitex-jerumed.ch" },
  { label: "Jerumed Nexus", link: "https://jerumed-nexus.ch" },
  { label: "Praxis Felsenau", link: "https://praxis-felsenau.ch" },
  { label: "Labor Team", link: "https://www.laborteam.ch" },
];

export const NAV_LINKS = [
  { label: "Startseite", id: "hero" },
  { label: "Leistungen", id: "services" },
  { label: "Über uns", id: "about" },
  { label: "Team", id: "team" },
  { label: "Kontakt", id: "contact" },
];

export const FEATURES = [
  { label: "Präzise Diagnostik", sub: "Modernste Technik", iconKey: "diagnostik", desc: "Mittels modernem EKG und Laboranalysen sichern wir eine schnelle und fundierte Befunderhebung direkt vor Ort." },
  { label: "Eigenes Labor", sub: "Schnelle Befunde", iconKey: "labor", desc: "Umfassende Blut- und Urinwerte werten wir direkt in der Praxis aus – für verlässliche Ergebnisse in wenigen Minuten." },
  { label: "Urologie", sub: "Spezialisierte Fachpraxis", iconKey: "apotheke", desc: "Fachärztliche urologische Diagnostik und Therapie aller Erkrankungen der Harnwege direkt in unserer Praxis. Tel: 052 551 00 49." },
  { label: "Ganzheitliche Prävention", sub: "Vorsorge & Beratung", iconKey: "praevention", desc: "Mit massgeschneiderten Vorsorgeuntersuchungen und persönlicher Beratung schützen wir proaktiv Ihre Gesundheit und Ihr Wohlbefinden." },
];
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