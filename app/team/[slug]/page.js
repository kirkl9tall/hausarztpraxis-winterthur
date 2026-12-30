import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { TEAM, DOCTOR_MORE } from '@/data/team';
import { getServices, serviceHref } from '@/data/services';
import { CLINIC, breadcrumb, doctorId, phoneForSchema } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import { noBreak } from '@/utils/noBreak';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import DoctorLinks from '@/components/DoctorLinks';
import ContactActions from '@/components/ContactActions';
import FaqGrid from '@/components/FaqGrid';
import BookingBox from '@/components/BookingBox';

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = TEAM.find((d) => d.slug === slug);
  if (!doctor) return {};
  return pageMeta({ title: doctor.title, description: doctor.metaDesc, path: `/team/${slug}`, type: 'profile' });
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;
  const doctor = TEAM.find((d) => d.slug === slug);
  if (!doctor) notFound();

  const more = DOCTOR_MORE[slug];
  const doctorSchema = {
    '@context': 'https://schema.org',
    '@type': ['Person', 'Physician'],
    '@id': doctorId(slug),
    name: doctor.name,
    jobTitle: doctor.role,
    description: doctor.bio,
    image: `${SITE.url}${doctor.photo}`,
    url: `${SITE.url}/team/${slug}`,
    worksFor: CLINIC,
    address: CLINIC.address,
    telephone: phoneForSchema(doctor.phoneLine),
    knowsLanguage: doctor.languages.split(', '),
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={doctorSchema} />
      <JsonLd data={breadcrumb(['Team', '/team'], [doctor.name, `/team/${slug}`])} />
      <PageHead back={['Unser Team', '/team']} title={doctor.name} text={`${doctor.role} in der Hausarztpraxis Winterthur. Sprachen: ${doctor.languages}.`} photo={{ src: doctor.photo, alt: doctor.name }} portrait>
        <ContactActions line={doctor.phoneLine} area="doctor_top" />
      </PageHead>
      <div className="wrap page">
        <div className="prose">
          <section><h2>Über {doctor.name}</h2><p>{doctor.bio}</p></section>
          {more.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{noBreak(s.text)}</p>
              {s.link && <p><Link href={s.link[1]} className="textLink">{s.link[0]}</Link></p>}
            </section>
          ))}
        </div>
        <section className="block">
          <h2>Leistungen</h2>
          <ul className="linkList" role="list">
            {getServices(doctor.serviceSlugs).map((s) => (
              <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{noBreak(s.text)}</span></li>
            ))}
          </ul>
        </section>
        <section className="block">
          <h2>Häufige Fragen</h2>
          <FaqGrid items={more.faqs} />
        </section>
        <BookingBox line={doctor.phoneLine} />
        <section className="block">
          <h2>Auch in der Praxis</h2>
          <DoctorLinks doctors={TEAM.filter((d) => d.slug !== slug)} />
        </section>
      </div>
    </main>
  );
}
