import { SITE, PHONES } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* Phones only: both lines and the booking, always in reach */
export default function StickyMobileCTA() {
  return (
    <nav className="stickyCta" aria-label="Termin und Telefon" data-area="mobile_sticky">
      {Object.values(PHONES).map((p) => (
        <a key={p.line} href={`tel:${p.tel}`} aria-label={`${p.label} anrufen: ${p.number}`}><PhoneIcon size={18} /> {p.label}</a>
      ))}
      <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="stickyBook"><CalendarIcon size={18} /> Termin</a>
    </nav>
  );
}
