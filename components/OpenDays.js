import { OPEN_DAYS, OPENING } from '@/data/siteData';
import Today from '@/components/Today';

/* The three open days as blocks, with the hours below */
export default function OpenDays() {
  return (
    <div className="openDays">
      <ul role="list">
        {OPEN_DAYS.map((d) => (
          <li key={d.short}><abbr title={d.name}>{d.short}</abbr><Today day={d.day} /></li>
        ))}
      </ul>
      <p>{OPENING.map(([from, to]) => <span key={from}>{from}–{to}</span>)}</p>
    </div>
  );
}
