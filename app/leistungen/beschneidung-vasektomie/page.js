import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { getService } from '@/data/services';
import { TEAM } from '@/data/team';
import { CLINIC, breadcrumb, doctorId } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ContactActions from '@/components/ContactActions';
import DoctorLinks from '@/components/DoctorLinks';
import BookingBox from '@/components/BookingBox';
import { ServicePager } from '@/components/ServiceNav';

/* The medical text stays word for word until Dr. Alsaaydeh has read it (duration, dates of the
   controls, age of the children). Only the layout and the description are new. */
const service = getService('beschneidung-vasektomie');
const doctor = TEAM.find((d) => d.slug === 'dr-jamil-alsaaydeh');
const description = 'Vasektomie und Beschneidung in Winterthur bei Dr. med. Jamil Alsaaydeh: ambulant, nach persönlicher Beratung. Tel. 052 551 00 49, nur mit Termin.';

export const metadata = pageMeta({
  title: 'Beschneidung & Vasektomie Winterthur | Dr. Alsaaydeh',
  description,
  path: service.href,
  type: 'article',
});

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE.url}${service.href}#service`,
  name: 'Beschneidung & Vasektomie',
  description,
  url: `${SITE.url}${service.href}`,
  image: `${SITE.url}${service.img}`,
  provider: [CLINIC, { '@type': 'Physician', '@id': doctorId(doctor.slug), name: doctor.name }],
  areaServed: { '@type': 'City', name: 'Winterthur' },
};

