import Link from 'next/link';
import { SITE, AERZTEFON } from '@/data/siteData';
import { getService, getServices, serviceHref } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { TEAM } from '@/data/team';
import { articlesFor } from '@/data/articles';
import { CLINIC, breadcrumb, doctorId } from '@/data/clinicSchema';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import DoctorLinks from '@/components/DoctorLinks';
import ContactActions from '@/components/ContactActions';
import FaqGrid from '@/components/FaqGrid';
import { ServiceRail, ServicePager } from '@/components/ServiceNav';
import BookingBox from '@/components/BookingBox';

/* Which doctor a service shows. Verkehrsmedizin shows none until the practice has confirmed
   which doctor is recognised for which level. */
const DOCTORS = {
  urologie: ['dr-jamil-alsaaydeh'],
  kardiologie: ['dr-med-mohammad-kassar'],
  herzuntersuchung: ['dr-med-mohammad-kassar', 'dipl-arzt-awad-abuawad'],
  verkehrsmedizin: [],
};
const FAMILY_DOCTOR = ['dipl-arzt-awad-abuawad'];

/* One layout for every service page, also for /verkehrsmedizin */
export default function ServicePage({ slug }) {
  const service = getService(slug);
  const { h1, sections, faqs, relatedSlugs, metaDesc } = SERVICE_TEXTS[slug];
  const line = slug === 'urologie' ? 'urologie' : 'hausarzt';
  const doctors = (DOCTORS[slug] || FAMILY_DOCTOR).map((d) => TEAM.find((t) => t.slug === d));
  const specialist = DOCTORS[slug]?.length === 1 ? doctors[0] : null;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${service.href}#service`,
    name: service.title,
    description: metaDesc,
    url: `${SITE.url}${service.href}`,
    image: `${SITE.url}${service.img}`,
    provider: specialist ? [CLINIC, { '@type': 'Physician', '@id': doctorId(specialist.slug), name: specialist.name }] : CLINIC,
    areaServed: { '@type': 'City', name: 'Winterthur' },
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [service.title, service.href])} />

      <PageHead back={['Alle Leistungen', '/leistungen']} title={h1} text={noBreak(service.text)} photo={{ src: service.img, alt: service.imgAlt }} portrait={Boolean(specialist)}>
        <ContactActions line={line} area="service_top" />
        {slug === 'akutsprechstunde' && (
          <p className="headNote" data-area="service_top">Praxis geschlossen? <a href={`tel:${AERZTEFON.tel}`}>AERZTEFON {AERZTEFON.number}</a>, gratis und rund um die Uhr. Bei Lebensgefahr: <a href="tel:144">144</a>.</p>
        )}
      </PageHead>

      <div className="wrap page">
        <div className="prose">
          {sections.map((s) => (
            <section key={s.heading} className={s.heading === 'Dringende Fälle' ? 'urgent' : undefined}>
              <h2>{s.heading}</h2>
              {s.text && <p>{noBreak(s.text)}</p>}
              {s.items && <ul>{s.items.map((item) => <li key={item}>{noBreak(item)}</li>)}</ul>}
            </section>
          ))}
        </div>

        <section className="block"><h2>Häufige Fragen</h2><FaqGrid items={faqs} /></section>

        {doctors.length > 0 && (
          <section className="block">
            <h2>{doctors.length > 1 ? 'Ihre Ärzte' : 'Ihr Arzt'}</h2>
            <DoctorLinks doctors={doctors} />
          </section>
        )}

        <BookingBox line={line} />

        <section className="block">
          <h2>Weiterlesen</h2>
          <ul className="linkList" role="list">
            {getServices(relatedSlugs).map((s) => <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{noBreak(s.text)}</span></li>)}
            {articlesFor(slug).map((a) => <li key={a.slug}><Link href={`/ratgeber/${a.slug}`}>{a.title}</Link><span>{a.intro}</span></li>)}
          </ul>
        </section>

        <ServiceRail slug={slug} />
        <ServicePager slug={slug} />
      </div>
    </main>
  );
}
