import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { getServices, serviceHref } from '@/data/services';
import { PRP_TEXT as T } from '@/data/prpText';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import FaqGrid from '@/components/FaqGrid';
import BookingBox from '@/components/BookingBox';

const PATH = '/leistungen/prp-therapie';

export const metadata = pageMeta({ title: T.metaTitle, description: T.metaDesc, path: PATH, type: 'article' });

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE.url}${PATH}#service`,
  name: T.title,
  description: T.intro,
  url: `${SITE.url}${PATH}`,
  image: `${SITE.url}${T.images[0].src}`,
  provider: CLINIC,
  areaServed: { '@type': 'City', name: 'Winterthur' },
};

const paragraphs = (list) => list.map((p) => <p key={p}>{p}</p>);

export default function PrpPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [T.title, PATH])} />
      <PageHead back={['Alle Leistungen', '/leistungen']} title={T.h1} photo={T.images[0]}>
        {/* This page stays as it is until the practice decides. The second line contradicts the text
            on costs below: delete it as soon as the practice agrees. */}
        <ul className="headFacts">
          <li>{SITE.address}</li>
          <li>100% KVG Grundversicherung</li>
        </ul>
      </PageHead>
      <div className="wrap page">
        <div className="prose">
          <section><h2 className="srOnly">Einleitung</h2><p className="lead">{T.intro}</p></section>
          <section>
            <h2>{T.whenNeededTitle}</h2>
            {paragraphs(T.whenNeededParagraphs)}
            <ul>{T.whenNeededPoints.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
          <section><h2>{T.procedureTitle}</h2>{paragraphs(T.procedureParagraphs)}</section>
          <section><h2>{T.equipmentTitle}</h2>{paragraphs(T.equipmentParagraphs)}</section>
          <section><h2>{T.kvgTitle}</h2>{paragraphs(T.kvgParagraphs)}</section>
        </div>
        <section className="block"><h2>Häufig gestellte Fragen (FAQ) zu {T.title}</h2><FaqGrid items={T.faqs} /></section>
        <BookingBox title={`Termin für ${T.title} in Winterthur vereinbaren`} />
        <section className="block">
          <h2>Weitere Leistungen in Winterthur</h2>
          <ul className="linkList" role="list">
            {getServices(T.relatedSlugs).map((s) => <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{s.text}</span></li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
