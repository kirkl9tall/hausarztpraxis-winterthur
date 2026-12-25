'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { SITE, NAV_LINKS } from '@/data/siteData';
import { trackEvent } from '@/utils/analytics';
import {
  MapPinIcon, ClockIcon, CloseIcon, MenuIcon,
  FacebookIcon, InstagramIcon, GoogleIcon
} from '@/components/Icons';

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.currentTarget?.blur?.();
    setMenuOpen(false);
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/' || window.location.pathname === '') {
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
    }
  };

  return (
    <header
      role="banner"
      className={`siteHeader ${scrolled ? 'headerScrolled' : ''}`}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 9999,
        width: '100%',
        background: 'transparent',
      }}
    >
      {/* ══════════ TOP BAR ══════════ */}
      <div className={`topBar ${scrolled ? 'topBarHidden' : ''}`}>
        <div className="topBarInner">
          <div className="topBarLeft">
            <span className="topBarItem"><ClockIcon size={16} /> {SITE.hours}</span>
            <span className="topBarItem"><MapPinIcon size={16} /> {SITE.address}</span>
          </div>
          <div className="topBarSocial">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Bewertung"><GoogleIcon /></a>
          </div>
        </div>
      </div>

      {/* ══════════ NAVBAR ══════════ */}
      <nav className={`navbar ${scrolled ? 'navbarScrolled' : ''}`}>
        <div className="navInner">
          <a href="/#hero" className="navLogo" onClick={(e) => handleNavClick(e, 'hero')}>
            <Image
              src={SITE.logoUrl}
              alt="Hausarztpraxis Winterthur"
              className="navLogoImg"
              width={280}
              height={60}
              priority
            />
          </a>
          <div className="navLinks">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`/#${l.id}`}
                className="navLink"
                onClick={(e) => handleNavClick(e, l.id)}
              >
                {l.label}
              </a>
            ))}
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnPrimary"
              style={{ padding: '10px 24px', fontSize: 14 }}
              onClick={(e) => {
                e.currentTarget?.blur?.();
                trackEvent('click_book_appointment', { source: 'nav' });
              }}
            >
              Termin buchen
            </a>
          </div>
          <button
            className="mobileMenuBtn"
            onClick={(e) => {
              e.currentTarget?.blur?.();
              setMenuOpen(!menuOpen);
            }}
            aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobileMenu">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`/#${l.id}`}
                className="mobileMenuItem"
                onClick={(e) => handleNavClick(e, l.id)}
              >
                {l.label}
              </a>
            ))}
            <div style={{ paddingTop: 16 }}>
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btnPrimary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  trackEvent('click_book_appointment', { source: 'nav_mobile' });
                  setMenuOpen(false);
                }}
              >
                Termin buchen
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
