import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { TEAM } from '@/data/team';
import ContactActions from '@/components/ContactActions';
import OpeningClock from '@/components/OpeningClock';

const doctor = (slug) => TEAM.find((d) => d.slug === slug);

/* The cross of the logo, built from the practice itself: three consultations, the reception and
   the opening hours in the middle. Each label sits in the free corner next to its photo. */
const ARMS = [
  { side: 'Top', href: '/hausarzt-winterthur', doctor: doctor('dipl-arzt-awad-abuawad') },
  { side: 'Right', href: '/leistungen/kardiologie', doctor: doctor('dr-med-mohammad-kassar') },
  { side: 'Left', href: '/leistungen/urologie', doctor: doctor('dr-jamil-alsaaydeh') },
];
const SIZES = '(max-width: 640px) 31vw, (max-width: 1000px) 200px, 230px';

export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="wrap heroInner">
        <div className="heroText">
          <h1>{SITE.name}<span className="srOnly"> – </span><span className="heroSub">Hausarztmedizin und Urologie an der Eichgutstrasse 1</span></h1>
          <p>In der Hausarztpraxis Winterthur betreuen wir Patientinnen und Patienten jeden Alters persönlich und langfristig. Dazu kommen Sprechstunden für Urologie und Kardiologie. Neue Patientinnen und Patienten sind willkommen. Sprechstunde nur mit Termin.</p>
          <ContactActions area="hero" />
        </div>

        <div className="cross">
          <div className="crossCenter">
            <h2 className="srOnly">Öffnungszeiten</h2>
            <OpeningClock />
          </div>
          {ARMS.map(({ side, href, doctor: d }) => (
            <div key={side} className={`arm arm${side}`}>
              <div className="armPhoto"><Image src={d.photo} alt="" fill priority sizes={SIZES} quality={85} /></div>
              <p className="armLabel"><Link href={href}>{d.field}</Link><span>{d.name}</span></p>
            </div>
          ))}
          <div className="arm armBottom">
            <div className="armPhoto"><Image src="/images/praxis/empfang-hausarztpraxis-winterthur.webp" alt="Empfang der Hausarztpraxis Winterthur" fill priority sizes={SIZES} quality={85} /></div>
            <p className="armLabel"><a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer">{SITE.addressStreet}</a><span>{SITE.addressCity}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
