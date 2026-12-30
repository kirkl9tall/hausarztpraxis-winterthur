import { OPEN_DAYS, OPENING } from '@/data/siteData';
import Today from '@/components/Today';
import ClockDot from '@/components/ClockDot';

const RADIUS = 86;
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const isOpen = (h) => OPENING.some(([from, to]) => h >= parseInt(from, 10) && h < parseInt(to, 10));

/* One block from hour to hour + 1. Twelve is at the top, with a small gap between the blocks. */
const block = (hour) => {
  const point = (h) => {
    const angle = ((h * 30 - 90) * Math.PI) / 180;
    return `${(RADIUS * Math.cos(angle)).toFixed(2)} ${(RADIUS * Math.sin(angle)).toFixed(2)}`;
  };
  return `M${point(hour + 0.06)}A${RADIUS} ${RADIUS} 0 0 1 ${point(hour + 0.94)}`;
};

/* The opening hours as a clock: one block for each hour, the open ones lit. Days and hours are
   also there as text, so nothing depends on the drawing. */
export default function OpeningClock() {
  return (
    <div className="clock">
      <svg viewBox="-100 -100 200 200" aria-hidden="true">
        {HOURS.map((h, i) => (
          <path key={h} d={block(h)} className={isOpen(h) ? 'clockOpen' : undefined} style={{ '--i': i }} />
        ))}
        <ClockDot radius={RADIUS} />
      </svg>
      <div className="clockText">
        <ul role="list">
          {OPEN_DAYS.map((d) => <li key={d.short}><abbr title={d.name}>{d.short}</abbr><Today day={d.day} /></li>)}
        </ul>
        <p>{OPENING.map(([from, to]) => <span key={from}>{from}–{to}</span>)}</p>
      </div>
    </div>
  );
}
