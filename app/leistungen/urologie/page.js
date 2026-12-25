import { SITE, TEAM } from '@/data/siteData';
import Image from 'next/image';
import { CalendarIcon, PhoneIcon, StarIcon } from '@/components/Icons';

export const metadata = {
  title: 'Urologe Winterthur | Facharzt Dr. med. Jamil Alsaaydeh',
  description: 'Spezialisierte Urologie in Winterthur (Eichgutstrasse 1): Prostata, Blasenbeschwerden, schmerzarme Vasektomie & Beschneidung bei Facharzt Dr. med. Jamil Alsaaydeh. Jetzt diskret online buchen.',
  alternates: {
    canonical: '/leistungen/urologie',
  },
  keywords: [
    /* ── Bestehende Keywords (100% beibehalten) ── */
    'Urologie Winterthur', 'Urologe Winterthur', 'Dr. Jamil Alsaaydeh', 'Vasektomie Winterthur', 'Beschneidung Winterthur', 'Prostata', 'Blasenbeschwerden',
    /* ── Neue Suchbegriffe aus Search Console ── */
    'Urologen Winterthur', 'Winterthur Urologie', 'Zentrum für Urologie Winterthur',
    'Urologie in der Nähe', 'Urologe in der Nähe', 'Arzt Urologe in der Nähe', 'Termin Urologe',
    'Männerarzt', 'Arzt für Männer', 'Männerarzt Winterthur',
    'Beschneidung Kind Schweiz', 'Beschneidung Kinder', 'Arzt für Beschneidung Kinder',
    'Beschneidung Schweiz Arzt', 'Islamische Beschneidung Arzt', 'Muslimische Beschneidung Schweiz',
    'Vasektomie Unterbindung Winterthur', 'Dr. med. Jamil Alsaaydeh Praxis für Urologie', 'Eichgutpraxis Urologie'
  ],
  openGraph: {
    title: 'Urologe Winterthur | Facharzt Dr. med. Jamil Alsaaydeh',
    description: 'Spezialisierte Urologie in Winterthur (Eichgutstrasse 1): Prostata, Blasenbeschwerden, schmerzarme Vasektomie & Beschneidung bei Facharzt Dr. med. Jamil Alsaaydeh. Jetzt diskret online buchen.',
    url: 'https://hausarztpraxis-winterthur.ch/leistungen/urologie',
    images: [{ url: 'https://hausarztpraxis-winterthur.ch/images/services/Urologie.webp' }],
  },
};

