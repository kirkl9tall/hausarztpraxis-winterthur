import { SITE, TEAM } from '@/data/siteData';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarIcon, PhoneIcon, MapPinIcon, ClockIcon, StarIcon } from '@/components/Icons';

export const metadata = {
  title: 'Hausarzt Winterthur | Neue Patienten willkommen',
  description: 'Ihr Hausarzt an der Eichgutstrasse 1 in Winterthur: Grundversorgung, Labor & Check-ups. Neue Patienten willkommen – jetzt buchen!',
  alternates: {
    canonical: '/hausarzt-winterthur',
  },
  keywords: [
    'Hausarzt Winterthur',
    'Hausarztpraxis Winterthur',
    'Hausarzt Winterthur neue Patienten',
    'Guter Hausarzt Winterthur',
    'Hausärzte Winterthur',
    'Arztpraxis Winterthur',
    'Hausarzt Oberwinterthur',
    'Hausarzt Winterthur Seen',
    'Hausarzt Winterthur Hegi',
    'Hausarzt Winterthur Bahnhof',
    'Hausarzt Winterthur Wülflingen',
    'Hausarzt Winterthur Töss',
    'Eichgutpraxis Winterthur',
    'Familienarzt Winterthur',
    'Allgemeinmedizin Winterthur'
  ],
  openGraph: {
    title: 'Hausarzt Winterthur | Neue Patienten willkommen',
    description: 'Ihr Hausarzt an der Eichgutstrasse 1 in Winterthur: Grundversorgung, Labor & Check-ups. Neue Patienten willkommen – jetzt buchen!',
    url: 'https://hausarztpraxis-winterthur.ch/hausarzt-winterthur',
    images: [{ url: 'https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp' }],
  },
};

