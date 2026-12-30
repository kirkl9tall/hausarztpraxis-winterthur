import Link from 'next/link';
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS, SERVICE_PAGES, serviceHref } from '@/data/services';

/* The other services of the same group */
export function ServiceRail({ slug }) {
  const group = SERVICE_GROUPS.find((g) => g.services.some((s) => s.slug === slug));
  return (
    <nav className="rail" aria-label={group.title}>
      <ul role="list">
        {group.services.map((s) => (
          <li key={s.slug}>
            <Link href={serviceHref(s)} aria-current={s.slug === slug ? 'page' : undefined}>{s.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* At the end of a service page: one step back or forward through all pages */
export function ServicePager({ slug }) {
  const n = SERVICE_PAGES.length;
  const i = SERVICE_PAGES.findIndex((s) => s.slug === slug);
  const steps = [
    { service: SERVICE_PAGES[(i - 1 + n) % n], label: 'Vorherige Leistung', Icon: ArrowLeft },
    { service: SERVICE_PAGES[(i + 1) % n], label: 'Nächste Leistung', Icon: ArrowRight },
  ];
  return (
    <nav className="pager" aria-label="Weitere Leistungen durchblättern">
      {steps.map(({ service, label, Icon }) => (
        <Link key={label} href={service.href}>
          <Icon size={24} aria-hidden="true" />
          <span><span>{label}</span><strong>{service.title}</strong></span>
        </Link>
      ))}
    </nav>
  );
}
