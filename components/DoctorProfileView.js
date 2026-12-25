import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon, MapPinIcon, ClockIcon } from '@/components/Icons';

export default function DoctorProfileView({ doctor }) {
  if (!doctor) return null;

  const CANONICAL_URL = `https://hausarztpraxis-winterthur.ch/team/${doctor.slug}`;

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
        name: 'Team',
        item: 'https://hausarztpraxis-winterthur.ch/#team',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: doctor.name,
        item: CANONICAL_URL,
      },
    ],
  };

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    honorificPrefix: doctor.honorific,
    jobTitle: doctor.role,
    description: doctor.lead,
    image: `https://hausarztpraxis-winterthur.ch${doctor.photo}`,
    url: CANONICAL_URL,
    telephone: doctor.slug === 'dr-jamil-alsaaydeh' ? `+41${SITE.phoneTelUro}` : `+41${SITE.phoneTel}`,
    worksFor: {
      '@type': 'MedicalClinic',
      name: 'Hausarztpraxis Winterthur',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.addressStreet,
        addressLocality: 'Winterthur',
        postalCode: '8400',
        addressCountry: 'CH',
      },
      telephone: '+41 52 212 35 36',
    },
    knowsLanguage: doctor.languages.split(',').map((l) => l.trim()),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: doctor.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <main role="main" className="doctorDetailPage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <style>{`
        .doctorDetailPage {
          font-family: var(--f-body, system-ui, sans-serif);
          color: var(--text, #1e293b);
          background: #f8fafc;
          min-height: 100vh;
          padding-bottom: 80px;
        }

        .docHero {
          background: linear-gradient(135deg, #0d3859 0%, #082136 100%);
          color: #ffffff;
          padding: 64px 24px 90px;
          position: relative;
        }

        .docHeroInner {
          max-width: 1120px;
          margin: 0 auto;
        }

        .docBreadcrumbs {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #94a3b8;
          margin-bottom: 24px;
        }

        .docBreadcrumbs a {
          color: #38bdf8;
          text-decoration: none;
          transition: color 0.2s;
        }

        .docBreadcrumbs a:hover {
          color: #ffffff;
          text-decoration: underline;
        }

        .docHeroFlex {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 28px;
        }

        @media (min-width: 768px) {
          .docHeroFlex {
            flex-direction: row;
            text-align: left;
            align-items: center;
          }
        }

        .docPhotoFrame {
          width: 170px;
          height: 170px;
          border-radius: 50%;
          border: 4px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          flex-shrink: 0;
          background: #0f172a;
        }

        .docPhotoFrame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .docHeroMeta h1 {
          font-family: var(--f-head, system-ui, sans-serif);
          font-size: clamp(28px, 4.5vw, 40px);
          font-weight: 700;
          line-height: 1.2;
          margin: 0 0 10px 0;
          color: #ffffff;
        }

        .docHeroRole {
          color: #38bdf8;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .docHeroBadges {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        @media (min-width: 768px) {
          .docHeroBadges {
            justify-content: flex-start;
          }
        }

        .docBadge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          font-size: 13px;
          color: #e2e8f0;
        }

        /* ── Container Layout ── */
        .docContainer {
          max-width: 1120px;
          margin: -40px auto 0;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
          position: relative;
          z-index: 2;
        }

        @media (min-width: 1024px) {
          .docContainer {
            grid-template-columns: 2fr 1fr;
          }
        }

        /* ── Main Content Column ── */
        .docMainCol {
          background: #ffffff;
          border-radius: 16px;
          padding: 36px 32px;
          box-shadow: 0 10px 35px rgba(15, 23, 42, 0.06);
          border: 1px solid #e2e8f0;
        }

        @media (min-width: 640px) {
          .docMainCol {
            padding: 48px 44px;
          }
        }

        .docLead {
          font-size: 18px;
          line-height: 1.75;
          color: #0f172a;
          font-weight: 500;
          border-left: 4px solid #0284c7;
          padding-left: 18px;
          margin-bottom: 36px;
          background: #f0f9ff;
          padding-top: 14px;
          padding-bottom: 14px;
          border-radius: 0 8px 8px 0;
        }

        .docSection {
          margin-bottom: 40px;
        }

        .docSection h2 {
          font-family: var(--f-head, system-ui, sans-serif);
          font-size: 24px;
          font-weight: 700;
          color: #0d3859;
          margin: 0 0 16px 0;
          line-height: 1.3;
        }

        .docSection p {
          font-size: 16px;
          line-height: 1.8;
          color: #334155;
          margin: 0 0 16px 0;
        }

        .docBullets {
          list-style: none;
          padding: 0;
          margin: 16px 0 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .docBullets li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 15.5px;
          line-height: 1.65;
          color: #334155;
        }

        .docBulletCheck {
          color: #0284c7;
          font-weight: bold;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .praxisMediaBox {
          margin: 32px 0;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .praxisMediaBox img {
          width: 100%;
          height: auto;
          display: block;
        }

        .praxisMediaCaption {
          padding: 12px 16px;
          font-size: 13.5px;
          color: #64748b;
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
        }

        /* ── FAQ Accordion ── */
        .faqGroup {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 20px;
        }

        .faqCard {
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #f8fafc;
          padding: 18px 20px;
          transition: border-color 0.2s, background-color 0.2s;
        }

        .faqCard:hover {
          border-color: #38bdf8;
          background: #ffffff;
        }

        .faqQuestion {
          font-size: 16.5px;
          font-weight: 700;
          color: #0d3859;
          margin: 0 0 8px 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .faqAnswer {
          font-size: 15px;
          line-height: 1.7;
          color: #475569;
          margin: 0;
        }

        /* ── Sidebar Column ── */
        .docSidebar {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .sideCard {
          background: #ffffff;
          border-radius: 14px;
          padding: 28px 24px;
          box-shadow: 0 8px 30px rgba(15, 23, 42, 0.05);
          border: 1px solid #e2e8f0;
        }

        .sideCard h3 {
          font-family: var(--f-head, system-ui, sans-serif);
          font-size: 20px;
          font-weight: 700;
          color: #0d3859;
          margin: 0 0 16px 0;
        }

        .sideBtnPrimary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 14px 20px;
          background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
          color: #ffffff;
          font-weight: 600;
          font-size: 15px;
          border-radius: 8px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(2, 132, 199, 0.3);
          transition: transform 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          margin-bottom: 12px;
        }

        .sideBtnPrimary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(2, 132, 199, 0.4);
        }

        .sideBtnSecondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 13px 20px;
          background: #f1f5f9;
          color: #0f172a;
          font-weight: 600;
          font-size: 14.5px;
          border-radius: 8px;
          text-decoration: none;
          border: 1px solid #cbd5e1;
          transition: background-color 0.2s;
          box-sizing: border-box;
        }

        .sideBtnSecondary:hover {
          background: #e2e8f0;
        }

        .sideInfoList {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 18px;
          font-size: 14px;
          color: #475569;
        }

        .sideInfoItem {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          line-height: 1.5;
        }

        .sideLinksList {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .sideLinksList a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          background: #f8fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          color: #0d3859;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: border-color 0.2s, background-color 0.2s;
        }

        .sideLinksList a:hover {
          border-color: #38bdf8;
          background: #f0f9ff;
          color: #0284c7;
        }
      `}</style>

      {/* ══════════ HERO SECTION ══════════ */}
      <section className="docHero">
        <div className="docHeroInner">
          <nav className="docBreadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Startseite</Link>
            <span>/</span>
            <Link href="/#team">Team</Link>
            <span>/</span>
            <span style={{ color: '#ffffff' }}>{doctor.name}</span>
          </nav>

          <div className="docHeroFlex">
            <div className="docPhotoFrame">
              <Image
                src={doctor.photo}
                alt={`${doctor.name} – ${doctor.role} in Winterthur`}
                width={170}
                height={170}
                priority
              />
            </div>

            <div className="docHeroMeta">
              <h1>{doctor.name}</h1>
              <div className="docHeroRole">{doctor.role}</div>
              <div className="docHeroBadges">
                <span className="docBadge">📍 Eichgutstrasse 1, 8400 Winterthur</span>
                <span className="docBadge">🌐 {doctor.languages}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CONTENT & SIDEBAR ══════════ */}
      <div className="docContainer">
        <div className="docMainCol">
          <p className="docLead">{doctor.lead}</p>

          {doctor.sections.map((section, idx) => (
            <section key={idx} className="docSection">
              <h2>{section.title}</h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {section.bulletPoints && (
                <ul className="docBullets">
                  {section.bulletPoints.map((b, bIdx) => (
                    <li key={bIdx}>
                      <span className="docBulletCheck">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Intersperse reception image after section 1 */}
              {idx === 0 && (
                <div className="praxisMediaBox">
                  <Image
                    src="/images/praxis/Empfang.webp"
                    alt="Empfang der Hausarztpraxis Winterthur an der Eichgutstrasse 1"
                    width={800}
                    height={480}
                    loading="lazy"
                  />
                  <div className="praxisMediaCaption">
                    Moderne Praxisräumlichkeiten und persönliche Betreuung an der Eichgutstrasse 1, 8400 Winterthur.
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* ══════════ FAQ SECTION ══════════ */}
          <section className="docSection" style={{ marginTop: '48px' }}>
            <h2>Häufige Fragen zur Sprechstunde bei {doctor.name}</h2>
            <div className="faqGroup">
              {doctor.faqs.map((f, fIdx) => (
                <div key={fIdx} className="faqCard">
                  <h3 className="faqQuestion">
                    <span>❓</span> {f.q}
                  </h3>
                  <p className="faqAnswer">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ══════════ SIDEBAR ══════════ */}
        <aside className="docSidebar">
          <div className="sideCard">
            <h3>Termin vereinbaren</h3>
            <p style={{ fontSize: '14.5px', color: '#64748b', marginBottom: '18px', lineHeight: 1.6 }}>
              Buchen Sie Ihren Termin bei {doctor.name} bequem online oder rufen Sie unser Praxisteam direkt an.
            </p>

            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sideBtnPrimary"
            >
              <CalendarIcon size={18} /> Online Termin buchen
            </a>

            <a
              href={`tel:${doctor.slug === 'dr-jamil-alsaaydeh' ? SITE.phoneTelUro : SITE.phoneTel}`}
              className="sideBtnSecondary"
            >
              <PhoneIcon size={18} /> Anrufen:{' '}
              {doctor.slug === 'dr-jamil-alsaaydeh' ? SITE.phoneUro : SITE.phone}
            </a>

            <div className="sideInfoList">
              <div className="sideInfoItem">
                <MapPinIcon size={18} />
                <span>
                  <strong>Adresse:</strong> {SITE.addressStreet}, {SITE.addressCity}
                </span>
              </div>
              <div className="sideInfoItem">
                <ClockIcon size={18} />
                <span>
                  <strong>Öffnungszeiten:</strong> {SITE.hours}
                </span>
              </div>
            </div>
          </div>

          <div className="sideCard">
            <h3>Verwandte Fachbereiche</h3>
            <ul className="sideLinksList">
              <li>
                <Link href="/leistungen/urologie">
                  <span>Urologie & Männerarzt</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link href="/leistungen/beschneidung-vasektomie">
                  <span>Beschneidung & Vasektomie</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link href="/leistungen/akutsprechstunde">
                  <span>Akutsprechstunde</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link href="/hausarzt-winterthur">
                  <span>Hausarzt Winterthur Infos</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
