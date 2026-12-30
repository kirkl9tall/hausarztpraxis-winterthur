import Image from 'next/image';
import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';
import { noBreak } from '@/utils/noBreak';

/* The services as interlocking blocks: one large photo with the name of the group, and the services
   as cells beside it. Pointing at a cell, or reaching it with the keyboard, puts its photo in the
   large frame. This is CSS only (:has in styles/sections.css); without it the first photo stays.
   A service without a page of its own is text without a link; on /leistungen it leads to its text
   further down (details). level: heading level of the groups. */
export default function ServiceBlocks({ level = 3, details }) {
  const Group = `h${level}`;
  const Title = `h${level + 1}`;
  return (
    <div className="blocks">
      {SERVICE_GROUPS.map((group) => (
        <section key={group.title} className="serviceBlock">
          <div className="blockStage">
            {group.services.map((s) => (
              <Image key={s.slug} src={s.img} alt={s.imgAlt} fill loading="lazy" sizes="(max-width: 900px) 92vw, 560px" />
            ))}
            <Group className="blockTitle">{group.title}</Group>
          </div>
          <ul className="cells" role="list">
            {group.services.map((s) => {
              const href = s.href || (details && `#${s.slug}`);
              return (
                <li key={s.slug} className={href ? 'cell cellLink' : 'cell'}>
                  <Title>{href ? <Link href={href}>{s.title}</Link> : s.title}</Title>
                  <p>{noBreak(s.text)}</p>
                  {href && <ArrowRight size={20} aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
          {details && group.services.filter((s) => !s.href).map((s) => (
            <div key={s.slug} id={s.slug} className="blockDetails">{details(s)}</div>
          ))}
        </section>
      ))}
    </div>
  );
}
