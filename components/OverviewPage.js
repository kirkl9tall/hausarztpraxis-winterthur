import { noBreak } from '@/utils/noBreak';
import Link from 'next/link';
import { breadcrumb } from '@/data/clinicSchema';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import BookingBox from '@/components/BookingBox';

/* Pages that lead to the services: a place, a topic or an older address.
   sections: { heading, text?, link?: [label, href] } */
export default function OverviewPage({ title, intro, path, crumbs, back = ['Startseite', '/'], photo, sections, actions, children }) {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={breadcrumb(...(crumbs || [[title, path]]))} />
      <PageHead back={back} title={title} text={intro} photo={photo}>{actions}</PageHead>
      <div className="wrap page">
        <div className="prose">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{noBreak(s.text)}</p>
              {s.link && <p><Link href={s.link[1]} className="textLink">{s.link[0]}</Link></p>}
            </section>
          ))}
        </div>
        {children}
        <BookingBox />
      </div>
    </main>
  );
}
