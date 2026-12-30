/* Google Analytics events. window.gtag exists only after the visitor has agreed (CookieConsent.js),
   so nothing is sent before that. The event names are the ones Analytics has counted since 2026:
   do not rename them, or the comparison with earlier months is lost. */
export const trackEvent = (eventName, params = {}) => {
  if (typeof window !== 'undefined' && window.gtag) window.gtag('event', eventName, params);
};
