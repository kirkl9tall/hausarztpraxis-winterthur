/* ══════════════════════════════════════════════════════════
   GA4 Analytics Utility – Hausarztpraxis Winterthur
   Tracks: appointments, calls, emails, service views,
           scroll depth, form submissions
   ══════════════════════════════════════════════════════════ */

/**
 * Fire a GA4 custom event.
 * Falls back to console.warn during development / SSR.
 */
export const trackEvent = (eventName, params = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  } else {
    console.warn(`GA4 Event tracked (not sent): ${eventName}`, params);
  }
};

/**
 * useScrollDepth – React hook that fires GA4 events at 25%, 50%, 75%, 100%.
 * Import and call once in the root page component.
 *
 * Usage:
 *   import { useScrollDepth } from '@/utils/analytics';
 *   // inside your component:
 *   useScrollDepth();
 */
import { useEffect } from 'react';

export function useScrollDepth() {
  useEffect(() => {
    const milestones = [25, 50, 75, 100];
    const fired = new Set();

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (docHeight <= 0) return;

      const pct = Math.round((scrollTop / docHeight) * 100);

      milestones.forEach((m) => {
        if (pct >= m && !fired.has(m)) {
          fired.add(m);
          trackEvent(`scroll_depth_${m}`, {
            scroll_percent: m,
            page_path: window.location.pathname,
          });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
