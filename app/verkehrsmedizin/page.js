import Link from 'next/link';
import Image from 'next/image';
import { CalendarIcon, PhoneIcon, MapPinIcon, ClockIcon, ArrowRightIcon } from '@/components/Icons';

export const metadata = {
  title: 'Strassenverkehrsuntersuchung Winterthur | Verkehrsmedizinische Untersuchung Zürich',
  description:
    'Amtlich anerkannte Strassenverkehrsuntersuchung winterthur & verkehrsmedizinische Untersuchung Zürich (Stufen 1–3). Fahreignungsuntersuchung Zürich online buchen!',
  alternates: {
    canonical: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
  },
  openGraph: {
    title: 'Strassenverkehrsuntersuchung Winterthur | Verkehrsmedizinische Untersuchung Zürich',
    description:
      'Amtlich anerkannte Strassenverkehrsuntersuchung winterthur und verkehrsmedizinische Untersuchung Zürich der Stufen 1 bis 3 nahe Bahnhof Winterthur. Schnelle Termine.',
    url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
    images: [
      {
        url: '/images/services/Fahreignungsabklärung.webp',
        width: 800,
        height: 600,
        alt: 'Verkehrsmedizinische Untersuchung in Winterthur',
      },
    ],
    type: 'article',
    locale: 'de_CH',
  },
};

