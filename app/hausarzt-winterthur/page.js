import { noBreak } from '@/utils/noBreak';
import Link from 'next/link';
import { homeAnswer } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { getServices, serviceHref } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { pageMeta } from '@/data/pageMeta';
import OverviewPage from '@/components/OverviewPage';
import ContactActions from '@/components/ContactActions';
import DoctorLinks from '@/components/DoctorLinks';
import FaqGrid from '@/components/FaqGrid';

const PATH = '/hausarzt-winterthur';

export const metadata = pageMeta({
  title: 'Hausarzt Winterthur | Neue Patienten willkommen',
  description: 'Hausarzt in Winterthur gesucht? Die Hausarztpraxis Winterthur nimmt neue Patientinnen und Patienten auf. Online buchen, Sprechstunde nur mit Termin.',
  path: PATH,
});

/* Names only: bus lines and minutes change, see zvv.ch */
const QUARTERS = ['Altstadt', 'Oberwinterthur', 'Seen', 'Hegi', 'Hegifeld', 'Wülflingen', 'Töss', 'Dättnau', 'Mattenbach', 'Veltheim'];
const SERVICES = ['allgemeine-untersuchung', 'akutsprechstunde', 'chronische-krankheiten', 'labor', 'herzuntersuchung', 'lungenuntersuchungen', 'roentgenuntersuchung', 'vorsorge-checkup', 'impfungen-reisemedizin', 'verkehrsmedizin', 'urologie', 'kardiologie'];
const QUESTIONS = [
  'Brauche ich für jeden Besuch einen Termin?',
  'Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?',
  'Welche Sprachen sprechen Sie?',
];

export default function Page() {
  return (
    <OverviewPage
      title="Hausarzt Winterthur – Ihre Hausarztpraxis für alle Quartiere"
      intro="Wir nehmen neue Patientinnen und Patienten jeden Alters auf und betreuen Sie persönlich und langfristig, direkt an der Eichgutstrasse 1. Sprechstunde nur mit Termin."
      path={PATH}
      crumbs={[['Hausarzt Winterthur', PATH]]}
      photo={{ src: '/images/praxis/empfang-hausarztpraxis-winterthur.webp', alt: 'Empfang der Hausarztpraxis Winterthur' }}
      actions={<ContactActions area="new_patients_top" />}
      sections={[
        { heading: 'Neue Patientinnen und Patienten willkommen', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?').replace(/^Ja\. /, ''), link: ['Checkliste für den ersten Termin', '/ratgeber/erster-termin-checkliste'] },
        { heading: 'Eine feste Ansprechperson für Ihre Gesundheit', text: SERVICE_TEXTS['chronische-krankheiten'].sections.find((s) => s.heading === 'Was ist das?').text },
        { heading: 'So läuft der erste Termin ab', text: SERVICE_TEXTS['allgemeine-untersuchung'].sections.find((s) => s.heading === 'Ablauf').text },
        { heading: 'Was Sie mitbringen', text: homeAnswer('Was muss ich zum ersten Termin mitbringen?') },
        { heading: 'Krankenkasse und Versicherungsmodell', text: homeAnswer('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?'), link: ['Wann Sie eine Überweisung brauchen', '/ratgeber/ueberweisung-hausarztmodell-hmo-telmed'] },
        { heading: 'Für alle Quartiere von Winterthur', text: `Wir betreuen Patientinnen und Patienten aus allen Quartieren: ${QUARTERS.slice(0, -1).join(', ')} und ${QUARTERS.at(-1)}. Mit dem Auto parkieren Sie zum Beispiel im Parkhaus Bahnhof (Bahnhofplatz).` },
      ]}
    >
      <section className="block">
        <h2>Untersuchungen und Sprechstunden in der Praxis</h2>
        <ul className="linkList" role="list">
          {getServices(SERVICES).map((s) => <li key={s.slug}><Link href={serviceHref(s)}>{s.title}</Link><span>{noBreak(s.text)}</span></li>)}
        </ul>
      </section>
      <section className="block"><h2>Ihr Ärzteteam in Winterthur</h2><DoctorLinks doctors={TEAM} /></section>
      <section className="block"><h2>Häufige Fragen</h2><FaqGrid items={QUESTIONS.map((q) => ({ q, a: homeAnswer(q) }))} /></section>
    </OverviewPage>
  );
}
