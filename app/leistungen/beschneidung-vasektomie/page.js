import { SITE, TEAM } from '@/data/siteData';
import Image from 'next/image';
import { CalendarIcon, PhoneIcon, MapPinIcon, ClockIcon } from '@/components/Icons';

export const metadata = {
  title: 'Beschneidung & Vasektomie Winterthur | Dr. Alsaaydeh',
  description: 'Ambulante Zirkumzision (Kinder & Erwachsene) und schmerzarme Vasektomie in Winterthur bei Urologe Dr. med. Jamil Alsaaydeh. Jetzt diskret anfragen.',
  alternates: {
    canonical: '/leistungen/beschneidung-vasektomie',
  },
  keywords: [
    'Beschneidung Winterthur',
    'Vasektomie Winterthur',
    'Beschneidung Kind Schweiz',
    'Islamische Beschneidung Arzt',
    'Muslimische Beschneidung Schweiz',
    'Kinderbeschneidung Winterthur',
    'Zirkumzision Winterthur',
    'Vasektomie Unterbindung Winterthur',
    'Männerarzt Winterthur',
    'Dr. Jamil Alsaaydeh Urologie'
  ],
  openGraph: {
    title: 'Beschneidung & Vasektomie Winterthur | Dr. Alsaaydeh',
    description: 'Ambulante Zirkumzision (Kinder & Erwachsene) und schmerzarme Vasektomie in Winterthur bei Urologe Dr. med. Jamil Alsaaydeh. Jetzt diskret anfragen.',
    url: 'https://hausarztpraxis-winterthur.ch/leistungen/beschneidung-vasektomie',
    images: [{ url: 'https://hausarztpraxis-winterthur.ch/images/services/Urologie.webp' }],
  },
};