export default function VerkehrsmedizinWinterthurPage() {
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin#procedure',
    name: 'Verkehrsmedizinische Kontrolluntersuchung Stufen 1, 2 und 3',
    description:
      'Amtlich anerkannte verkehrsmedizinische Kontrolluntersuchungen der Stufen 1 bis 3 nach den Richtlinien des Strassenverkehrsamtes für Senioren ab 75, Berufschauffeure und bei behördlichen Auflagen.',
    url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
    image: 'https://hausarztpraxis-winterthur.ch/images/services/Fahreignungsabklärung.webp',
    procedureType: 'http://schema.org/NoninvasiveProcedure',
    provider: {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': 'https://hausarztpraxis-winterthur.ch/#clinic',
      name: 'Hausarztpraxis Winterthur',
      url: 'https://hausarztpraxis-winterthur.ch',
      telephone: '+41 52 212 35 36',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Eichgutstrasse 1',
        addressLocality: 'Winterthur',
        postalCode: '8400',
        addressCountry: 'CH',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 1',
            description: 'Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 2',
            description: 'Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 3',
            description: 'Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Fahreignungsuntersuchung',
            description: 'Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Strassenverkehrsuntersuchung',
            description: 'Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Ärztliche Untersuchung für den Führerausweis',
            description: 'Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
        ],
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin#breadcrumb',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://hausarztpraxis-winterthur.ch',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Leistungen',
        item: 'https://hausarztpraxis-winterthur.ch/#services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Verkehrsmedizin (Stufen 1–3)',
        item: 'https://hausarztpraxis-winterthur.ch/verkehrsmedizin',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Führen Sie die Strassenverkehrsuntersuchung winterthur und Strassenverkehrsuntersuchung Zürich durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, an der Eichgutstrasse 1 nahe Bahnhof Winterthur führen wir die amtlich anerkannte Strassenverkehrsuntersuchung winterthur für Senioren (Stufe 1), die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure sowie die Strassenverkehrsuntersuchung Stufe 3 Zürich bei Vorerkrankungen und StVA-Auflagen durch.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe in Winterthur?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Wenn Sie eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, liegt unsere Hausarztpraxis zentral direkt beim Hauptbahnhof Winterthur mit direkter Terminbuchung und schneller Zeugnisausstellung.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Stufen der verkehrsmedizinischen Untersuchung führen Sie in Winterthur durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In der Hausarztpraxis Winterthur an der Eichgutstrasse 1 führen wir behördlich anerkannte Kontrolluntersuchungen der Stufen 1, 2 und 3 durch. Dies umfasst Stufe 1 für Senioren ab 75 Jahren, Stufe 2 für Berufschauffeure (LKW, Bus, Taxi) sowie Stufe 3 bei Vorerkrankungen und behördlichen Auflagen des Strassenverkehrsamtes.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wer führt die verkehrsmedizinische Untersuchung in Winterthur durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Die Untersuchungen werden von Dipl. Arzt Awad Abuawad, leitender Arzt und behördlich anerkannter Verkehrsmediziner der Stufen 1 bis 3, an der Eichgutstrasse 1 durchgeführt.',
        },
      },
      {
        '@type': 'Question',
        name: 'Was muss ich zum Untersuchungstermin mitbringen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bitte bringen Sie das offizielle Aufgebotsformular des Strassenverkehrsamtes, Ihren Führerausweis, einen gültigen amtlichen Ausweis (ID oder Pass), Ihre Sehhilfe (Brille/Kontaktlinsen inklusive aktuellem Brillenpass) sowie Ihre Medikamentenliste mit.',
        },
      },
      {
        '@type': 'Question',
        name: 'Werden die Kosten von der Krankenkasse übernommen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nein, verkehrsmedizinische Untersuchungen sind gemäss KVG nicht kassenpflichtig und müssen als Selbstzahlerleistung vor Ort beglichen werden. Sie erhalten eine detaillierte Quittung zur Vorlage.',
        },
      },
      {
        '@type': 'Question',
        name: 'Werden auch Aufgebote ausserkantonaler Strassenverkehrsämter bearbeitet?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, als offiziell anerkannte Verkehrsmediziner können unsere Ärzte Formulare aller Schweizer Kantone (z. B. Zürich, Thurgau, St. Gallen, Schaffhausen) bearbeiten und abstempeln.',
        },
      },
    ],
  };

  return (
    <main role="main" className="winterthurVmPage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="winterthurHero">
        <div className="heroInner">
          <nav aria-label="Breadcrumb">
            <Link href="/" className="backNav">
              ← Startseite
            </Link>{' '}
            <span style={{ opacity: 0.6 }}>/</span>{' '}
            <Link href="/hausarzt-winterthur" className="backNav" style={{ marginLeft: 6 }}>
              Standort Winterthur
            </Link>
          </nav>

          <div className="badgePill">Offizielle StVA Untersuchungsstelle Stufen 1–3</div>

          <h1>Strassenverkehrsuntersuchung Winterthur &amp; Verkehrsmedizinische Untersuchung Zürich (Stufen 1–3)</h1>

          <p className="heroSub">
            Amtlich anerkannte Strassenverkehrsuntersuchung winterthur und Fahreignungsuntersuchung Zürich für das Strassenverkehrsamt (StVA)
            an der Eichgutstrasse 1 – nur 3 Gehminuten vom Bahnhof Winterthur entfernt. Gründlich, zeitnah und unkompliziert für alle Stufen.
          </p>

          <div className="heroButtons">
            <a
              href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
              target="_blank"
              rel="noopener noreferrer"
              className="btnHeroPrimary"
            >
              <CalendarIcon size={18} /> Online-Termin buchen
            </a>
            <a href="tel:0522123536" className="btnHeroSecondary">
              <PhoneIcon size={18} /> 052 212 35 36
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="pageContentWrap">
        {/* Vorgeschlagener Webseitentext Banner */}
        <section className="officialAnnouncementSection">
          <div className="officialAnnouncementCard">
            <span className="officialBadge">Offizielle Information der Jerumed-Praxen</span>
            <h2 className="announcementTitle">Verkehrsmedizinische Untersuchungen – Stufe 1, 2 und 3</h2>
            <p className="announcementLead">
              Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und Strassenverkehrsuntersuchungen der Stufen 1, 2 und 3 an fünf zentralen Praxisstandorten im Kanton Zürich an:
            </p>
            <ul className="announcementList" style={{ margin: '14px 0 18px 20px', lineHeight: '1.9', color: '#1b424a', fontSize: '1.02rem' }}>
              <li><strong>Strassenverkehrsuntersuchung winterthur</strong> – Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)</li>
              <li><strong>Verkehrsmedizin Stufe 3 Altstetten</strong> – Hausarztpraxis Zürich Altstetten (Badenerstrasse 621, 8048 Zürich)</li>
              <li><strong>Verkehrsmedizin Stufe 3 Seefeld</strong> – Hausarztpraxis am Seefeld (Seefeldstrasse 187, 8008 Zürich)</li>
              <li><strong>Verkehrsmedizin Stufe 3 felsenau</strong> – Praxis Felsenau (Rosenthalstrasse 7a, 8636 Wald ZH)</li>
              <li><strong>Strassenverkehrsuntersuchung Dübendorf</strong> – Hausarztpraxis Dübendorf (Leepüntstrasse 5, 8600 Dübendorf)</li>
            </ul>
            <p className="announcementLead">
              Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter <strong>Dipl. Arzt Awad Abuawad</strong> und <strong>Frau Dr. med. (RO) Saskia Rodriguez</strong>.
            </p>
            <p className="announcementLead">
              Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren.
            </p>
            <div style={{ marginTop: 20 }}>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="btnHeroPrimary"
                style={{ display: 'inline-flex', padding: '14px 26px', textDecoration: 'none' }}
              >
                <CalendarIcon size={18} /> Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen
              </a>
            </div>
          </div>
        </section>

        {/* Main Visual */}
        <div className="visualCard">
          <Image
            src="/images/services/Fahreignungsabklärung.webp"
            alt="Verkehrsmedizinische Untersuchung in Winterthur nahe Hauptbahnhof"
            width={920}
            height={440}
            priority
            style={{ width: '100%', height: 'auto', maxHeight: 440, objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Lead Section */}
        <section className="sectionBlock">
          <h2 className="blockTitle">
            Kompetente Fahreignungsabklärung zentral beim Bahnhof Winterthur
          </h2>
          <p className="leadText">
            Sicherheit im Strassenverkehr erfordert verlässliche Gesundheit und gute Reaktionsfähigkeit.
            In unserer Hausarztpraxis an der Eichgutstrasse 1 in Winterthur führen wir die amtlich
            vorgeschriebenen verkehrsmedizinischen Kontrolluntersuchungen der Stufen 1 bis 3 nach den
            offiziellen Richtlinien des Strassenverkehrsamtes des Kantons Zürich (StVA) und der
            Schweizerischen Gesellschaft für Rechtsmedizin durch. Schnell, gründlich und unkompliziert.
          </p>
        </section>

        {/* The 3 Examination Levels */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Die drei gesetzlichen Untersuchungsstufen im Überblick</h2>
          <div className="levelsGrid">
            <div className="levelBox">
              <span className="levelTag">Stufe 1</span>
              <h3>Senioren ab 75 Jahren (Private Kategorien)</h3>
              <p>
                Gesetzlich vorgeschriebene Kontrolluntersuchung alle zwei Jahre für Fahrerinnen und
                Fahrer ab dem 75. Lebensjahr gemäss Strassenverkehrsgesetz (SVG).
              </p>
              <ul className="levelChecklist">
                <li>Führerausweis-Kategorien: A, A1, B, B1, F, G, M (PW und Motorräder).</li>
                <li>Überprüfung von Sehschärfe, Gesichtsfeld, Hörvermögen und Beweglichkeit.</li>
                <li>Testung von Herz-Kreislauf-Funktion, Reflexen und geistiger Leistungsfähigkeit.</li>
                <li>Direkte Ausstellung des offiziellen Attests für das Strassenverkehrsamt.</li>
              </ul>
            </div>

            <div className="levelBox">
              <span className="levelTag">Stufe 2</span>
              <h3>Strassenverkehrsuntersuchung Stufe 2 Zürich &amp; Winterthur</h3>
              <p>
                Regelmässige verkehrsmedizinische Eignungsprüfungen der 2. medizinischen Gruppe für den
                professionellen Güter- und Personentransport im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.
              </p>
              <ul className="levelChecklist">
                <li>Lastwagen (Kat. C, C1), Busse (Kat. D, D1) und Anhängerzüge (CE, DE).</li>
                <li>Gewerbsmässiger Personentransport (BPT / Taxi) und Ambulanz-Einsatzfahrer.</li>
                <li>Erweiterte medizinische Abklärung nach 5-Jahres- bzw. 3-Jahres-Intervallen.</li>
                <li>Urin-Schnellanalysen und kardiovaskuläre Risikobeurteilung vor Ort.</li>
              </ul>
            </div>

            <div className="levelBox">
              <span className="levelTag">Stufe 3</span>
              <h3>Strassenverkehrsuntersuchung Stufe 3 Zürich &amp; Winterthur</h3>
              <p>
                Fundierte verkehrsmedizinische Abklärungen im Rahmen der Strassenverkehrsuntersuchung Stufe 3 Zürich bei besonderen Vorerkrankungen oder auf behördliche Anordnung.
              </p>
              <ul className="levelChecklist">
                <li>Untersuchung nach Herzinfarkt, Bypass-Operation oder Schlaganfall.</li>
                <li>Beurteilung bei Diabetes mellitus (Hypoglykämie-Risiko) oder Epilepsie.</li>
                <li>Fahreignung bei neurologischen oder kognitiven Einschränkungen.</li>
                <li>Behördliche Wiederzulassungsprüfungen nach Führerausweisentzug.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Doctor Section */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Ihr untersuchender Arzt in Winterthur</h2>
          <div className="doctorCard">
            <div className="docAvatar">
              <Image
                src="/images/team/Dr. Awad.webp"
                alt="Dipl. Arzt Awad Abuawad – Anerkannter Verkehrsmediziner Winterthur"
                width={150}
                height={150}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="docInfo">
              <span className="docStufenBadge">Anerkannter Verkehrsmediziner Stufen 1–3</span>
              <h3>Dipl. Arzt Awad Abuawad</h3>
              <p className="docSubtitle">Leitender Arzt & Allgemeinmediziner FMH</p>
              <p className="docBio">
                Dipl. Arzt Awad Abuawad ist als behördlich anerkannter Vertrauensarzt für
                verkehrsmedizinische Untersuchungen der Stufen 1 bis 3 durch das Strassenverkehrsamt
                zugelassen. Er führt die Kontrolluntersuchungen verlässlich, respektvoll und ohne
                unnötige Bürokratie durch.
              </p>
              <Link href="/team/dipl-arzt-awad-abuawad" className="docLink">
                Arztprofil von Dr. Abuawad ansehen <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Location & Booking Box */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Verkehrsmedizinische Untersuchung in meiner Nähe – Standort Winterthur</h2>
          <p style={{ color: '#4b5563', marginBottom: 20, fontSize: '1.05rem', lineHeight: '1.6' }}>
            Suchen Sie eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich? Unsere zentrale Praxis an der Eichgutstrasse 1 liegt nur 3 Gehminuten vom Hauptbahnhof Winterthur und ist für Patientinnen und Patienten aus ganz Winterthur (Töss, Seen, Mattenbach, Wülflingen, Oberwinterthur) sowie dem Zürcher Weinland schnell und bequem erreichbar.
          </p>
          <div className="locationGrid">
            <div className="locationDetails">
              <div className="infoItem">
                <MapPinIcon size={22} className="infoIcon" />
                <div>
                  <strong>Adresse:</strong>
                  <p>Hausarztpraxis Winterthur</p>
                  <p>Eichgutstrasse 1, CH-8400 Winterthur</p>
                  <p style={{ fontSize: '0.88rem', color: '#64748b', marginTop: 4 }}>
                    (Nur 3 Minuten zu Fuss vom Hauptbahnhof Winterthur)
                  </p>
                  <a
                    href="https://maps.google.com/?q=Eichgutstrasse+1+8400+Winterthur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkInline"
                  >
                    In Google Maps öffnen →
                  </a>
                </div>
              </div>

              <div className="infoItem">
                <PhoneIcon size={22} className="infoIcon" />
                <div>
                  <strong>Telefon:</strong>
                  <p>
                    <a href="tel:0522123536" className="phoneText">
                      052 212 35 36
                    </a>
                  </p>
                  <p style={{ fontSize: '0.88rem', color: '#64748b' }}>
                    Telefonische Voranmeldung für das Strassenverkehrsamt
                  </p>
                </div>
              </div>

              <div className="infoItem">
                <ClockIcon size={22} className="infoIcon" />
                <div>
                  <strong>Öffnungszeiten:</strong>
                  <p>Mo – Fr: 09:00–13:00 & 14:00–18:00</p>
                  <p style={{ fontSize: '0.88rem', color: '#64748b' }}>Mittwoch & Freitag geschlossen</p>
                </div>
              </div>
            </div>

            {/* Booking Box */}
            <div className="bookingBox">
              <span className="bookingTag">Online-Termin</span>
              <h3>Termin für die Fahreignung buchen</h3>
              <p>
                Wählen Sie Ihren Wunschtermin bequem online. Schnelle Bestätigung per SMS und keine
                langen Wartezeiten in der Praxis.
              </p>
              <div className="bookingActions">
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnBookLarge"
                >
                  <CalendarIcon size={18} /> Direkt online buchen
                </a>
                <a href="tel:0522123536" className="btnCallLarge">
                  <PhoneIcon size={18} /> Telefonisch reservieren
                </a>
              </div>
              <div className="guaranteeNote">
                ✓ Schneller Befundbericht • Kurze Wartezeiten • Alle Kantone anerkannt
              </div>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Checkliste: Was Sie zum Untersuchungstermin mitbringen müssen</h2>
          <div className="checklistCard">
            <ul className="checkItems">
              <li>
                <strong>Offizielles StVA-Aufgebotsformular:</strong> Das Ihnen postalisch zugestellte
                Untersuchungsformular im Original.
              </li>
              <li>
                <strong>Amtlicher Lichtbildausweis:</strong> Gültige Identitätskarte (ID) oder Schweizer
                Pass.
              </li>
              <li>
                <strong>Aktueller Führerausweis:</strong> Im Original zur Vorlage.
              </li>
              <li>
                <strong>Sehhilfen & Brillenpass:</strong> Ihre Brille oder Kontaktlinsen inklusive des
                aktuellen Brillenpasses oder Berichts Ihres Augenarztes.
              </li>
              <li>
                <strong>Medikamentenliste:</strong> Aufstellung aller regelmässig eingenommenen
                Medikamente mit Dosierung.
              </li>
            </ul>
          </div>
        </section>

        {/* Section: Untersuchungsablauf */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Untersuchungsablauf – Schritt für Schritt zu Ihrem Zeugnis</h2>
          <div className="stepsGrid">
            <div className="stepCard">
              <div className="stepNumber">01</div>
              <h3>Empfang & Anamnese</h3>
              <p>
                Prüfung Ihrer mitgebrachten Dokumente (Aufgebotsformular, ID, Führerausweis) und
                Erfassung Ihrer gesundheitlichen Vorgeschichte sowie Medikation.
              </p>
            </div>
            <div className="stepCard">
              <div className="stepNumber">02</div>
              <h3>Seh- und Hörtest</h3>
              <p>
                Standardisierte Prüfung von Sehschärfe (mit/ohne Sehhilfe), Gesichtsfeld,
                Dämmerungssehen und Gehör gemäss den gesetzlichen Anforderungen der jeweiligen Stufe.
              </p>
            </div>
            <div className="stepCard">
              <div className="stepNumber">03</div>
              <h3>Körperliche & kognitive Prüfung</h3>
              <p>
                Blutdruckmessung, kardiovaskulärer Check, Prüfung von Reflexen, Motorik, Gleichgewicht
                und Orientierungs- bzw. Reaktionsfähigkeit.
              </p>
            </div>
            <div className="stepCard">
              <div className="stepNumber">04</div>
              <h3>Attest & StVA-Freigabe</h3>
              <p>
                Besprechung des Befunds, direktes Ausfüllen und Abstempeln Ihres amtlichen Zeugnisses
                für das Strassenverkehrsamt ohne Verzögerung.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Häufig gestellte Fragen (FAQ)</h2>
          <div className="faqGrid">
            <div className="faqCard">
              <h4>Führen Sie die Strassenverkehrsuntersuchung winterthur und Strassenverkehrsuntersuchung Zürich durch?</h4>
              <p>
                Ja. An der Eichgutstrasse 1 nahe Bahnhof Winterthur führen wir die amtlich anerkannte Strassenverkehrsuntersuchung winterthur für Senioren (Stufe 1), die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure sowie die Strassenverkehrsuntersuchung Stufe 3 Zürich bei Vorerkrankungen und StVA-Auflagen durch.
              </p>
            </div>
            <div className="faqCard">
              <h4>Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe in Winterthur?</h4>
              <p>
                Wenn Sie eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, bietet Ihnen unsere Hausarztpraxis zentral beim Bahnhof Winterthur zeitnahe Online-Termine mit minimalen Wartezeiten und direkter Zeugnisausstellung.
              </p>
            </div>
            <div className="faqCard">
              <h4>Ab welchem Alter gilt die Senioren-Kontrolluntersuchung im Kanton Zürich?</h4>
              <p>
                Im Kanton Zürich und in der gesamten Schweiz gilt die Altersgrenze von 75 Jahren. Sie
                erhalten das Aufgebot automatisch vom kantonalen Strassenverkehrsamt mit einer
                gesetzten Frist.
              </p>
            </div>
            <div className="faqCard">
              <h4>Wer übernimmt die Kosten der Untersuchung?</h4>
              <p>
                Verkehrsmedizinische Untersuchungen sind gemäss KVG keine Pflichtleistung der Krankenkasse.
                Die Kosten müssen als Selbstzahlerleistung vor Ort beglichen werden.
              </p>
            </div>
            <div className="faqCard">
              <h4>Können auch Aufgebote ausserkantonaler Strassenverkehrsämter bearbeitet werden?</h4>
              <p>
                Ja, als behördlich anerkannte Verkehrsmediziner können unsere Ärzte Formulare aller
                Schweizer Kantone (z. B. Zürich, Thurgau, St. Gallen, Schaffhausen) bearbeiten und
                beglaubigen.
              </p>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="sectionBlock">
          <h2 className="blockTitle">Weitere medizinische Leistungen in Winterthur</h2>
          <div className="relatedServicesGrid">
            <Link href="/hausarzt-winterthur" className="relatedCard">
              <h4>Hausarzt Winterthur</h4>
              <p>Umfassende Grundversorgung für die ganze Familie nahe Bahnhof.</p>
            </Link>
            <Link href="/leistungen/akutsprechstunde" className="relatedCard">
              <h4>Akutsprechstunde</h4>
              <p>Akutbehandlung nach Voranmeldung direkt an der Eichgutstrasse 1.</p>
            </Link>
            <Link href="/leistungen/herzuntersuchung" className="relatedCard">
              <h4>Herzuntersuchung (EKG)</h4>
              <p>Ruhe-EKG, Belastungs-EKG und kardiologische Risikodiagnostik.</p>
            </Link>
            <Link href="/leistungen/labor" className="relatedCard">
              <h4>In-House Praxislabor</h4>
              <p>Schnelle und präzise Blut- und Urinanalysen direkt vor Ort.</p>
            </Link>
          </div>
        </section>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .winterthurVmPage {
          font-family: var(--f-body, -apple-system, BlinkMacSystemFont, sans-serif);
          color: #1f2937;
          background: #fdfdfd;
          min-height: 100vh;
        }
        .winterthurHero {
          background: linear-gradient(135deg, #0f2c42, #1b4d73);
          color: white;
          padding: 64px 24px 72px;
          text-align: center;
        }
        .heroInner {
          max-width: 880px;
          margin: 0 auto;
        }
        .backNav {
          color: #67e8f9;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }
        .badgePill {
          display: inline-block;
          background: rgba(103, 232, 249, 0.18);
          border: 1px solid rgba(103, 232, 249, 0.4);
          color: #67e8f9;
          font-size: 13px;
          font-weight: 700;
          padding: 5px 16px;
          border-radius: 999px;
          margin: 18px 0;
          text-transform: uppercase;
        }
        .winterthurHero h1 {
          font-family: var(--f-head, serif);
          font-size: clamp(28px, 4.2vw, 44px);
          line-height: 1.25;
          margin-bottom: 16px;
        }
        .heroSub {
          font-size: clamp(16px, 1.8vw, 19px);
          line-height: 1.6;
          color: #e0f2fe;
          margin-bottom: 28px;
        }
        .heroButtons {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .btnHeroPrimary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0284c7;
          color: white;
          padding: 13px 26px;
          border-radius: 8px;
          font-weight: 700;
          text-decoration: none;
        }
        .btnHeroSecondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          padding: 13px 24px;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
        }
        .pageContentWrap {
          max-width: 1040px;
          margin: 0 auto;
          padding: 48px 24px 80px;
        }
        .visualCard {
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 48px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
        }
        .sectionBlock {
          margin-bottom: 56px;
        }
        .blockTitle {
          font-family: var(--f-head, serif);
          font-size: clamp(24px, 3.2vw, 32px);
          color: #0f2c42;
          margin-bottom: 20px;
        }
        .leadText {
          font-size: 1.15rem;
          line-height: 1.75;
          color: #334155;
        }
        .levelsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 24px;
          margin-top: 24px;
        }
        .levelBox {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 26px 22px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
        }
        .levelTag {
          display: inline-block;
          background: #e0f2fe;
          color: #0369a1;
          font-weight: 800;
          font-size: 12.5px;
          padding: 4px 10px;
          border-radius: 6px;
          margin-bottom: 12px;
        }
        .levelBox h3 {
          font-size: 19px;
          color: #0f2c42;
          margin-bottom: 10px;
        }
        .levelBox p {
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 16px;
        }
        .levelChecklist {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .levelChecklist li {
          font-size: 13.5px;
          line-height: 1.5;
          color: #334155;
          margin-bottom: 8px;
          padding-left: 20px;
          position: relative;
        }
        .levelChecklist li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #0284c7;
          font-weight: 700;
        }
        .doctorCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 28px;
          display: flex;
          gap: 24px;
          align-items: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
        }
        @media (max-width: 680px) {
          .doctorCard {
            flex-direction: column;
            text-align: center;
          }
        }
        .docAvatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          border: 3px solid #e0f2fe;
        }
        .docStufenBadge {
          font-size: 12px;
          font-weight: 700;
          color: #0284c7;
          text-transform: uppercase;
          margin-bottom: 6px;
        }
        .docInfo h3 {
          font-size: 21px;
          color: #0f2c42;
          margin-bottom: 4px;
        }
        .docSubtitle {
          font-size: 14px;
          color: #64748b;
          margin-bottom: 12px;
        }
        .docBio {
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 14px;
        }
        .docLink {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: #0284c7;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
        }
        .locationGrid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 780px) {
          .locationGrid {
            grid-template-columns: 1fr;
          }
        }
        .locationDetails {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px;
        }
        .infoItem {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
        }
        .infoItem:last-child {
          margin-bottom: 0;
        }
        .infoItem strong {
          display: block;
          margin-bottom: 4px;
          color: #0f2c42;
        }
        .phoneText {
          color: #0284c7;
          font-size: 1.25rem;
          font-weight: 800;
          text-decoration: none;
        }
        .linkInline {
          color: #0284c7;
          font-weight: 600;
          text-decoration: none;
        }
        .bookingBox {
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          border: 1px solid #bae6fd;
          border-radius: 12px;
          padding: 28px 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .bookingTag {
          align-self: center;
          background: #0284c7;
          color: white;
          font-size: 11.5px;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 20px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .bookingBox h3 {
          font-size: 21px;
          color: #0f2c42;
          margin-bottom: 10px;
        }
        .bookingBox p {
          font-size: 14px;
          color: #475569;
          line-height: 1.5;
          margin-bottom: 20px;
        }
        .bookingActions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .btnBookLarge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #0284c7;
          color: white;
          padding: 12px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .btnCallLarge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: white;
          border: 1px solid #cbd5e1;
          color: #0f2c42;
          padding: 11px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .guaranteeNote {
          margin-top: 14px;
          font-size: 12px;
          color: #64748b;
        }
        .checklistCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px;
        }
        .checkItems {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .checkItems li {
          font-size: 14.5px;
          line-height: 1.6;
          margin-bottom: 12px;
          padding-left: 26px;
          position: relative;
          color: #334155;
        }
        .checkItems li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #0284c7;
          font-weight: 800;
          font-size: 17px;
        }
        .faqGrid {
          display: grid;
          gap: 16px;
        }
        .faqCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 20px;
        }
        .faqCard h4 {
          font-size: 16px;
          color: #0f2c42;
          margin-bottom: 8px;
        }
        .faqCard p {
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
        }
        .relatedServicesGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }
        .relatedCard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 18px;
          text-decoration: none;
          color: inherit;
          transition: border-color 0.2s, transform 0.2s;
        }
        .relatedCard:hover {
          border-color: #0284c7;
          transform: translateY(-2px);
        }
        .relatedCard h4 {
          font-size: 16px;
          color: #0f2c42;
          margin-bottom: 6px;
        }
        .relatedCard p {
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }
        .officialAnnouncementSection {
          margin-bottom: 32px;
        }
        .officialAnnouncementCard {
          background: linear-gradient(135deg, rgba(2, 132, 199, 0.08), rgba(15, 44, 66, 0.05));
          border: 1.5px solid rgba(2, 132, 199, 0.35);
          border-radius: 12px;
          padding: 30px 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
        }
        .officialBadge {
          display: inline-block;
          background: #0f2c42;
          color: #38bdf8;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .announcementTitle {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          color: #0f2c42;
          margin-bottom: 16px;
          line-height: 1.3;
        }
        .announcementLead {
          font-size: 16px;
          line-height: 1.65;
          color: #334155;
          margin-bottom: 12px;
        }
        .stepsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .stepCard {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .stepCard:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }
        .stepNumber {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(2, 132, 199, 0.15);
          color: #0284c7;
          font-weight: 800;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .stepCard h3 {
          font-size: 17px;
          font-weight: 700;
          color: #0f2c42;
          margin-bottom: 8px;
        }
        .stepCard p {
          font-size: 13.5px;
          line-height: 1.55;
          color: #475569;
        }
      ` }} />
    </main>
  );
}