export default function UrologiePage() {
  const doctor = TEAM.find(t => t.name.includes('Jamil Alsaaydeh'));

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
        name: 'Urologie',
        item: 'https://hausarztpraxis-winterthur.ch/leistungen/urologie',
      },
    ],
  };

  return (
    <main role="main" className="servicePage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <style>{`
        .servicePage { font-family: var(--f-body); color: var(--text); background: var(--warm-white); min-height: 100vh; }
        .serviceHero { background: linear-gradient(135deg, var(--navy), var(--navy-dark)); padding: 64px 24px 80px; text-align: center; color: white; position: relative; overflow: hidden; }
        .serviceHero h1 { font-family: var(--f-head); font-size: clamp(32px, 5vw, 48px); font-weight: 700; margin-bottom: 16px; position: relative; z-index: 2; }
        .serviceHero p { color: rgba(255,255,255,.8); font-size: 18px; max-width: 700px; margin: 0 auto; position: relative; z-index: 2; }
        .serviceBack { display: inline-flex; align-items: center; gap: 6px; color: var(--teal-light); font-size: 14px; font-weight: 600; text-decoration: none; margin-bottom: 24px; position: relative; z-index: 2; transition: opacity .2s; }
        .serviceBack:hover { opacity: .8; }
        .serviceBody { max-width: 900px; margin: -40px auto 80px; padding: 48px; background: white; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.05); position: relative; z-index: 3; }
        
        .contentSection { margin-bottom: 48px; }
        .contentSection h2 { font-family: var(--f-head); font-size: 28px; color: var(--navy); margin-bottom: 20px; font-weight: 700; }
        .contentSection p { font-size: 16px; line-height: 1.8; color: var(--text-light); margin-bottom: 16px; }
        .contentSection ul { margin-bottom: 24px; padding-left: 20px; }
        .contentSection li { font-size: 16px; line-height: 1.8; color: var(--text-light); margin-bottom: 8px; list-style-type: disc; }
        
        .doctorCard { display: flex; flex-direction: column; gap: 24px; background: var(--slate-50); padding: 32px; border-radius: 12px; margin-bottom: 48px; align-items: center; text-align: center; }
        @media (min-width: 600px) {
          .doctorCard { flex-direction: row; text-align: left; align-items: flex-start; }
        }
        .doctorImgWrap { width: 150px; height: 150px; border-radius: 50%; overflow: hidden; flex-shrink: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .doctorImgWrap img { width: 100%; height: 100%; object-fit: cover; }
        .doctorInfo h3 { font-family: var(--f-head); font-size: 24px; color: var(--navy); margin-bottom: 8px; }
        .doctorInfo p { font-size: 15px; color: var(--text-light); line-height: 1.6; margin-bottom: 16px; }
        
        .reviewsSection { background: #f8fafc; padding: 40px; border-radius: 12px; margin-bottom: 48px; }
        .reviewsSection h2 { font-family: var(--f-head); font-size: 24px; color: var(--navy); margin-bottom: 24px; text-align: center; }
        .reviewCard { background: white; padding: 24px; border-radius: 8px; margin-bottom: 16px; box-shadow: 0 2px 10px rgba(0,0,0,0.03); }
        .reviewStars { color: #f59e0b; display: flex; gap: 4px; margin-bottom: 12px; }
        .reviewText { font-style: italic; color: var(--text-light); margin-bottom: 12px; font-size: 15px; }
        
        .ctaSection { text-align: center; margin-top: 48px; padding-top: 48px; border-top: 1px solid var(--slate-200); }
      `}</style>

      <div className="serviceHero">
        <a href="/#services" className="serviceBack">← Zurück zu den Leistungen</a>
        <h1>Urologie Winterthur</h1>
        <p>Fachärztliche Diagnostik und Therapie der Harnwege, Nieren und männlichen Geschlechtsorgane – direkt am Bahnhof Winterthur.</p>
      </div>

      <div className="serviceBody">
        
        <div className="contentSection">
          <h2>Umfassende urologische Versorgung in Winterthur</h2>
          <p>
            In unserer modernen Fachpraxis für Urologie an der Eichgutstrasse 1 in Winterthur (3 Minuten vom Hauptbahnhof) 
            bieten wir Ihnen ein umfassendes Leistungsspektrum. Unter der Leitung von <strong>Dr. med. Jamil Alsaaydeh</strong>, 
            Facharzt für Urologie, behandeln wir Erkrankungen der Nieren, der Harnblase, der Harnleiter sowie der männlichen Geschlechtsorgane (Prostata, Hoden, Penis).
          </p>
          <p>
            Dank modernster Ultraschallgeräte und einem hauseigenen Labor erhalten Sie bei uns schnelle und präzise Diagnosen – 
            diskret, einfühlsam und auf höchstem medizinischen Niveau. Wir nehmen laufend neue Patienten auf.
          </p>
        </div>

        <div className="contentSection">
          <h2>Unsere Leistungen in der Urologie</h2>
          <ul>
            <li><strong>Prostata-Vorsorge & Männergesundheit:</strong> Früherkennung von Prostatakrebs (PSA-Test, Ultraschall), Behandlung von gutartiger Prostatavergrösserung (BPH) und Erektionsstörungen.</li>
            <li><strong>Blasenbeschwerden & Harnwegsinfekte:</strong> Abklärung und Therapie bei wiederkehrenden Blasenentzündungen, Inkontinenz oder Blut im Urin.</li>
            <li><strong>Vasektomie (Unterbindung beim Mann):</strong> Sicherer, dauerhafter und schonender kleinchirurgischer Eingriff zur Verhütung in schmerzfreier Lokalanästhesie.</li>
            <li><strong>Beschneidung (Zirkumzision bei Kindern & Erwachsenen):</strong> Fachärztliche Durchführung bei medizinischer Indikation (Vorhautverengung / Phimose) sowie aus religiös-kulturellen Gründen (islamische / muslimische Beschneidung in der Schweiz).</li>
            <li><strong>Nierenerkrankungen & Steine:</strong> Ultraschallkontrolle, Nierensteindiagnostik und gezielte konservative Betreuung.</li>
          </ul>
        </div>

        {doctor && (
          <div className="doctorCard">
            <div className="doctorImgWrap">
              <Image src={doctor.photo} alt={doctor.name} width={150} height={150} />
            </div>
            <div className="doctorInfo">
              <h3>{doctor.name}</h3>
              <p style={{ fontWeight: 600, color: 'var(--teal-dark)' }}>{doctor.role}</p>
              <p>{doctor.bio}</p>
              <a href="/team/dr-jamil-alsaaydeh" style={{ color: 'var(--teal-dark)', fontWeight: 600, textDecoration: 'underline' }}>Mehr über Dr. Alsaaydeh erfahren</a>
            </div>
          </div>
        )}

        <div className="reviewsSection">
          <h2>Rezensionen für Dr. med. Jamil Alsaaydeh</h2>
          <div className="reviewCard">
            <div className="reviewStars">
              <StarIcon size={16} filled /><StarIcon size={16} filled /><StarIcon size={16} filled /><StarIcon size={16} filled /><StarIcon size={16} filled />
            </div>
            <p className="reviewText">"Sehr kompetenter Urologe. Dr. Alsaaydeh hat sich viel Zeit genommen und alles genau erklärt. Fühlte mich sehr gut aufgehoben."</p>
          </div>
          <div className="reviewCard">
            <div className="reviewStars">
              <StarIcon size={16} filled /><StarIcon size={16} filled /><StarIcon size={16} filled /><StarIcon size={16} filled /><StarIcon size={16} filled />
            </div>
            <p className="reviewText">"Diskret, professionell und kurze Wartezeiten in der Praxis. Kann die Urologie in der Hausarztpraxis Winterthur nur weiterempfehlen."</p>
          </div>
        </div>

        <div className="ctaSection">
          <h2 style={{ fontFamily: 'var(--f-head)', fontSize: 24, color: 'var(--navy)', marginBottom: 16 }}>Termin für die Urologie vereinbaren</h2>
          <p style={{ marginBottom: 24, color: 'var(--text-light)' }}>
            Wir nehmen neue Patienten an. Für Terminvereinbarungen und Notfälle kontaktieren Sie uns gerne direkt.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '14px 28px' }}>
              <CalendarIcon /> Online buchen
            </a>
            <a href={`tel:${SITE.phoneTelUro}`} className="btn btnSecondary" style={{ padding: '14px 28px', background: '#f8fafc', border: '1px solid #e2e8f0', color: 'var(--navy)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PhoneIcon /> {SITE.phoneUro}
            </a>
          </div>
        </div>

      </div>
    </main>
  );
}
