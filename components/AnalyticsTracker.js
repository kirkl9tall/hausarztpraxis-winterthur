'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { PHONES } from '@/data/siteData';
import { trackEvent } from '@/utils/analytics';

const LINES = Object.values(PHONES);
const DEPTHS = [25, 50, 75, 100];

/* The only place that sends clicks and scroll depth, so no click is counted twice */
export default function AnalyticsTracker() {
  const path = usePathname();

  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.('a[href]');
      if (!link) return;
      const { href } = link;
      const source = link.closest('[data-area]')?.dataset.area || 'page';
      if (href.startsWith('tel:')) {
        const line = LINES.find((p) => href === `tel:${p.tel}`)?.line || 'aerztefon';
        trackEvent('click_phone_call', { phone_line: line, source });
      } else if (href.startsWith('mailto:')) {
        trackEvent('click_email', { source });
      } else if (href.includes('app.arzt-direkt.de') && !link.closest('.prpLongevitySection, .modalOverlay')) {
        /* The Longevity section and its window send their own event */
        trackEvent('click_book_appointment', { source });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (path === '/leistungen/urologie') trackEvent('urologie_service_view', { page_path: path });

    const sent = new Set();
    const onScroll = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      if (scrollHeight <= clientHeight) return;
      const percent = Math.round((window.scrollY / (scrollHeight - clientHeight)) * 100);
      DEPTHS.filter((d) => percent >= d && !sent.has(d)).forEach((d) => {
        sent.add(d);
        trackEvent(`scroll_depth_${d}`, { scroll_percent: d, page_path: path });
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  return null;
}
