'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { trackEvent, useScrollDepth } from '@/utils/analytics';
import { SITE, SERVICES, TEAM, NAV_LINKS, FEATURES, FOOTER_SERVICES, FOOTER_PARTNERS, NATURMEDIZIN } from '@/data/siteData';
import FadeIn from '@/components/FadeIn';
import { HomepageJsonLd } from '@/components/JsonLd';
import dynamic from 'next/dynamic';

const ServiceModal = dynamic(() => import('@/components/ServiceModal'), { ssr: false });
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CalendarIcon,
  MenuIcon, CloseIcon, ArrowRightIcon,
  FacebookIcon, InstagramIcon, GoogleIcon, StarIcon,
} from '@/components/Icons';
import MedicalHero from '@/components/MedicalHero';
import { Stethoscope, Microscope, Filter, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const AboutModal = dynamic(() => import('@/components/AboutModal'), { ssr: false });
const TeamModal = dynamic(() => import('@/components/TeamModal'), { ssr: false });
const NaturmedizinModal = dynamic(() => import('@/components/NaturmedizinModal'), { ssr: false });
import PrpLongevitySection from '@/components/PrpLongevitySection';
import ServicesSection from '@/components/ServicesSection';

const FEATURE_ICONS = {
  diagnostik: Stethoscope,
  labor: Microscope,
  apotheke: Filter,
  praevention: ShieldCheck,
};

/* ── Handcrafted Clinical Icons for SEO Hub ── */
function EmergencyWalkInIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--teal-dark)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M8 12h2l1.5-3.5 2 7 1.5-3.5h2" stroke="var(--accent-green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LocationTransitIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--teal-dark)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3.2" fill="var(--teal-pale)" stroke="var(--teal-mid)" strokeWidth="2" />
    </svg>
  );
}

function UrologySpecialistIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--teal-dark)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 3.5C2.5 3.5 1.5 5.5 1.5 8s1 4.5 3.5 4.5c1.5 0 2.5-1 2.8-2.2.3-1-.8-1.5-.8-2.3 0-.8 1.1-1.3.8-2.3C7.5 4.5 6.5 3.5 5 3.5z" />
      <path d="M19 3.5C21.5 3.5 22.5 5.5 22.5 8s-1 4.5-3.5 4.5c-1.5 0-2.5-1-2.8-2.2-.3-1 .8-1.5.8-2.3 0-.8-1.1-1.3-.8-2.3C16.5 4.5 17.5 3.5 19 3.5z" />
      <line x1="10" y1="12.5" x2="10" y2="21" stroke="var(--teal-mid)" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="12.5" x2="14" y2="21" stroke="var(--teal-mid)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MultilingualTeamIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--teal-dark)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      <path d="M19 8v5M21.5 10.5h-5" stroke="var(--accent-green)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ── Section Title ── */
function SectionTitle({ sub, title, light, green }) {
  return (
    <div className="sectionTitle">
      <p className={`sectionSub ${light ? 'sectionSubLight' : ''} ${green ? 'sectionSubGreen' : ''}`}>{sub}</p>
      <h2 className={`sectionH2 ${light ? 'sectionH2Light' : ''} ${green ? 'sectionH2Green' : ''}`}>{title}</h2>
      <div className={`sectionLine ${green ? 'sectionLineGreen' : ''}`} />
    </div>
  );
}

