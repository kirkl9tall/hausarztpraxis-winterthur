import Image from 'next/image';
import Link from 'next/link';
import { SITE, PHONES } from '@/data/siteData';
import { SERVICES_INTRO } from '@/data/services';
import { ARTICLES } from '@/data/articles';
import { HOME_FAQ, homeAnswer } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { GROUP_TEAM } from '@/data/groupTeam';
import { CLINIC_FULL, CLINIC_ID } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import HeroSection from '@/components/HeroSection';
import ServiceBlocks from '@/components/ServiceBlocks';
import ArticleTile from '@/components/ArticleTile';
import LongevityIsland from '@/components/LongevityIsland';
import FaqGrid from '@/components/FaqGrid';
import MapEmbed from '@/components/MapEmbed';
import OpenDays from '@/components/OpenDays';
import ContactActions from '@/components/ContactActions';
import DoctorIcon from '@/components/DoctorIcon';
import TeamFocus from '@/components/TeamFocus';

/* The doctors of this practice first, then the colleagues of the other Praxen Jerumed */
const WHOLE_TEAM = [
  ...TEAM.map((d) => ({ ...d, href: `/team/${d.slug}`, places: 'Winterthur' })),
  ...GROUP_TEAM.map((d) => ({ ...d, href: d.url })),
];

export const metadata = pageMeta({
  title: 'Hausarztpraxis Winterthur | Hausarzt & Urologie',
  description: 'Hausarztpraxis Winterthur, Eichgutstrasse 1: Hausarztmedizin, Urologie, Kardiologie und Check-up. Neue Patienten willkommen. Sprechstunde nur mit Termin.',
  path: '',
});

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'de-CH',
  publisher: { '@id': CLINIC_ID },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE.url}/#faq`,
  mainEntity: HOME_FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={CLINIC_FULL} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />

      <HeroSection />

      <section id="about" className="about">
        <div className="wrap">
          <div className="aboutText">
            <h2>Ihre Hausarztpraxis in Winterthur mit Urologie und Kardiologie</h2>
            <p>An der Eichgutstrasse 1 finden Sie Hausarztmedizin, eine urologische und eine kardiologische Sprechstunde in derselben Praxis. Von akuten Beschwerden mit Termin bis zu kleinen ambulanten Eingriffen.</p>
            <p>Wir nehmen neue Patientinnen und Patienten auf. Haben Sie ein Hausarzt-, HMO- oder Telmed-Modell, prüfen Sie bitte vor dem ersten Termin, ob unsere Praxis auf der Liste Ihrer Krankenkasse steht.</p>
            <Link href="/hausarzt-winterthur" className="textLink">So werden Sie Patientin oder Patient</Link>
          </div>
          <div className="aboutPhoto">
            <Image src="/images/praxis/aerztin-im-gespraech-mit-patient.webp" alt="Ärztliches Gespräch am Tisch mit einem Patienten" fill loading="lazy" sizes="(max-width: 1000px) 92vw, 760px" />
          </div>
          <div className="aboutLanguages">
            <h3>Wir sprechen Ihre Sprache</h3>
            <p>{homeAnswer('Welche Sprachen sprechen Sie?')}</p>
          </div>
        </div>
      </section>

      <section id="services" className="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="services-title">Unsere Leistungen</h2>
            <p>{SERVICES_INTRO}</p>
          </div>
          <ServiceBlocks />
          <Link href="/leistungen" className="btn btnOutline">Alle Leistungen im Detail</Link>
        </div>
      </section>

      <LongevityIsland />

      <section id="team" className="team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="team-title">Unser Ärzteteam in Winterthur und den Praxen Jerumed</h2>
            <p>Bei jeder Person steht, wo ihre Sprechstunde stattfindet.</p>
            <Link href="/team" className="textLink">Unser Team kennenlernen</Link>
          </div>
          <TeamFocus />
          <ul className="teamRow teamAll" role="list">
            {WHOLE_TEAM.map((d) => (
              <li key={d.href}>
                <div className="teamPhoto">{d.photo ? <Image src={d.photo} alt={d.name} fill loading="lazy" sizes="(max-width: 640px) 46vw, 260px" /> : <span className="teamIcon"><DoctorIcon /></span>}</div>
                <div>
                  <h3><Link href={d.href} {...(d.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{d.name}</Link></h3>
                  {d.role && <p>{d.role}</p>}
                  {d.languages && <p>{d.languages}</p>}
                  <p className="teamPlace">Sprechstunde in: {d.places}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="homeBlog" aria-labelledby="home-blog-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="home-blog-title">Aus unserem Ratgeber</h2>
            <Link href="/ratgeber" className="textLink">Alle Beiträge lesen</Link>
          </div>
          <div className="tiles">
            {ARTICLES.slice(0, 3).map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}
          </div>
        </div>
      </section>

      <section id="faq" className="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <h2 id="faq-title">Häufige Fragen</h2>
          <FaqGrid items={HOME_FAQ} />
          <ContactActions area="faq" />
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title" data-area="contact">
        <div className="wrap">
          <div className="contactText">
            <h2 id="contact-title">So erreichen Sie uns</h2>
            <dl>
              {Object.values(PHONES).map((p) => (
                <div key={p.line}><dt>{p.label}</dt><dd><a href={`tel:${p.tel}`}>{p.number}</a></dd></div>
              ))}
              <div><dt>E-Mail</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div><dt>Adresse</dt><dd><a href={SITE.mapsLink} {...newTab}>{SITE.address}</a></dd></div>
              <div><dt>Öffnungszeiten</dt><dd>{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</dd></div>
            </dl>
            <a href={SITE.bookingUrl} {...newTab} className="btn btnBook">Termin buchen</a>
          </div>
          <div className="contactMap">
            <MapEmbed src={SITE.mapEmbed} link={SITE.mapsLink}>
              <strong>{SITE.name}</strong><br />{SITE.address}
            </MapEmbed>
            <OpenDays />
          </div>
        </div>
      </section>

      <section className="partner" aria-labelledby="partner-title">
        <div className="wrap">
          <div className="partnerCard">
            <Image src="/images/medesthec-logo.webp" alt="Med-Esthec" width={132} height={132} sizes="132px" loading="lazy" />
            <div>
              <h2 id="partner-title">Partnerschaft für Ästhetische Medizin</h2>
              <p>Für ästhetische Behandlungen arbeiten wir mit Med-Esthec zusammen.</p>
            </div>
            <a href="https://www.med-esthec.ch/" target="_blank" rel="noopener noreferrer" className="btn">Zu Med-Esthec</a>
          </div>
        </div>
      </section>
    </main>
  );
}
