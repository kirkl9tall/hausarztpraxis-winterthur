'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* The blocks of a page slide in from the left and the right and meet, like the blocks of the logo.
   What stands on the left comes from the left, what stands on the right from the right; blocks over
   the full width take turns. Everything is visible without this script: it only hides what is still
   below the screen, and it does nothing for visitors who asked for less motion.
   The Longevity section is moved as a whole from here; its own files stay untouched. */
const FROM_LEFT = '.sectionHead, .faq .wrap > h2, .block > h2, .blogAll > h2, .prose:not(.proseSingle) > section > h2, .blockDetails > h3, .prpSectionHeader';
const FROM_RIGHT = '.faqGrid > details, .prose:not(.proseSingle) > section > :not(h2), .prpFilterBar';
const BY_PLACE = [
  '.aboutText', '.aboutPhoto', '.aboutLanguages', '.blockStage', '.cells', '.blockDetails > div > div',
  '.prpCard', '.teamRow > li', '.teamList > li > *', '.tiles > .tile', '.tileLead', '.news',
  '.contactText', '.contactMap', '.partner .wrap > *', '.booking', '.linkList > li', '.doctorLinks > li', '.groupTeamHead', '.groupTeamList > li',
  '.rail', '.pager', '.longevityStrip', '.toc', '.proseSingle > section', '.legal > h2',
  '.footerTiles > *', '.footerAbout', '.footerLinks', '.footerPartners',
].join(', ');

export default function ScrollMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const width = window.innerWidth;
    const distance = Math.min(110, width * 0.1);
    let turn = 0;
    const sideOf = (el, box) => {
      if (el.matches(FROM_LEFT)) return -1;
      if (el.matches(FROM_RIGHT)) return 1;
      const offset = (box.left + box.width / 2) / width - 0.5;
      if (Math.abs(offset) > 0.08) return Math.sign(offset);
      turn += 1;
      return turn % 2 ? -1 : 1;
    };

    const waiting = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target);
        delete target.dataset.waiting;
        target.animate(
          [{ opacity: 0, transform: `translateX(${waiting.get(target) * distance}px)` }, { opacity: 1, transform: 'none' }],
          { duration: 1000, delay: Math.min(i, 5) * 80, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' },
        );
        waiting.delete(target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll(`${FROM_LEFT}, ${FROM_RIGHT}, ${BY_PLACE}`).forEach((el) => {
      const box = el.getBoundingClientRect();
      if (box.top < window.innerHeight || !box.width) return;
      waiting.set(el, sideOf(el, box));
      el.dataset.waiting = '';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((_, el) => delete el.dataset.waiting);
    };
  }, [path]);

  return null;
}
