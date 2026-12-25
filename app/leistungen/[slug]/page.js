import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES, SITE } from '@/data/siteData';
import { SERVICES_DETAILED } from '@/data/servicesDetailedData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* ── Static Params (pre-render all service pages at build time) ── */
export async function generateStaticParams() {
  return Object.keys(SERVICES_DETAILED).map((slug) => ({ slug }));
}

/* ── Dynamic Metadata per Service ── */
export async function generateMetadata({ params }) {
  const { slug } = params;
  const detailed = SERVICES_DETAILED[slug];
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service && !detailed) return {};

  const title = detailed?.metaTitle || `${detailed?.title || service?.title} | Hausarztpraxis Winterthur`;
  const description = detailed?.metaDesc || service?.short;
  const ogImg = detailed?.images?.[0]?.src || service?.img || '/images/logo.webp';

  return {
    title,
    description,
    alternates: {
      canonical: `https://hausarztpraxis-winterthur.ch/leistungen/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://hausarztpraxis-winterthur.ch/leistungen/${slug}`,
      images: [
        {
          url: ogImg,
          width: 800,
          height: 600,
          alt: detailed?.h1 || service?.title,
        },
      ],
      type: 'article',
      locale: 'de_CH',
    },
  };
}

export default function ServiceDetailPage({ params }) {
  const { slug } = params;
  const detailed = SERVICES_DETAILED[slug];
  const service = SERVICES.find((s) => s.slug === slug);

  if (!detailed && !service) {
    notFound();
  }

  const title = detailed?.title || service?.title;
  const h1 = detailed?.h1 || `${title} in Winterthur`;
  const intro = detailed?.intro || service?.full;
  const primaryImg = detailed?.images?.[0]?.src || service?.img || '/images/services/Herzuntersuchung.webp';
  const primaryImgAlt = detailed?.images?.[0]?.alt || `${title} - Hausarztpraxis Winterthur`;

  /* JSON-LD MedicalProcedure Schema */
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': `https://hausarztpraxis-winterthur.ch/leistungen/${slug}#procedure`,
    name: title,
    description: intro,
    url: `https://hausarztpraxis-winterthur.ch/leistungen/${slug}`,
    image: `https://hausarztpraxis-winterthur.ch${primaryImg}`,
    procedureType: 'http://schema.org/NoninvasiveProcedure',
    howPerformed: detailed?.procedureParagraphs?.join(' ') || service?.full,
    provider: {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': 'https://hausarztpraxis-winterthur.ch/#clinic',
      name: 'Hausarztpraxis Winterthur',
      url: 'https://hausarztpraxis-winterthur.ch',
      telephone: '+41522123536',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Eichgutstrasse 1',
        addressLocality: 'Winterthur',
        postalCode: '8400',
        addressCountry: 'CH',
      },
    },
  };

  /* BreadcrumbList Schema */
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `https://hausarztpraxis-winterthur.ch/leistungen/${slug}#breadcrumb`,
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
        name: title,
        item: `https://hausarztpraxis-winterthur.ch/leistungen/${slug}`,
      },
    ],
  };

  /* FAQPage Schema */
  const faqSchema = detailed?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: detailed.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      }
    : null;

  /* Related services */
  const relatedSlugs = detailed?.relatedSlugs || [];
  const relatedServices = SERVICES.filter(
    (s) => s.slug !== slug && (relatedSlugs.includes(s.slug) || relatedSlugs.length === 0)
  ).slice(0, 4);

  return (
    <main className="serviceDetailMain">
      {/* ── JSON-LD Structured Data ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
        <style dangerouslySetInnerHTML={{ __html: `
          .serviceDetailMain {
            font-family: var(--f-body, system-ui, sans-serif);
            color: var(--text, #1e293b);
            background: #FAFCFE;
            min-height: 100vh;
            padding-bottom: 80px;
          }
          .serviceDetailContainer {
            max-width: 920px;
            margin: 0 auto;
            padding: 40px 24px 0;
          }
          .serviceBreadcrumbs {
            font-size: 13.5px;
            color: var(--grey, #64748b);
            margin-bottom: 24px;
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
          }
          .serviceBreadcrumbs a {
            color: var(--teal-light, #1a7caf);
            text-decoration: none;
            transition: color 0.2s;
          }
          .serviceBreadcrumbs a:hover {
            text-decoration: underline;
          }
          .serviceHeaderBox {
            margin-bottom: 32px;
          }
          .serviceHeaderBadge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 14px;
            background: #EBF5FC;
            border: 1px solid rgba(26, 124, 175, 0.2);
            border-radius: 999px;
            font-size: 12.5px;
            font-weight: 700;
            color: var(--teal-dark, #15366C);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 16px;
          }
          .serviceH1 {
            font-family: var(--f-head, system-ui, sans-serif);
            font-size: clamp(28px, 4vw, 42px);
            font-weight: 700;
            color: var(--navy, #15366C);
            line-height: 1.25;
            margin-bottom: 20px;
          }
          .serviceTrustPills {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 28px;
          }
          .trustPillItem {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            font-size: 13.5px;
            font-weight: 600;
            color: var(--navy, #15366C);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
          }
          .trustPillDot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--accent-green, #229E54);
          }
          .serviceHeroImgWrap {
            width: 100%;
            max-height: 440px;
            border-radius: 16px;
            overflow: hidden;
            margin-bottom: 36px;
            box-shadow: 0 8px 28px rgba(21, 54, 108, 0.08);
            border: 1px solid #E2E8F0;
            position: relative;
          }
          .serviceHeroImg {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .serviceIntroLead {
            font-size: 18px;
            line-height: 1.75;
            color: var(--text, #1e293b);
            font-weight: 500;
            margin-bottom: 36px;
            padding: 24px 28px;
            background: #FFFFFF;
            border-left: 4px solid var(--teal-light, #1a7caf);
            border-radius: 0 12px 12px 0;
            box-shadow: 0 2px 10px rgba(21, 54, 108, 0.03);
          }
          .serviceContentSection {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 14px;
            padding: 32px 36px;
            margin-bottom: 28px;
            box-shadow: 0 2px 10px rgba(21, 54, 108, 0.03);
          }
          .serviceContentSection h2 {
            font-family: var(--f-head, system-ui, sans-serif);
            font-size: 24px;
            font-weight: 700;
            color: var(--navy, #15366C);
            margin-bottom: 16px;
            line-height: 1.3;
          }
          .serviceContentSection p {
            font-size: 16px;
            line-height: 1.8;
            color: var(--text-light, #475569);
            margin-bottom: 16px;
          }
          .serviceContentSection p:last-child {
            margin-bottom: 0;
          }
          .serviceChecklist {
            list-style: none;
            padding: 0;
            margin: 20px 0 10px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .serviceChecklistItem {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            font-size: 15.5px;
            line-height: 1.6;
            color: var(--text, #1e293b);
          }
          .serviceCheckIcon {
            color: var(--accent-green, #229E54);
            font-weight: 800;
            font-size: 16px;
            line-height: 1.4;
            flex-shrink: 0;
          }
          /* FAQs */
          .serviceFaqSection {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 14px;
            padding: 32px 36px;
            margin-bottom: 32px;
          }
          .serviceFaqSection h2 {
            font-family: var(--f-head, system-ui, sans-serif);
            font-size: 24px;
            font-weight: 700;
            color: var(--navy, #15366C);
            margin-bottom: 20px;
          }
          .faqItem {
            border-bottom: 1px solid #E2E8F0;
            padding: 18px 0;
          }
          .faqItem:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }
          .faqQuestion {
            font-size: 17px;
            font-weight: 700;
            color: var(--navy, #15366C);
            margin-bottom: 8px;
          }
          .faqAnswer {
            font-size: 15.5px;
            line-height: 1.7;
            color: var(--text-light, #475569);
          }
          /* Final Contact & Booking Box */
          .finalContactBox {
            background: linear-gradient(135deg, #15366C 0%, #0c2040 100%);
            border-radius: 16px;
            padding: 40px 36px;
            color: #FFFFFF;
            margin-bottom: 40px;
            box-shadow: 0 12px 36px rgba(21, 54, 108, 0.2);
          }
          .finalContactBox h3 {
            font-family: var(--f-head, system-ui, sans-serif);
            font-size: 26px;
            font-weight: 700;
            color: #FFFFFF;
            margin-bottom: 12px;
          }
          .finalContactBox p {
            font-size: 15.5px;
            line-height: 1.7;
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 24px;
            max-width: 700px;
          }
          .finalMetaGrid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-bottom: 28px;
            padding: 20px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.12);
          }
          .finalMetaItem {
            font-size: 13.5px;
            line-height: 1.5;
            color: rgba(255, 255, 255, 0.85);
          }
          .finalMetaItem strong {
            display: block;
            color: #FFFFFF;
            font-size: 14px;
            margin-bottom: 4px;
          }
          .finalCtaBtns {
            display: flex;
            gap: 14px;
            flex-wrap: wrap;
          }
          .btnFinalBooking {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 28px;
            background: var(--accent-green, #229E54);
            color: #FFFFFF;
            font-weight: 700;
            font-size: 15px;
            border-radius: 8px;
            text-decoration: none;
            transition: all 0.25s;
          }
          .btnFinalBooking:hover {
            background: #1b7e43;
            transform: translateY(-2px);
          }
          .btnFinalCall {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 24px;
            background: rgba(255, 255, 255, 0.15);
            color: #FFFFFF;
            font-weight: 700;
            font-size: 15px;
            border-radius: 8px;
            text-decoration: none;
            border: 1px solid rgba(255, 255, 255, 0.25);
            transition: all 0.25s;
          }
          .btnFinalCall:hover {
            background: rgba(255, 255, 255, 0.25);
          }
          /* Related Services */
          .relatedServicesSection {
            margin-top: 40px;
          }
          .relatedServicesSection h3 {
            font-family: var(--f-head, system-ui, sans-serif);
            font-size: 22px;
            font-weight: 700;
            color: var(--navy, #15366C);
            margin-bottom: 18px;
          }
          .relatedServicesGrid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
          .relatedServiceCard {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 20px 22px;
            text-decoration: none;
            transition: all 0.25s;
          }
          .relatedServiceCard:hover {
            border-color: var(--teal-light, #1a7caf);
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(21, 54, 108, 0.08);
          }
          .relatedServiceCard h4 {
            font-size: 17px;
            font-weight: 700;
            color: var(--navy, #15366C);
            margin-bottom: 6px;
          }
          .relatedServiceCard p {
            font-size: 13.5px;
            color: var(--text-light, #475569);
            line-height: 1.5;
            margin: 0;
          }
          @media (max-width: 768px) {
            .serviceContentSection {
              padding: 24px 20px;
            }
            .finalContactBox {
              padding: 28px 20px;
            }
            .finalMetaGrid {
              grid-template-columns: 1fr;
            }
            .relatedServicesGrid {
              grid-template-columns: 1fr;
            }
          }
        ` }} />

        <div className="serviceDetailContainer">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="serviceBreadcrumbs">
            <Link href="/">Startseite</Link>
            <span>/</span>
            <Link href="/#services">Leistungen</Link>
            <span>/</span>
            <span>{title}</span>
          </nav>

          {/* Header */}
          <div className="serviceHeaderBox">
            <span className="serviceHeaderBadge">Medizinische Fachleistung</span>
            <h1 className="serviceH1">{h1}</h1>

            <div className="serviceTrustPills">
              <span className="trustPillItem">
                <span className="trustPillDot" />
                <span>Eichgutstrasse 1, 8400 Winterthur</span>
              </span>
              <span className="trustPillItem">
                <span className="trustPillDot" />
                <span>100% KVG Grundversicherung</span>
              </span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="serviceHeroImgWrap">
            <Image
              src={primaryImg}
              alt={primaryImgAlt}
              width={920}
              height={440}
              className="serviceHeroImg"
              priority
            />
          </div>

          {/* Intro Lead */}
          <div className="serviceIntroLead">
            {intro}
          </div>

          {/* Section 1: Wann indiziert? */}
          {detailed?.whenNeededTitle && (
            <section className="serviceContentSection">
              <h2>{detailed.whenNeededTitle}</h2>
              {detailed.whenNeededParagraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {detailed.whenNeededPoints?.length > 0 && (
                <ul className="serviceChecklist">
                  {detailed.whenNeededPoints.map((pt, idx) => (
                    <li key={idx} className="serviceChecklistItem">
                      <span className="serviceCheckIcon">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Section 2: Ablauf */}
          {detailed?.procedureTitle && (
            <section className="serviceContentSection">
              <h2>{detailed.procedureTitle}</h2>
              {detailed.procedureParagraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>
          )}

          {/* Section 3: In-House Geräte & Praxisausstattung */}
          {detailed?.equipmentTitle && (
            <section className="serviceContentSection">
              <h2>{detailed.equipmentTitle}</h2>
              {detailed.equipmentParagraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>
          )}

          {/* Section 4: Kosten & Krankenkasse */}
          {detailed?.kvgTitle && (
            <section className="serviceContentSection">
              <h2>{detailed.kvgTitle}</h2>
              {detailed.kvgParagraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>
          )}

          {/* Section 5: FAQs */}
          {detailed?.faqs?.length > 0 && (
            <section className="serviceFaqSection">
              <h2>Häufig gestellte Fragen (FAQ) zu {title}</h2>
              {detailed.faqs.map((faq, idx) => (
                <div key={idx} className="faqItem">
                  <div className="faqQuestion">{faq.q}</div>
                  <div className="faqAnswer">{faq.a}</div>
                </div>
              ))}
            </section>
          )}

          {/* Final Contact Box */}
          <div className="finalContactBox">
            <h3>Termin für {title} in Winterthur vereinbaren</h3>
            <p>
              Wir nehmen laufend neue Patientinnen und Patienten auf. Vereinbaren Sie Ihren Termin bequem online oder kontaktieren Sie uns direkt telefonisch.
            </p>

            <div className="finalMetaGrid">
              <div className="finalMetaItem">
                <strong>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}>
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Standort:
                </strong>
                Hausarztpraxis Winterthur<br />
                {SITE.address}
              </div>
              <div className="finalMetaItem">
                <strong>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Telefon:
                </strong>
                <a href={`tel:${SITE.phoneTel}`} style={{ color: '#FFFFFF', textDecoration: 'underline' }}>
                  {SITE.phone}
                </a>
              </div>
              <div className="finalMetaItem">
                <strong>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}>
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  Öffnungszeiten:
                </strong>
                {SITE.hours}
              </div>
            </div>

            <div className="finalCtaBtns">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnFinalBooking"
              >
                <CalendarIcon size={18} /> Online Termin buchen
              </a>
              <a href={`tel:${SITE.phoneTel}`} className="btnFinalCall">
                <PhoneIcon size={18} /> Praxis anrufen: {SITE.phone}
              </a>
            </div>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="relatedServicesSection">
              <h3>Weitere medizinische Fachleistungen in Winterthur</h3>
              <div className="relatedServicesGrid">
                {relatedServices.map((rel) => (
                  <Link key={rel.slug} href={rel.dedicatedUrl || `/leistungen/${rel.slug}`} className="relatedServiceCard">
                    <h4>{rel.title}</h4>
                    <p>{rel.short}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
  );
}