export default function BeschneidungVasektomiePage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], ['Beschneidung & Vasektomie', service.href])} />
      <PageHead
        back={['Zurück zur Urologie', '/leistungen/urologie']}
        title="Beschneidung & Vasektomie in Winterthur"
        text="Fachärztlich durchgeführte ambulante Eingriffe durch Urologe Dr. med. Jamil Alsaaydeh an der Eichgutstrasse 1 – schmerzarm in Lokalanästhesie, diskret und professionell."
        photo={{ src: service.img, alt: service.imgAlt }}
      >
        <ContactActions line="urologie" area="service_top" />
      </PageHead>

      <div className="wrap page">
        <div className="prose">
          <section>
            <h2>Fachärztliche Kompetenz für ambulante Eingriffe</h2>
            <p>
              Kleinchirurgische Eingriffe im urologischen Bereich erfordern ein Höchstmass an Präzision, Erfahrung und sensibler Begleitung. In unserer modern ausgestatteten Praxis an der <strong>Eichgutstrasse 1 in Winterthur</strong> führt Facharzt Dr. med. Jamil Alsaaydeh ambulante Zirkumzisionen (Beschneidungen) und Vasektomien nach den höchsten Qualitätsstandards der Schweizer Urologie durch.
            </p>
            <p>
              Beide Eingriffe erfolgen ambulant in sicherer, schonender Lokalanästhesie. Ein Spitalaufenthalt ist nicht notwendig; Sie können nach einer kurzen Überwachungszeit im Ruheraum noch am selben Tag nach Hause zurückkehren.
            </p>
          </section>

          <section>
            <h2>Ihr Operateur: Dr.&nbsp;med. Jamil Alsaaydeh</h2>
            <p>
              Dr. med. Jamil Alsaaydeh ist Facharzt für Urologie mit langjähriger klinischer Operationserfahrung. Er verfügt über besondere Expertise in der schonenden ambulanten Chirurgie des männlichen Genitalbereichs sowie in der einfühlsamen Behandlung von Kindern.
            </p>
            <DoctorLinks doctors={[doctor]} />
          </section>

          <section>
            <h2>1. Vasektomie – Die sichere Verhütungsmethode für den Mann</h2>
            <p>
              Die Vasektomie (Durchtrennung der Samenleiter bzw. Sterilisation des Mannes) gilt weltweit als die sicherste und unkomplizierteste Methode der dauerhaften Familienplanung. Bei diesem minimalinvasiven Eingriff werden beide Samenleiter unter Lokalanästhesie durchtrennt und die Enden sicher verschlossen.
            </p>
            <h3>Wesentliche Fakten zur Vasektomie:</h3>
            <ul>
              <li><strong>Dauer:</strong> Rund 20 bis 30 Minuten in der Praxis, ambulant ohne Vollnarkose.</li>
              <li><strong>Keine hormonelle Veränderung:</strong> Hormonproduktion (Testosteron), Libido, Erektionsfähigkeit und das Gefühl beim Samenerguss bleiben vollständig unverändert erhalten.</li>
              <li><strong>Schonende Heilung:</strong> Nur minimale Wundflächen, die rasch und in der Regel narbenfrei abheilen. Eine Arbeitsunfähigkeit besteht meist nur für 2 bis 3 Tage.</li>
              <li><strong>Sicherheit durch Kontrollen:</strong> Nach 8 und 12 Wochen untersuchen wir Ihr Ejakulat mittels Spermiogramm im Praxislabor. Erst wenn keine Samenzellen mehr nachweisbar sind, ist der Schutz zu 100% aktiv.</li>
            </ul>
          </section>

          <section>
            <h2>2. Beschneidung (Zirkumzision) für Kinder & Erwachsene</h2>
            <p>
              Die fachgerechte Beschneidung der Vorhaut führen wir sowohl aus <strong>medizinischer Notwendigkeit</strong> als auch aus <strong>religiös-kulturellen Gründen</strong> (z. B. muslimische Beschneidung) sowie auf persönlichen Wunsch durch.
            </p>
            <h3>Einsatzbereiche und Vorgehen:</h3>
            <ul>
              <li><strong>Phimose (Vorhautverengung):</strong> Medizinische Beschneidung bei wiederkehrenden Entzündungen (Balanitis), Schmerzen beim Wasserlösen oder unzureichendem Rückzug der Vorhaut. Diese Indikation wird über die Schweizer Krankenkasse (Grundversicherung) abgerechnet.</li>
              <li><strong>Rituelle & Kulturelle Beschneidung (Kinder & Neugeborene):</strong> Durchführung unter strengsten sterilen OP-Bedingungen. Für Kinder setzen wir auf eine kindgerechte, sanfte Schmerzausschaltung (schmerzstillende Cremes vorab kombiniert mit lokaler Betäubung), sodass der Eingriff stress- und schmerzfrei verläuft.</li>
              <li><strong>Zirkumzision bei Erwachsenen:</strong> Ästhetische, hygienische oder medizinische Korrekturen bei Erwachsenen unter diskreter Beratung und sorgfältiger Schnittführung.</li>
              <li><strong>Ausführliche Elternanleitung:</strong> Nach dem Eingriff erhalten Eltern eine genaue Anleitung zur Wundpflege (Wundsalben, sterile Kompressen, schmerzlindernde Tropfen) sowie eine direkte Notfall-Erreichbarkeit.</li>
            </ul>
          </section>

          <section>
            <h2>Beratungsgespräch & Terminvereinbarung</h2>
            <p>
              Vor jedem Eingriff findet ein vertrauliches, persönliches Aufklärungsgespräch statt. Wir besprechen mit Ihnen oder Ihrer Familie den exakten Ablauf, klären über mögliche seltene Risiken auf und beantworten alle Fragen in Ruhe.
            </p>
            <p>
              Unsere Praxis liegt an der <strong>Eichgutstrasse 1, 8400 Winterthur</strong> (nur 3 Gehminuten vom Bahnhof entfernt) und ist diskret und unkompliziert erreichbar.
            </p>
          </section>
        </div>

        <section className="block">
          <h2>Häufige Fragen zu Beschneidung & Vasektomie (FAQ)</h2>
          <div className="faqGrid">
            <div>
              <h3>Ist der Eingriff schmerzhaft?</h3>
              <p>
                Dank moderner Lokalanästhetika ist der Eingriff selbst schmerzfrei. Nach dem Nachlassen der Betäubung kann es zu einem leichten Ziehen oder Wundschmerz kommen, der sich mit gängigen Schmerzmitteln (wie Paracetamol oder Ibuprofen) für 1–2 Tage zuverlässig kontrollieren lässt.
              </p>
            </div>
            <div>
              <h3>Ab welchem Alter können Kinder beschnitten werden?</h3>
              <p>
                Ambulante Zirkumzisionen führen wir bei Neugeborenen und Säuglingen ebenso wie bei Kindern im Primarschulalter und Jugendlichen durch. Der ideale Zeitpunkt und die Betäubungsmethode werden individuell im Vorab-Gespräch festgelegt.
              </p>
            </div>
            <div>
              <h3>Wie kann ich einen Termin für das Vorgespräch vereinbaren?</h3>
              <p>
                Sie können das Aufklärungsgespräch direkt online über unsere Terminvereinbarung buchen oder unsere urologische Sprechstunde unter <strong>052 551 00 49</strong> anrufen.
              </p>
            </div>
          </div>
        </section>

        <BookingBox title="Persönliche & diskrete Beratung vereinbaren" line="urologie" />

        <p className="smallNote">
          Dieser Informationstext dient der allgemeinen Aufklärung über urologische Eingriffe und ersetzt kein individuelles Aufklärungsgespräch mit dem Operateur. Stand: Oktober 2026.{' '}
          <Link href="/leistungen/urologie" className="textLink">Zur Urologie-Sprechstunde</Link>
        </p>
        <ServicePager slug={service.slug} />
      </div>
    </main>
  );
}