export default function BeschneidungVasektomiePage() {
  const doctor = TEAM.find((t) => t.name.includes('Jamil Alsaaydeh'));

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
        name: 'Leistungen',
        item: 'https://hausarztpraxis-winterthur.ch/#services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Beschneidung & Vasektomie',
        item: 'https://hausarztpraxis-winterthur.ch/leistungen/beschneidung-vasektomie',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Wie läuft eine Vasektomie (Unterbindung beim Mann) in der Praxis ab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Die Vasektomie ist ein kurzer, schmerzarmer ambulanter Eingriff in präziser Lokalanästhesie, der rund 20 bis 30 Minuten dauert. Durch zwei winzige Zugänge am Hodensack werden die beiden Samenleiter freigelegt, durchtrennt und sicher verödet. Nach einer kurzen Ruhephase können Sie die Praxis selbstständig verlassen.',
        },
      },
      {
        '@type': 'Question',
        name: 'Führen Sie auch die Beschneidung (Zirkumzision) bei Kindern und Neugeborenen durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, Facharzt Dr. med. Jamil Alsaaydeh führt die Beschneidung bei Neugeborenen, Kindern und Erwachsenen sowohl aus medizinischer Indikation (z. B. Phimose/Vorhautverengung) als auch aus religiös-kulturellen Traditionen (z. B. islamische Beschneidung) unter strengsten klinischen Standards und kindgerechter Schmerzausschaltung durch.',
        },
      },
      {
        '@type': 'Question',
        name: 'Übernimmt die Schweizer Krankenkasse die Kosten für Beschneidung oder Vasektomie?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bei einer medizinisch indizierten Beschneidung (wie einer nachgewiesenen Vorhautverengung oder chronischen Entzündung) werden die Kosten von der Grundversicherung (KVG) übernommen. Bei rein rituellen/religiösen Beschneidungen sowie bei der Vasektomie als Wunsch-Verhütungsmethode handelt es sich in der Schweiz um Selbstzahlerleistungen, über deren Kosten wir Sie vorab transparent aufklären.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wann ist nach einer Vasektomie der Schutz vor einer Schwangerschaft sichergestellt?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Erst nach dem Nachweis von Null beweglichen Samenzellen (Azoospermie) in zwei aufeinanderfolgenden Kontroll-Spermiogrammen (in der Regel nach ca. 8 und 12 Wochen) gilt die Sterilisation als vollständig gesichert. Bis zu diesem ärztlichen Befund muss weiterhin verhütet werden.',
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

        .procedureCard { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 28px; margin: 28px 0; }
        .procedureCard h3 { font-family: var(--f-head); font-size: 22px; color: var(--navy); margin-bottom: 12px; font-weight: 700; }

        .doctorCard { display: flex; flex-direction: column; gap: 24px; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 28px; border-radius: 12px; margin: 36px 0; }
        @media (min-width: 600px) { .doctorCard { flex-direction: row; align-items: flex-start; } }
        .doctorImgWrap { width: 130px; height: 130px; border-radius: 50%; overflow: hidden; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        .doctorImgWrap img { width: 100%; height: 100%; object-fit: cover; }
        .doctorInfo h4 { font-family: var(--f-head); font-size: 21px; color: var(--navy); margin-bottom: 6px; font-weight: 700; }
        .doctorInfo p { font-size: 14.5px; color: var(--text-light); line-height: 1.65; margin-bottom: 12px; }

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
        <a href="/leistungen/urologie" className="serviceBack">← Zurück zur Urologie</a>
        <h1>Beschneidung & Vasektomie in Winterthur</h1>
        <p>
          Fachärztlich durchgeführte ambulante Eingriffe durch Urologe Dr. med. Jamil Alsaaydeh an der Eichgutstrasse 1 – schmerzarm in Lokalanästhesie, diskret und professionell.
        </p>
      </div>

      <div className="serviceBody">
        <div className="contentSection">
          <h2>Fachärztliche Kompetenz für ambulante Eingriffe</h2>
          <p>
            Kleinchirurgische Eingriffe im urologischen Bereich erfordern ein Höchstmass an Präzision, Erfahrung und sensibler Begleitung. In unserer modern ausgestatteten Praxis an der <strong>Eichgutstrasse 1 in Winterthur</strong> führt Facharzt Dr. med. Jamil Alsaaydeh ambulante Zirkumzisionen (Beschneidungen) und Vasektomien nach den höchsten Qualitätsstandards der Schweizer Urologie durch.
          </p>
          <p>
            Beide Eingriffe erfolgen ambulant in sicherer, schonender Lokalanästhesie. Ein Spitalaufenthalt ist nicht notwendig; Sie können nach einer kurzen Überwachungszeit im Ruheraum noch am selben Tag nach Hause zurückkehren.
          </p>
        </div>

        {/* Doctor Card */}
        <div className="doctorCard">
          <div className="doctorImgWrap">
            <Image src="/images/team/Dr.-med.-Jamil-Alsaaydeh.webp" alt="Dr. med. Jamil Alsaaydeh" width={130} height={130} loading="lazy" />
          </div>
          <div className="doctorInfo">
            <h4>Ihr Operateur: Dr. med. Jamil Alsaaydeh</h4>
            <p>
              Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie mit langjähriger klinischer Operationserfahrung. Er verfügt über besondere Expertise in der schonenden ambulanten Chirurgie des männlichen Genitalbereichs sowie in der einfühlsamen Behandlung von Kindern.
            </p>
            <p style={{ margin: 0, fontWeight: 600, color: 'var(--teal-dark)' }}>
              Direkte Urologie-Telefonnummer: 052 551 00 49
            </p>
          </div>
        </div>

        {/* Section 1: Vasektomie */}
        <div className="procedureCard">
          <h3>1. Vasektomie – Die sichere Verhütungsmethode für den Mann</h3>
          <p style={{ fontSize: '15px', color: 'var(--text-light)', lineHeight: 1.8 }}>
            Die Vasektomie (Durchtrennung der Samenleiter bzw. Sterilisation des Mannes) gilt weltweit als die sicherste und unkomplizierteste Methode der dauerhaften Familienplanung. Bei diesem minimalinvasiven Eingriff werden beide Samenleiter unter Lokalanästhesie durchtrennt und die Enden sicher verschlossen.
          </p>
          <h4 style={{ fontFamily: 'var(--f-head)', fontSize: '17px', color: 'var(--navy)', margin: '16px 0 8px' }}>Wesentliche Fakten zur Vasektomie:</h4>
          <ul>
            <li><strong>Dauer:</strong> Rund 20 bis 30 Minuten in der Praxis, ambulant ohne Vollnarkose.</li>
            <li><strong>Keine hormonelle Veränderung:</strong> Hormonproduktion (Testosteron), Libido, Erektionsfähigkeit und das Gefühl beim Samenerguss bleiben vollständig unverändert erhalten.</li>
            <li><strong>Schonende Heilung:</strong> Nur minimale Wundflächen, die rasch und in der Regel narbenfrei abheilen. Eine Arbeitsunfähigkeit besteht meist nur für 2 bis 3 Tage.</li>
            <li><strong>Sicherheit durch Kontrollen:</strong> Nach 8 und 12 Wochen untersuchen wir Ihr Ejakulat mittels Spermiogramm im Praxislabor. Erst wenn keine Samenzellen mehr nachweisbar sind, ist der Schutz zu 100% aktiv.</li>
          </ul>
        </div>

        {/* Section 2: Beschneidung */}
        <div className="procedureCard">
          <h3>2. Beschneidung (Zirkumzision) für Kinder & Erwachsene</h3>
          <p style={{ fontSize: '15px', color: 'var(--text-light)', lineHeight: 1.8 }}>
            Die fachgerechte Beschneidung der Vorhaut führen wir sowohl aus <strong>medizinischer Notwendigkeit</strong> als auch aus <strong>religiös-kulturellen Gründen</strong> (z. B. muslimische Beschneidung) sowie auf persönlichen Wunsch durch.
          </p>
          <h4 style={{ fontFamily: 'var(--f-head)', fontSize: '17px', color: 'var(--navy)', margin: '16px 0 8px' }}>Einsatzbereiche und Vorgehen:</h4>
          <ul>
            <li><strong>Phimose (Vorhautverengung):</strong> Medizinische Beschneidung bei wiederkehrenden Entzündungen (Balanitis), Schmerzen beim Wasserlösen oder unzureichendem Rückzug der Vorhaut. Diese Indikation wird über die Schweizer Krankenkasse (Grundversicherung) abgerechnet.</li>
            <li><strong>Rituelle & Kulturelle Beschneidung (Kinder & Neugeborene):</strong> Durchführung unter strengsten sterilen OP-Bedingungen. Für Kinder setzen wir auf eine kindgerechte, sanfte Schmerzausschaltung (schmerzstillende Cremes vorab kombiniert mit lokaler Betäubung), sodass der Eingriff stress- und schmerzfrei verläuft.</li>
            <li><strong>Zirkumzision bei Erwachsenen:</strong> Ästhetische, hygienische oder medizinische Korrekturen bei Erwachsenen unter diskreter Beratung und sorgfältiger Schnittführung.</li>
            <li><strong>Ausführliche Elternanleitung:</strong> Nach dem Eingriff erhalten Eltern eine genaue Anleitung zur Wundpflege (Wundsalben, sterile Kompressen, schmerzlindernde Tropfen) sowie eine direkte Notfall-Erreichbarkeit.</li>
          </ul>
        </div>

        <div className="contentSection">
          <h2>Beratungsgespräch & Terminvereinbarung</h2>
          <p>
            Vor jedem Eingriff findet ein vertrauliches, persönliches Aufklärungsgespräch statt. Wir besprechen mit Ihnen oder Ihrer Familie den exakten Ablauf, klären über mögliche seltene Risiken auf und beantworten alle Fragen in Ruhe.
          </p>
          <p>
            Unsere Praxis liegt an der <strong>Eichgutstrasse 1, 8400 Winterthur</strong> (nur 3 Gehminuten vom Bahnhof entfernt) und ist diskret und unkompliziert erreichbar.
          </p>
        </div>

        <div className="faqBlock">
          <h2 style={{ fontFamily: 'var(--f-head)', fontSize: '24px', color: 'var(--navy)', marginBottom: '24px' }}>
            Häufige Fragen zu Beschneidung & Vasektomie (FAQ)
          </h2>
          <div className="faqItem">
            <div className="faqQuestion">Ist der Eingriff schmerzhaft?</div>
            <div className="faqAnswer">
              Dank moderner Lokalanästhetika ist der Eingriff selbst schmerzfrei. Nach dem Nachlassen der Betäubung kann es zu einem leichten Ziehen oder Wundschmerz kommen, der sich mit gängigen Schmerzmitteln (wie Paracetamol oder Ibuprofen) für 1–2 Tage zuverlässig kontrollieren lässt.
            </div>
          </div>
          <div className="faqItem">
            <div className="faqQuestion">Ab welchem Alter können Kinder beschnitten werden?</div>
            <div className="faqAnswer">
              Ambulante Zirkumzisionen führen wir bei Neugeborenen und Säuglingen ebenso wie bei Kindern im Primarschulalter und Jugendlichen durch. Der ideale Zeitpunkt und die Betäubungsmethode werden individuell im Vorab-Gespräch festgelegt.
            </div>
          </div>
          <div className="faqItem">
            <div className="faqQuestion">Wie kann ich einen Termin für das Vorgespräch vereinbaren?</div>
            <div className="faqAnswer">
              Sie können das Aufklärungsgespräch direkt online über unsere Terminvereinbarung buchen oder unsere urologische Sprechstunde unter <strong>052 551 00 49</strong> anrufen.
            </div>
          </div>
        </div>

        <div className="ctaSection">
          <h3 style={{ fontFamily: 'var(--f-head)', fontSize: '24px', color: 'var(--navy)', marginBottom: '12px' }}>
            Persönliche & diskrete Beratung vereinbaren
          </h3>
          <p style={{ color: 'var(--text-light)', fontSize: '15.5px', maxWidth: '600px', margin: '0 auto 20px' }}>
            Facharzt Dr. med. Jamil Alsaaydeh berät Sie kompetent an der Eichgutstrasse 1 in Winterthur.
          </p>
          <div className="ctaBtns">
            <a href={`tel:${SITE.phoneTelUro}`} className="btn btnPrimary" style={{ padding: '14px 28px', fontSize: '15px' }}>
              <PhoneIcon /> Urologie anrufen: {SITE.phoneUro}
            </a>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnSecondary" style={{ padding: '14px 28px', fontSize: '15px' }}>
              <CalendarIcon /> Termin online buchen
            </a>
          </div>
        </div>

        <p className="disclaimerText">
          Dieser Informationstext dient der allgemeinen Aufklärung über urologische Eingriffe und ersetzt kein individuelles Aufklärungsgespräch mit dem Operateur. Stand: Oktober 2026.
        </p>
      </div>
    </main>
  );
}
