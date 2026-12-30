import { SITE, phonesFor } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* Booking button and the two phone lines. Each number is a link of its own.
   line: the line that comes first on this page */
export default function ContactActions({ line, area }) {
  return (
    <div className="actions" data-area={area}>
      <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnBook"><CalendarIcon /> Termin buchen</a>
      <div className="phones">
        {phonesFor(line).map((p) => (
          <a key={p.line} href={`tel:${p.tel}`}>
            <PhoneIcon size={18} />
            <span><span>{p.label}</span> <strong>{p.number}</strong></span>
          </a>
        ))}
      </div>
    </div>
  );
}