/* ── Photo Slider ── */
function PhotoSlider({ photos }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const next = useCallback(() => setCurrent(c => (c + 1) % photos.length), [photos.length]);
  const prev = useCallback(() => setCurrent(c => (c - 1 + photos.length) % photos.length), [photos.length]);
  useEffect(() => {
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, [next]);
  const goTo = (i) => { setCurrent(i); clearInterval(timerRef.current); timerRef.current = setInterval(next, 4500); };

  return (
    <div className="sliderWrap">
      <div className="sliderTrack" style={{ transform: `translateX(-${current * 100}%)` }}>
        {photos.map((p, i) => (
          <Image key={i} src={p.src} alt={p.alt} className="sliderImg" width={1200} height={800} priority={i === 0} loading={i === 0 ? undefined : "lazy"} />
        ))}
      </div>
      <div className="sliderOverlay">
        <p className="sliderAddress">{SITE.addressStreet}</p>
        <p className="sliderCity">{SITE.addressCity}</p>
      </div>
      <button className="sliderArrow sliderArrowL" onClick={prev} aria-label="Vorherige">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
      </button>
      <button className="sliderArrow sliderArrowR" onClick={next} aria-label="Nächste">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 6 15 12 9 18" /></svg>
      </button>
      <div className="sliderDots">
        {photos.map((_, i) => (
          <button key={i} className={`sliderDot ${i === current ? 'sliderDotActive' : ''}`} onClick={() => goTo(i)} aria-label={`Foto ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

/* ── FAQ Data (Targeting high-impression Search Console queries) ── */
const FAQS = [
  {
    q: "Nimmt die Hausarztpraxis Winterthur neue Patientinnen und Patienten auf?",
    a: "Ja, wir nehmen jederzeit gerne neue Patientinnen und Patienten für die hausärztliche Grundversorgung sowie für die urologische Sprechstunde auf. Wir arbeiten mit allen Schweizer Krankenkassen zusammen (Grundversicherung KVG, Hausarzt- und HMO-Modelle)."
  },
  {
    q: "Bieten Sie kurzfristige Akuttermine bei plötzlichen Beschwerden an?",
    a: "Ja, bei akuten Beschwerden und dringenden gesundheitlichen Anliegen vergeben wir nach vorheriger Voranmeldung zeitnahe Termine am selben Tag. Termine können bequem online oder telefonisch unter 052 212 35 36 vereinbart werden."
  },
  {
    q: "Welche urologischen Behandlungen und ambulanten Eingriffe werden angeboten?",
    a: "Unser Facharzt für Urologie, Dr. med. Jamil Alsaaydeh, bietet spezialisierte Diagnostik und Therapien für Nieren, Blase und Prostata sowie ambulante kleinchirurgische Eingriffe in Lokalanästhesie: die dauerhafte Vasektomie (Sterilisation des Mannes) sowie die fachgerechte, schonende Beschneidung (Zirkumzision) für Kinder und Erwachsene aus medizinischen Gründen oder religiös-kulturellen Traditionen."
  },
  {
    q: "Welche diagnostischen Abklärungen stehen direkt in der Praxis zur Verfügung?",
    a: "Dank moderner technischer Ausstattung verfügen wir über ein praxiseigenes Sofortlabor (Blut- und Entzündungswerte liegen in wenigen Minuten vor), Ruhe- und Langzeit-EKG, Lungenfunktionstests (Spirometrie) sowie modernen Ultraschall für Allgemeinmedizin und Urologie."
  }
];

/* ══════════ MAIN PAGE ══════════ */
export default function HomePage() {
  const [activeService, setActiveService] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeTeam, setActiveTeam] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [natMedOpen, setNatMedOpen] = useState(false);

  /* ── GA4: Scroll depth tracking (25/50/75/100%) ── */
  useScrollDepth();

  useEffect(() => {
    if (activeService !== null && SERVICES[activeService]?.slug === 'urologie') {
      trackEvent('urologie_service_view');
    }
  }, [activeService]);

  const scrollTo = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  const openFooterService = (s) => {
    if (s.link) {
      if (s.link.startsWith('/')) {
        window.location.href = s.link;
      } else {
        window.open(s.link, '_blank', 'noopener,noreferrer');
      }
    } else if (s.serviceIndex !== undefined) {
      scrollTo('services');
      setTimeout(() => setActiveService(s.serviceIndex), 600);
    } else {
      scrollTo('services');
      setTimeout(() => setActiveService(s.index), 600);
    }
  };

  return (
    <>
      {/* Modals (outside main) */}
      <style>{`
        @keyframes heroPulse {
          0%   { box-shadow: 0 0 0 0   rgba(60, 161, 222, 0.4); }
          70%  { box-shadow: 0 0 0 15px rgba(60, 161, 222, 0); }
          100% { box-shadow: 0 0 0 0   rgba(60, 161, 222, 0); }
        }
        @media (min-width: 1024px) {
          .btnHeroPulse {
            animation: heroPulse 2s infinite;
          }
          .btnHeroPulse:hover {
            animation: none;
          }
        }
        @keyframes heroBadgeBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
      `}</style>
      <HomepageJsonLd />
      {activeService !== null && <ServiceModal service={SERVICES[activeService]} onClose={() => setActiveService(null)} />}
      {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} />}
      {activeTeam !== null && <TeamModal member={TEAM[activeTeam]} onClose={() => setActiveTeam(null)} />}
      {natMedOpen && <NaturmedizinModal onClose={() => setNatMedOpen(false)} />}

      <main id="main-content" role="main">

        {/* ══════════ HERO ══════════ */}
        <section id="hero" className="hero" style={{ overflow: 'hidden' }}>
          <div className="heroOrb1" /><div className="heroOrb2" /><div className="heroDots" />
          <div className="heroInnerFlex">
            {/* Text */}
            <div className="heroContent">
              <div className="heroBadgesContainer">
                <div className="heroBadge" style={{ margin: 0 }}><span className="heroBadgeDot heroBadgeDotGreen" />IHRE GESUNDHEIT IM FOKUS</div>
                <div className="heroBadge" style={{ margin: 0, background: 'rgba(239, 68, 68, 0.14)', borderColor: 'rgba(239, 68, 68, 0.4)', borderLeft: '3px solid #ef4444' }}><span className="heroBadgeDot heroBadgeDotRed" />ALLGEMEINMEDIZIN &amp; FACHÄRZTLICHE UROLOGIE</div>
                <div className="heroBadge" style={{ margin: 0, background: 'rgba(56, 189, 248, 0.18)', color: '#ffffff', borderColor: 'rgba(56, 189, 248, 0.45)', borderLeft: '3px solid #38bdf8' }}><span className="heroBadgeDot heroBadgeDotBlue" />ZENTRALE LAGE AN DER EICHGUTSTRASSE 1 (WINTERTHUR)</div>
              </div>
              <h1 className="heroTitle">Ihre Hausarztpraxis in Winterthur –<br /><span className="heroTitleAccent">Allgemeinmedizin, Urologie & moderne Therapien</span></h1>
              <p className="heroDesc">Ihr kompetenter Partner für Allgemeinmedizin und Urologie in Winterthur an der Eichgutstrasse 1. Wir bieten Ihnen eine persönliche Grundversorgung, spezialisierte urologische Betreuung sowie moderne Diagnostik. Neue Patienten sind herzlich willkommen.</p>

              <div className="heroCtaWrapper">
                <div className="heroBtns">
                  <a
                    id="cta-termin-hero"
                    href={SITE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btnPrimary btnHeroPulse"
                    style={{ fontSize: 16, padding: '14px 28px' }}
                    onClick={() => trackEvent('click_book_appointment', { source: 'hero' })}
                  >
                    <CalendarIcon /> Termin vereinbaren
                  </a>
                  <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary" onClick={() => trackEvent('click_phone_call', { source: 'hero_hausarzt' })}>
                    <PhoneIcon /> Hausarzt: {SITE.phone}
                  </a>
                </div>
                
                <div className="heroLangText" style={{ marginTop: '20px', fontSize: '13.5px', color: '#cbd5e1', fontWeight: 500 }}>
                  Wir sprechen: 🇩🇪 Deutsch | 🇬🇧 English | 🇫🇷 Français | 🇸🇦 Arabisch (Arabic) | 🇮🇹 Italienisch | 🇷🇺 Russisch
                </div>
              </div>
            </div>
            {/* Radial tree – hidden on mobile via CSS .heroVisual rule */}
            <div className="heroVisual" style={{ flex: '1 1 50%' }}>
              <MedicalHero />
            </div>
          </div>
        </section>

        {/* ══════════ FEATURES ══════════ */}
        <section className="features">
          <div className="featuresInner">
            <div className="featuresGrid">
              {FEATURES.map((f, i) => {
                const IconComponent = FEATURE_ICONS[f.iconKey];
                return (
                  <FadeIn key={i} delay={i * 0.1}>
                    <div className="featureCard">
                      <div className="featureEmoji" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', width: 52, height: 52, borderRadius: '50%', background: 'var(--teal-pale)' }}>
                        {IconComponent ? <IconComponent size={24} color="var(--teal-dark)" strokeWidth={2} /> : null}
                      </div>
                      <div className="featureLabel">{f.label}</div>
                      <div className="featureSub">{f.sub}</div>
                      {f.desc && <div className="featureDesc">{f.desc}</div>}
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════ ABOUT ══════════ */}
        <section id="about" className="about">
          <div className="aboutInner">
            <div className="aboutGrid">
              <FadeIn className="aboutText">
                <p style={{ fontFamily: 'var(--f-head)', fontSize: 20, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--teal-mid)', marginBottom: 12, fontWeight: 600 }}>Über unsere Praxis</p>
                <h2 style={{ fontFamily: 'var(--f-head)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.2, marginBottom: 24 }}>Ihre Arztpraxis in Winterthur: Diagnostik, Labor & EKG</h2>
                <p>Suchen Sie einen guten Arzt in Winterthur? Als Ihre moderne Arztpraxis (Eichgutpraxis) und Ihr Familienarzt des Vertrauens bieten wir Ihnen eine patientennahe und hochqualitative medizinische Versorgung sowie spezialisierte Urologie.</p>
                <p style={{ fontWeight: 600, marginTop: 24, marginBottom: 16 }}>Was uns auszeichnet:</p>
                <ul className="aboutList">
                  <li className="aboutListItem">
                    <span className="aboutListIcon">✓</span>
                    <span className="aboutListText"><strong>Umfassende Betreuung:</strong> Vorsorge, präzise Diagnostik und massgeschneiderte Therapien aus einer Hand.</span>
                  </li>
                  <li className="aboutListItem">
                    <span className="aboutListIcon">✓</span>
                    <span className="aboutListText"><strong>Breites Spektrum:</strong> Von der schnellen Notfallbehandlung bis hin zu kleinchirurgischen Eingriffen.</span>
                  </li>
                  <li className="aboutListItem">
                    <span className="aboutListIcon">✓</span>
                    <span className="aboutListText"><strong>Urologie:</strong> Fachärztliche urologische Diagnostik und Therapie direkt in unserer Praxis. Tel: 052 551 00 49.</span>
                  </li>
                  <li className="aboutListItem">
                    <span className="aboutListIcon">✓</span>
                    <span className="aboutListText"><strong>Höchste Qualität:</strong> Zertifizierte Behandlungen nach den strengen Qualitätsstandards der FMH.</span>
                  </li>
                </ul>
                <p style={{ marginBottom: 32 }}>Unser erfahrenes Team legt grössten Wert auf eine persönliche Beziehung, die auf Vertrauen und Prävention aufbaut.</p>
                <button onClick={() => setAboutOpen(true)} className="btn btnPrimary" style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '16px', marginTop: '8px' }}>Mehr erfahren</button>
              </FadeIn>
              <FadeIn delay={0.2} className="aboutVisual">
                <PhotoSlider photos={SITE.praxisPhotos} />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════ AERZTEZENTRUM & QUARTIERE WINTERTHUR (SEO HUB) ══════════ */}
        <section id="aerztezentrum" className="seoHub">
          <div className="seoHubInner">
            <SectionTitle sub="Medizinisches Zentrum & Grundversorgung" title="Ihr Ärztezentrum & Hausarzt in Winterthur – Zentrale Lage & Fachkompetenz" />
            <p style={{ textAlign: 'center', fontSize: 16, lineHeight: 1.8, color: 'var(--text-light)', maxWidth: 820, margin: '-24px auto 40px' }}>
              Als modernes medizinisches Versorgungszentrum an der Eichgutstrasse 1 bieten wir erstklassige Hausarztmedizin, persönliche Beratung und spezialisierte Facharzt-Sprechstunden für Patientinnen und Patienten aus ganz Winterthur und der Region.
            </p>
            <div className="seoGrid">
              <FadeIn delay={0.05} className="seoFadeWrapper" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="seoCard">
                  <div className="seoCardIcon"><EmergencyWalkInIcon /></div>
                  <h3>Hausärztliche Grundversorgung & Schnelle Termine</h3>
                  <p>
                    Bei akuten Schmerzen, Infekten oder dringenden Beschwerden bemühen wir uns stets um zeitnahe Termine für eine zügige Erstabklärung und kompetente Behandlung vor Ort.
                  </p>
                  <div style={{ marginTop: '16px' }}>
                    <a href="/#services" style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>Zu unseren Leistungen →</a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1} className="seoFadeWrapper" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="seoCard">
                  <div className="seoCardIcon"><UrologySpecialistIcon /></div>
                  <h3>Urologie, Vasektomie & Beschneidung</h3>
                  <p>
                    Unter Leitung von Dr. med. Jamil Alsaaydeh bieten wir fachärztliche Abklärungen für Prostata, Niere und Blase sowie ambulante Eingriffe: schmerzarme Vasektomie (Sterilisation Mann) und Beschneidung für Kinder & Erwachsene.
                  </p>
                  <div style={{ marginTop: '16px' }}>
                    <a href="/leistungen/beschneidung-vasektomie" style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>Zu Beschneidung & Vasektomie →</a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.15} className="seoFadeWrapper" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="seoCard">
                  <div className="seoCardIcon"><MultilingualTeamIcon /></div>
                  <h3>Mehrsprachiges Team & Neue Patienten</h3>
                  <p>
                    Wir nehmen laufend neue Patienten für alle Krankenkassenmodelle auf. Unser Team berät Sie auf Deutsch, Englisch (English speaking doctor), Französisch (Français), Arabisch (Arabisch sprechender Arzt / Arabic), Italienisch und Russisch.
                  </p>
                  <div style={{ marginTop: '16px' }}>
                    <a href="/hausarzt-winterthur" style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>Patientenaufnahme erfahren →</a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════ SERVICES (Uniform Moving Marquee & Direct SEO Links) ══════════ */}
        <ServicesSection />
        {/* ══════════ NATURMEDIZIN & LONGEVITY (PRP) ══════════ */}
        <PrpLongevitySection onOpenModal={() => setNatMedOpen(true)} />
        {/* ══════════ MED-ESTHEC BANNER ══════════ */}
        <section className="medEsthec">
          <div className="medEsthecInner">
            <FadeIn className="medEsthecContent">
              <div className="medEsthecLogoWrap">
                <Image src="/images/medesthec-logo.webp" alt="Med-Esthec Logo" className="medEsthecLogo" width={200} height={200} loading="lazy" />
              </div>
              <div className="medEsthecText">
                <p className="medEsthecSub">Partnerschaft</p>
                <h2 className="medEsthecTitle">Partnerschaft für Ästhetische Medizin</h2>
                <p className="medEsthecDesc">
                  Ergänzend zu unserer hausärztlichen Versorgung bieten wir Ihnen in Kooperation mit Med-Esthec modernste Behandlungen im Bereich der ästhetischen Medizin an. Entdecken Sie individuelle Therapien für Ihre natürliche Ausstrahlung.
                </p>
                <a href="https://www.med-esthec.ch" target="_blank" rel="noopener noreferrer" className="btn btnMedEsthec">
                  Mehr erfahren <ArrowRightIcon />
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
        {/* ══════════ PREVENTION ══════════ */}
        <section className="prevention">
          <div className="preventionDots" />
          <div className="preventionInner">
            <FadeIn>
              <SectionTitle sub="Prävention & Pflege" title="Vorsorgeuntersuchungen & Fahreignungsabklärung – Ihre Ärzte an der Eichgutstrasse 1 in Winterthur" light />
              <p>Wir beraten Sie zu Ernährung, Bewegung, Stressbewältigung und Krankheitsfrüherkennung. Durch gezielte Prävention helfen wir Ihnen, Risiken frühzeitig zu erkennen.</p>
              <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ fontSize: 16, padding: '16px 36px' }} onClick={() => trackEvent('click_book_appointment', { source: 'prevention' })}><CalendarIcon /> Jetzt Termin vereinbaren</a>
            </FadeIn>
          </div>
        </section>

        {/* ══════════ REVIEWS ══════════ */}
        <section id="reviews" style={{ padding: '100px 24px', background: 'var(--warm-white)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <SectionTitle sub="Patientenstimmen" title="Suchen Sie einen guten Hausarzt in Winterthur? Das sagen unsere Patienten" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginTop: 40 }}>
              {[
                {
                  name: 'Markus T.',
                  text: 'Sehr kompetenter und freundlicher Hausarzt. Nimmt sich Zeit für seine Patienten und erklärt alles verständlich. Absolut empfehlenswert!',
                  stars: 5,
                },
                {
                  name: 'Sarah M.',
                  text: 'Moderne Praxis an bester Lage direkt am Bahnhof. Ich habe sehr schnell einen Termin bekommen und wurde hervorragend behandelt. Tolles Team!',
                  stars: 5,
                },
                {
                  name: 'Johann K.',
                  text: 'Ein wirklich guter Hausarzt in Winterthur. Fühle mich hier bestens aufgehoben, auch für urologische Anliegen. Sehr professionell und vertrauenswürdig.',
                  stars: 5,
                },
              ].map((r, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div style={{ background: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', height: '100%' }}>
                    <div style={{ display: 'flex', gap: 4, color: '#f59e0b', marginBottom: 16 }}>
                      {Array.from({ length: r.stars }).map((_, j) => (
                        <svg key={j} width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                    <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-light)', marginBottom: 20, fontStyle: 'italic' }}>"{r.text}"</p>
                    <p style={{ fontWeight: 600, color: 'var(--navy)' }}>{r.name}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

          </div>
        </section>

        {/* ══════════ FAQ SECTION ══════════ */}
        <section id="faq" className="faqSection">
          <div className="faqInner">
            <SectionTitle sub="Häufige Fragen" title="Häufig gestellte Fragen (FAQ) – Hausarzt & Arztpraxis Winterthur" />
            <div className="faqList">
              {FAQS.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className={`faqItem ${openFaq === i ? 'faqItemOpen' : ''}`}>
                    <button
                      id={`faq-btn-${i}`}
                      className="faqQuestionBtn"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-ans-${i}`}
                    >
                      <span>{faq.q}</span>
                      <span className={`faqChevron ${openFaq === i ? 'faqChevronOpen' : ''}`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    {openFaq === i && (
                      <div id={`faq-ans-${i}`} className="faqAnswer" role="region" aria-labelledby={`faq-btn-${i}`}>
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 36 }}>
              <p style={{ color: 'var(--text-light)', marginBottom: 16, fontSize: 15 }}>
                Haben Sie weitere Fragen oder benötigen Sie sofort einen Arzttermin?
              </p>
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '12px 28px', fontSize: 14 }}>
                  <CalendarIcon /> Online Termin vereinbaren
                </a>
                <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary" style={{ padding: '12px 28px', fontSize: 14 }}>
                  <PhoneIcon /> Anrufen: {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ TEAM ══════════ */}
        <section id="team" className="team">
          <div className="teamInner">
            <SectionTitle sub="Unser Team" title="Ihre Hausärzte & Ärzte in Winterthur" />
            <FadeIn>
              <p className="teamDesc">Unsere erfahrenen Hausärzte und Spezialisten kümmern sich mit Kompetenz und Menschlichkeit um Ihre Gesundheit in unserer Arztpraxis.</p>
            </FadeIn>
            <div className="teamGrid">
              {TEAM.map((t, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  {t.profileUrl ? (
                    <a
                      href={t.profileUrl}
                      className="teamCard teamCardClickable"
                      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                    >
                      {t.photo ? (
                        <Image src={t.photo} alt={t.name} className="teamPhoto" width={500} height={500} loading="lazy" style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                      ) : (
                        <div className="teamAvatar">{t.initials}</div>
                      )}
                      <h3>{t.name}</h3>
                      <p>{t.role}</p>
                      {t.roleDetail && <p>{t.roleDetail}</p>}
                      {t.languages && <p style={{ fontSize: 11, color: 'var(--text-light)', marginTop: 4 }}>🌐 {t.languages}</p>}
                      <span className="teamMore">Profil ansehen →</span>
                    </a>
                  ) : (
                    <div
                      className="teamCard teamCardClickable"
                      onClick={() => setActiveTeam(i)}
                    >
                      {t.photo ? (
                        <Image src={t.photo} alt={t.name} className="teamPhoto" width={500} height={500} loading="lazy" style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                      ) : (
                        <div className="teamAvatar">{t.initials}</div>
                      )}
                      <h3>{t.name}</h3>
                      <p>{t.role}</p>
                      {t.roleDetail && <p>{t.roleDetail}</p>}
                      {t.languages && <p style={{ fontSize: 11, color: 'var(--text-light)', marginTop: 4 }}>🌐 {t.languages}</p>}
                      <span className="teamMore">Profil ansehen →</span>
                    </div>
                  )}
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CONTACT ══════════ */}
        <section id="contact" className="contact">
          <div className="contactInner">
            <SectionTitle sub="Kontakt" title="So erreichen Sie uns" green />
            <div className="contactGrid">
              {[
                { icon: <MapPinIcon />, title: 'Adresse', lines: [SITE.addressStreet, SITE.addressCity], href: SITE.mapsLink },
                { icon: <PhoneIcon />, title: 'Telefon', lines: [`Hausarzt: ${SITE.phone}`, `Urologie: ${SITE.phoneUro}`], href: `tel:${SITE.phoneTel}`, onClick: () => trackEvent('click_phone_call', { source: 'contact' }) },
                { icon: <MailIcon />, title: 'E-Mail', lines: [SITE.email], href: `mailto:${SITE.email}`, onClick: () => trackEvent('click_email', { source: 'contact' }) },
                { icon: <CalendarIcon />, title: 'Termin', lines: ['Online Termin buchen'], href: SITE.bookingUrl, onClick: () => trackEvent('click_book_appointment', { source: 'contact' }) },
              ].map((c, i) => (
                <FadeIn key={i} delay={i * 0.1} style={{ height: '100%' }}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="contactCard" onClick={c.onClick} style={{ height: '100%', boxSizing: 'border-box' }}>
                    <div className="contactCardIcon">{c.icon}</div>
                    <h3>{c.title}</h3>
                    {c.lines.map((l, j) => <p key={j}>{l}</p>)}
                  </a>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={0.2}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: 'white', color: 'var(--navy)', border: '1px solid var(--slate-200)', gap: '10px', padding: '12px 24px', fontSize: '15px', borderRadius: '6px', fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', display: 'inline-flex', alignItems: 'center' }}>
                  <span style={{ color: '#f59e0b', display: 'flex' }}><StarIcon size={18} filled /></span> Auf Google bewerten
                </a>
              </div>
              <div className="mapWrap">
                <iframe title="Praxis Winterthur Karte" src={SITE.mapEmbed} loading="lazy" allowFullScreen />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══════════ HOURS STRIP – gradient green→blue ══════════ */}
        <section className="hoursStrip">
          <div className="hoursInner">
            <div className="hoursText"><ClockIcon /><strong>Öffnungszeiten:</strong><span>{SITE.hours}</span></div>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnWhite" style={{ padding: '10px 28px', fontSize: 14 }} onClick={() => trackEvent('click_book_appointment', { source: 'hours_strip' })}>Jetzt Termin buchen</a>
          </div>
        </section>
      </main>
    </>
  );
}
