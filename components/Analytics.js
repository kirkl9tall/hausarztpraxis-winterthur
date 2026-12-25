"use client";
import { useEffect, useState } from 'react';
import Script from 'next/script';

export default function Analytics() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoad(true), 3500);
    const onInteract = () => setLoad(true);
    
    window.addEventListener('scroll', onInteract, { passive: true, once: true });
    window.addEventListener('mousemove', onInteract, { passive: true, once: true });
    window.addEventListener('touchstart', onInteract, { passive: true, once: true });
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onInteract);
      window.removeEventListener('mousemove', onInteract);
      window.removeEventListener('touchstart', onInteract);
    };
  }, []);

  if (!load) return null;

  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-QXYVL1R8J2" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-QXYVL1R8J2');
        `}
      </Script>
    </>
  );
}
