import { SITE } from '@/data/siteData';
import ContactActions from '@/components/ContactActions';
import OpenDays from '@/components/OpenDays';

export default function BookingBox({ title = 'Termin buchen', line }) {
  return (
    <section className="booking">
      <div>
        <h2>{title}</h2>
        <p>{SITE.address}<br />{SITE.hours}<br />{SITE.closed}<br /><strong>{SITE.hoursNote}</strong></p>
        <ContactActions line={line} area="booking_box" />
      </div>
      <OpenDays />
    </section>
  );
}