export default function HausarztWinterthurPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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
        name: 'Hausarzt Winterthur',
        item: 'https://hausarztpraxis-winterthur.ch/hausarzt-winterthur',
      },
    ],
  };

  const clinicSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'Hausarztpraxis Winterthur – Hausärztliche Grundversorgung',
    alternateName: ['Eichgutpraxis Winterthur', 'Hausarztzentrum Winterthur'],
    url: 'https://hausarztpraxis-winterthur.ch/hausarzt-winterthur',
    image: 'https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp',
    photo: 'https://hausarztpraxis-winterthur.ch/images/praxis/Empfang.webp',
    telephone: '+41 52 212 35 36',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Eichgutstrasse 1',
      addressLocality: 'Winterthur',
      postalCode: '8400',
      addressCountry: 'CH',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 47.5001,
      longitude: 8.7238,
    },
    medicalSpecialty: ['PrimaryCare', 'GeneralPractice', 'Cardiology', 'Urologic'],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Winterthur Stadt (8400)' },
      { '@type': 'AdministrativeArea', name: 'Oberwinterthur' },
      { '@type': 'AdministrativeArea', name: 'Winterthur Seen' },
      { '@type': 'AdministrativeArea', name: 'Winterthur Hegi' },
      { '@type': 'AdministrativeArea', name: 'Winterthur Wülflingen' },
      { '@type': 'AdministrativeArea', name: 'Winterthur Töss' },
      { '@type': 'AdministrativeArea', name: 'Winterthur Veltheim' },
      { '@type': 'AdministrativeArea', name: 'Winterthur Mattenbach' },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Nimmt die Hausarztpraxis Winterthur neue Patientinnen und Patienten auf?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, wir nehmen jederzeit sehr gerne neue Patientinnen und Patienten aller Altersgruppen auf. Die Anmeldung ist einfach online über unser Buchungsportal oder telefonisch unter 052 212 35 36 möglich.',
        },
      },
      {
        '@type': 'Question',
        name: 'Mit welchen Schweizer Krankenkassenmodellen arbeitet die Praxis zusammen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Wir sind als offizielle Hausarztpraxis für alle Schweizer Krankenversicherungen anerkannt. Dies umfasst traditionelle Grundversicherungsmodelle mit freier Arztwahl sowie alle Hausarzt-, HMO- und Telmed-Netzwerke.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Sprachen spricht das Ärzteteam?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Unser medizinisches Team betreut Patientinnen und Patienten mehrsprachig auf Deutsch, Englisch, Französisch, Arabisch, Italienisch und Russisch.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Quartiere von Winterthur können die Praxis schnell erreichen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Durch die Lage direkt an der Eichgutstrasse 1 (3 Gehminuten vom Hauptbahnhof Winterthur) sind wir aus allen Quartieren wie Oberwinterthur, Seen, Hegi, Wülflingen, Töss, Mattenbach und Veltheim in wenigen Minuten per S-Bahn oder Bus erreichbar.',
        },
      },
    ],
  };

  return (
    <main role="main" className="servicePage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <style>{`
        .servicePage { font-family: var(--f-body); color: var(--text); background: var(--warm-white); min-height: 100vh; }
        .serviceHero { background: linear-gradient(135deg, var(--navy), var(--navy-dark)); padding: 64px 24px 80px; text-align: center; color: white; position: relative; overflow: hidden; }
        .serviceHero h1 { font-family: var(--f-head); font-size: clamp(30px, 4.5vw, 46px); font-weight: 700; margin-bottom: 16px; position: relative; z-index: 2; line-height: 1.25; }
        .serviceHero p { color: rgba(255,255,255,.88); font-size: 18px; max-width: 760px; margin: 0 auto; position: relative; z-index: 2; line-height: 1.6; }
        .serviceBack { display: inline-flex; align-items: center; gap: 6px; color: var(--teal-light); font-size: 14px; font-weight: 600; text-decoration: none; margin-bottom: 24px; position: relative; z-index: 2; transition: opacity .2s; }
        .serviceBack:hover { opacity: .8; }
        .serviceBody { max-width: 920px; margin: -40px auto 80px; padding: 48px; background: white; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.06); position: relative; z-index: 3; }

        .contentSection { margin-bottom: 48px; }
        .contentSection h2 { font-family: var(--f-head); font-size: 27px; color: var(--navy); margin-bottom: 18px; font-weight: 700; line-height: 1.3; }
        .contentSection h3 { font-family: var(--f-head); font-size: 20px; color: var(--navy); margin: 26px 0 12px; font-weight: 600; }
        .contentSection p { font-size: 16px; line-height: 1.85; color: var(--text-light); margin-bottom: 16px; }
        .contentSection ul { margin-bottom: 24px; padding-left: 22px; }
        .contentSection li { font-size: 15.5px; line-height: 1.8; color: var(--text-light); margin-bottom: 8px; list-style-type: disc; }

        .districtGrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px; margin: 24px 0 32px; }
        .districtCard { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; }
        .districtCard h4 { font-family: var(--f-head); font-size: 17px; color: var(--navy); margin-bottom: 8px; font-weight: 700; }
        .districtCard p { font-size: 13.5px; color: var(--text-light); line-height: 1.6; margin: 0; }

        .doctorBox { display: flex; flex-direction: column; gap: 20px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 26px; margin: 28px 0; }
        @media (min-width: 640px) { .doctorBox { flex-direction: row; align-items: center; } }
        .doctorBoxImg { width: 110px; height: 110px; border-radius: 50%; overflow: hidden; flex-shrink: 0; }
        .doctorBoxImg img { width: 100%; height: 100%; object-fit: cover; }
        .doctorBoxText h4 { font-family: var(--f-head); font-size: 19px; color: var(--navy); margin-bottom: 4px; font-weight: 700; }
        .doctorBoxText p { font-size: 14px; line-height: 1.6; color: var(--text-light); margin-bottom: 6px; }

        .faqBlock { background: #f8fafc; padding: 32px; border-radius: 12px; margin-top: 36px; }
        .faqItem { margin-bottom: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 20px; }
        .faqItem:last-child { margin-bottom: 0; border-bottom: none; padding-bottom: 0; }
        .faqQuestion { font-family: var(--f-head); font-size: 18px; color: var(--navy); font-weight: 700; margin-bottom: 8px; }
        .faqAnswer { font-size: 15px; line-height: 1.75; color: var(--text-light); }

        .ctaSection { text-align: center; margin-top: 48px; padding-top: 40px; border-top: 1px solid var(--slate-200); }
        .ctaBtns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-top: 20px; }
        .disclaimerText { font-size: 12.5px; color: #94a3b8; line-height: 1.6; margin-top: 40px; text-align: center; border-top: 1px dashed #e2e8f0; padding-top: 18px; }
      `}</style>

      <div className="serviceHero">
        <a href="/" className="serviceBack">← Zurück zur Startseite</a>
        <h1>Hausarzt Winterthur – Ihre Hausarztpraxis für alle Quartiere</h1>
        <p>
          Persönliche Betreuung, fundierte Allgemeinmedizin und modernste Diagnostik direkt an der Eichgutstrasse 1 – nur 3 Gehminuten vom Bahnhof Winterthur. Wir nehmen neue Patienten auf.
        </p>
      </div>

      <div className="serviceBody">
        <div className="contentSection">
          <h2>Ganzheitliche Grundversorgung für Ihre Gesundheit</h2>
          <p>
            Die Wahl des richtigen Hausarztes ist eine Frage des persönlichen Vertrauens. In der <strong>Hausarztpraxis Winterthur (Eichgutpraxis)</strong> verbinden wir langjährige klinische Erfahrung mit moderner apparativer Diagnostik und patientenzentrierter Medizin. Als zentrale Anlaufstelle begleiten wir Sie und Ihre Familie von der Vorsorge über akute Krankheitsphasen bis hin zur langfristigen Betreuung chronischer Erkrankungen.
          </p>
          <p>
            Ob Gesundheits-Check-up, Abklärung von Herz-Kreislauf-Beschwerden, Diabetes-Einstellung, Allergiebehandlung oder <Link href="/verkehrsmedizin" style={{ color: 'var(--teal-dark, #0284c7)', textDecoration: 'underline' }}>verkehrsmedizinische Untersuchung (Stufen 1–3)</Link>: Wir nehmen uns Zeit für Ihre Anliegen und koordinieren bei Bedarf den direkten Kontakt zu spezialisierten Fachärzten und Zentrumsspitälern im Grossraum Zürich.
          </p>
        </div>

        <div className="contentSection">
          <h2>Neue Patienten herzlich willkommen</h2>
          <p>
            Viele Einwohnerinnen und Einwohner in Winterthur suchen derzeit nach einem verlässlichen, festen Hausarzt. Bei uns müssen Sie nicht mit Aufnahmestopps rechnen: <strong>Wir nehmen laufend neue Patientinnen und Patienten auf</strong> – unabhängig davon, ob Sie traditionell mit freier Arztwahl versichert sind oder einem Hausarzt- bzw. Telmed-Modell angehören.
          </p>
          <p>
            Der Wechsel zu uns gestaltet sich denkbar unkompliziert: Nennen Sie Ihrer Krankenkasse einfach die <em>Hausarztpraxis Winterthur, Eichgutstrasse 1, 8400 Winterthur</em> als Ihre betreuende Praxis. Bestehende Krankengeschichten und Vorbefunde können wir direkt bei Ihrem bisherigen Arzt anfordern.
          </p>
        </div>

        <div className="contentSection">
          <h2>Optimale Erreichbarkeit aus sämtlichen Winterthurer Quartieren</h2>
          <p>
            Unsere Praxis liegt an der <strong>Eichgutstrasse 1</strong>, in unmittelbarer Nachbarschaft zum Hauptbahnhof Winterthur. Dank dieser herausragenden Verkehrsknotenlage sind wir für Patientinnen und Patienten aus allen Stadtteilen schnell und barrierefrei erreichbar:
          </p>

          <div className="districtGrid">
            <div className="districtCard">
              <h4>🚂 Oberwinterthur (8404 / 8405)</h4>
              <p>Nur 3 bis 5 Minuten Fahrzeit mit den S-Bahn-Linien S8, S12, S24 oder S29 direkt zum Hauptbahnhof Winterthur.</p>
            </div>
            <div className="districtCard">
              <h4>🏡 Winterthur Seen (8405)</h4>
              <p>Rasch erreichbar mit der S11 oder S26 sowie den Stadtbuslinien 2 und 3 direkt ins Stadtzentrum.</p>
            </div>
            <div className="districtCard">
              <h4>🏢 Hegi & Hegifeld</h4>
              <p>Direkte Verbindung über die S12 und S35 sowie die Buslinie 5 und 7 in nur rund 8 bis 10 Minuten.</p>
            </div>
            <div className="districtCard">
              <h4>🌳 Wülflingen (8408)</h4>
              <p>Bequeme und direkte Anbindung mit der Buslinie 2 in wenigen Haltestellen bis zur Haltestelle Hauptbahnhof.</p>
            </div>
            <div className="districtCard">
              <h4>🏭 Töss & Dättnau (8406)</h4>
              <p>Rasche Verbindung mit den Stadtbuslinien 1 und 5 direkt zum Bahnhofsplatz Winterthur.</p>
            </div>
            <div className="districtCard">
              <h4>🏛️ Altstadt, Mattenbach & Veltheim</h4>
              <p>Zu Fuss oder mit den Quartierbussen in nur wenigen Minuten bequem und ohne Parkplatzsorgen erreichbar.</p>
            </div>
          </div>
        </div>

        <div className="contentSection">
          <h2>Diagnostik & Leistungen direkt in unserer Praxis</h2>
          <ul>
            <li><strong>Praxiseigenes Sofortlabor:</strong> Blutbild, CRP, Blutzucker (HbA1c), Cholesterin, Nieren- und Leberwerte, Urinstatus und Schnelltests direkt vor Ort ausgewertet.</li>
            <li><strong>Kardiologische Diagnostik:</strong> Ruhe-EKG und Langzeit-EKG zur Früherkennung von Herzrhythmusstörungen und Hypertonie-Abklärung unter kardiologischer Fachbegleitung.</li>
            <li><strong>Lungenfunktion (Spirometrie):</strong> Präzise Diagnostik bei Verdacht auf Asthma bronchiale, chronische Bronchitis oder COPD.</li>
            <li><strong>Röntgenabklärung & Bildgebung:</strong> Hausärztliche Indikationsstellung und koordinierte Zuweisung an spezialisierte Partner-Radiologien.</li>
            <li><strong>Medizinische Check-ups & Vorsorge:</strong> Ganzheitliche Gesundheitsuntersuchungen, Impfberatung, Reisemedizin und Krebsfrüherkennung.</li>
            <li><strong>Fahreignungsabklärung:</strong> Untersuchungen der Stufen I bis III gemäss den Richtlinien des Strassenverkehrsamtes.</li>
            <li><strong>Spezialisierte Urologie:</strong> Fachärztliche Sprechstunde für Prostata, Blase, Vasektomie und Beschneidung durch Dr. med. Jamil Alsaaydeh.</li>
          </ul>
        </div>

        <div className="contentSection">
          <h2>Ihr Ärzteteam in Winterthur</h2>
          <p>
            In unserer Gemeinschaftspraxis arbeiten erfahrene Grundversorger und Fachärzte interdisziplinär Hand in Hand:
          </p>

          <div className="doctorBox">
            <div className="doctorBoxImg">
              <Image src="/images/team/Dr. Awad.webp" alt="Dipl. Arzt Awad Abuawad" width={110} height={110} loading="lazy" />
            </div>
            <div className="doctorBoxText">
              <h4>Dipl. Arzt Awad Abuawad</h4>
              <p><strong>Facharzt für Allgemeinmedizin</strong> – Über 20 Jahre Praxiserfahrung in der hausärztlichen Grundversorgung und Betreuung chronischer Erkrankungen. Sprachen: Deutsch, Arabisch.</p>
              <a href="/team/dipl-arzt-awad-abuawad" style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '13.5px' }}>Ausführliches Profil ansehen →</a>
            </div>
          </div>

          <div className="doctorBox">
            <div className="doctorBoxImg">
              <Image src="/images/team/Dr Mohamed Kassar.webp" alt="Dr. med. Mohammad Kassar" width={110} height={110} loading="lazy" />
            </div>
            <div className="doctorBoxText">
              <h4>Dr. med. Mohammad Kassar</h4>
              <p><strong>Facharzt für Innere Medizin und Kardiologie</strong> – Experte für Herz-Kreislauf-Erkrankungen, EKG-Diagnostik und internistische Vorsorge. Sprachen: Deutsch, Englisch, Arabisch.</p>
              <a href="/team/dr-med-mohammad-kassar" style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '13.5px' }}>Ausführliches Profil ansehen →</a>
            </div>
          </div>

          <div className="doctorBox">
            <div className="doctorBoxImg">
              <Image src="/images/team/Dr.-med.-Jamil-Alsaaydeh.webp" alt="Dr. med. Jamil Alsaaydeh" width={110} height={110} loading="lazy" />
            </div>
            <div className="doctorBoxText">
              <h4>Dr. med. Jamil Alsaaydeh</h4>
              <p><strong>Facharzt für Urologie & Allgemeinmedizin</strong> – Spezielle urologische Sprechstunde, Männergesundheit, ambulante Vasektomie und Beschneidung. Sprachen: Deutsch, Arabisch, Englisch, Russisch.</p>
              <a href="/team/dr-jamil-alsaaydeh" style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '13.5px' }}>Ausführliches Profil ansehen →</a>
            </div>
          </div>
        </div>

        <div className="faqBlock">
          <h2 style={{ fontFamily: 'var(--f-head)', fontSize: '24px', color: 'var(--navy)', marginBottom: '24px' }}>
            Häufige Fragen zu unserer Hausarztpraxis (FAQ)
          </h2>
          <div className="faqItem">
            <div className="faqQuestion">Wie vereinbare ich meinen ersten Termin als Neupatient?</div>
            <div className="faqAnswer">
              Sie können Ihren Ersttermin bequem über unsere Online-Terminbuchung auswählen oder unser Praxisteam telefonisch unter <strong>052 212 35 36</strong> kontaktieren. Bringen Sie zum ersten Termin bitte Ihre Versicherungskarte sowie gegebenenfalls aktuelle Medikamentenpläne mit.
            </div>
          </div>
          <div className="faqItem">
            <div className="faqQuestion">Bieten Sie auch kurzfristige Notfalltermine an?</div>
            <div className="faqAnswer">
              Ja, bei akuten Schmerzen, Schnittverletzungen oder plötzlichen Infekten vergeben wir während unserer Öffnungszeiten zeitnahe Termine am selben Tag nach kurzer telefonischer oder Online-Voranmeldung.
            </div>
          </div>
          <div className="faqItem">
            <div className="faqQuestion">Wo kann ich parkieren, wenn ich mit dem Auto anreise?</div>
            <div className="faqAnswer">
              In unmittelbarer Nähe der Eichgutstrasse 1 stehen Ihnen mehrere öffentliche Parkmöglichkeiten zur Verfügung, darunter das Parkhaus Bahnhof Winterthur und das Parkhaus Neuwiesen (jeweils ca. 3–4 Gehminuten entfernt).
            </div>
          </div>
        </div>

        <div className="ctaSection">
          <h3 style={{ fontFamily: 'var(--f-head)', fontSize: '24px', color: 'var(--navy)', marginBottom: '12px' }}>
            Suchen Sie einen neuen Hausarzt in Winterthur?
          </h3>
          <p style={{ color: 'var(--text-light)', fontSize: '15.5px', maxWidth: '600px', margin: '0 auto 20px' }}>
            Vereinbaren Sie Ihren Termin ganz einfach online oder rufen Sie uns direkt an. Wir freuen uns darauf, Sie kennenzulernen.
          </p>
          <div className="ctaBtns">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '14px 28px', fontSize: '15px' }}>
              <CalendarIcon /> Online Termin vereinbaren
            </a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary" style={{ padding: '14px 28px', fontSize: '15px' }}>
              <PhoneIcon /> Praxis anrufen: {SITE.phone}
            </a>
          </div>
        </div>

        <p className="disclaimerText">
          Dieser Inhalt dient der Patienteninformation über das medizinische Versorgungsangebot der Hausarztpraxis Winterthur und ersetzt keine ärztliche Erstkonsultation. Stand der Aktualisierung: Oktober 2026.
        </p>
      </div>
    </main>
  );
}
