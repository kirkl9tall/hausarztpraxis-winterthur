'use client';
import Image from 'next/image';
import { SITE, FOOTER_PARTNERS, FOOTER_SERVICES } from '@/data/siteData';
import { trackEvent } from '@/utils/analytics';
import {
  PhoneIcon, MailIcon, MapPinIcon, StarIcon,
  FacebookIcon, InstagramIcon
} from '@/components/Icons';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footerInner">
        <div className="footerGrid">
          {/* Col 1 – Logo & Partner */}
          <div>
            <div className="footerLogo">
              <Image
                src={SITE.logoUrl}
                alt="Hausarztpraxis Winterthur Logo"
                className="footerLogoImg"
                width={260}
                height={56}
                loading="lazy"
              />
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, maxWidth: 300, marginBottom: 20 }}>
              Ihre moderne Hausarztpraxis, Akutsprechstunde und urologisches Zentrum direkt an der Eichgutstrasse 1 – nur 3 Gehminuten vom Hauptbahnhof Winterthur.
            </p>
            <div style={{ marginTop: 8 }}>
              <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, color: 'rgba(255,255,255,.8)' }}>
                Partner
              </p>
              <a href="https://www.laborteam.ch" target="_blank" rel="noopener noreferrer" aria-label="Partner: Labor Team Webseite besuchen" style={{ display: 'inline-block' }}>
                <Image
                  src="/images/labor-team.webp"
                  alt="Labor Team"
                  width={75}
                  height={50}
                  sizes="75px"
                  style={{ height: 50, width: 'auto', borderRadius: 6, opacity: 0.85, transition: 'opacity .3s' }}
                />
              </a>
            </div>
          </div>

          {/* Col 2 – Navigation */}
          <div>
            <h4>Navigation</h4>
            <a href="/" className="footerLink">Startseite</a>
            <a href="/hausarzt-winterthur" className="footerLink">Hausarzt & Quartiere</a>
            <a href="/leistungen/akutsprechstunde" className="footerLink">Akutsprechstunde & Notfalltermine</a>
            <a href="/leistungen/urologie" className="footerLink">Urologie Winterthur</a>
            <a href="/leistungen/beschneidung-vasektomie" className="footerLink">Beschneidung & Vasektomie</a>
            <a href="/#team" className="footerLink">Ärzte & Team</a>
            <a href="/#contact" className="footerLink">Kontakt & Anfahrt</a>
          </div>

          {/* Col 3 – Leistungen (All crawlable direct links) */}
          <div>
            <h4>Medizinische Leistungen</h4>
            <a href="/leistungen/akutsprechstunde" className="footerLink footerLinkDot"><span className="footerDot" />Akutsprechstunde (nach Termin)</a>
            <a href="/leistungen/urologie" className="footerLink footerLinkDot"><span className="footerDot" />Urologie &amp; Männergesundheit</a>
            <a href="/leistungen/beschneidung-vasektomie" className="footerLink footerLinkDot"><span className="footerDot" />Vasektomie &amp; Beschneidung</a>
            <a href="/leistungen/herzuntersuchung" className="footerLink footerLinkDot"><span className="footerDot" />Herzuntersuchung (EKG)</a>
            <a href="/leistungen/lungenuntersuchungen" className="footerLink footerLinkDot"><span className="footerDot" />Lungenfunktion (Spirometrie)</a>
            <a href="/leistungen/roentgenuntersuchung" className="footerLink footerLinkDot"><span className="footerDot" />Röntgenabklärung &amp; Bildgebung</a>
            <a href="/leistungen/labor" className="footerLink footerLinkDot"><span className="footerDot" />Praxislabor &amp; Schnelltests</a>
            <a href="/leistungen/mineralmangel" className="footerLink footerLinkDot"><span className="footerDot" />Eisenmangel &amp; Infusionen</a>
            <a href="/leistungen/prp-therapie" className="footerLink footerLinkDot"><span className="footerDot" />PRP-Therapie (Eigenblut)</a>
            <a href="/leistungen/fahreignungsabklaerung" className="footerLink footerLinkDot"><span className="footerDot" />Fahreignung Stufe I–III</a>
            <a href="/leistungen/check-ups" className="footerLink footerLinkDot"><span className="footerDot" />Check-ups &amp; Atteste</a>
            <a href="/leistungen/ohrenspuelung" className="footerLink footerLinkDot"><span className="footerDot" />Ohrenspülung</a>
          </div>

          {/* Col 4 – Partner-Praxen */}
          <div>
            <h4>Partner-Netzwerk</h4>
            {FOOTER_PARTNERS.map((p) => (
              <a
                key={p.label}
                href={p.link || '#'}
                className="footerLink"
                target={p.link ? '_blank' : undefined}
                rel={p.link ? 'noopener noreferrer' : undefined}
              >
                {p.label}
              </a>
            ))}
          </div>

          {/* Col 5 – Contact */}
          <div>
            <h4>Kontakt</h4>
            <div className="footerContactItem">
              <MapPinIcon size={18} />
              <span>{SITE.address}</span>
            </div>
            <div className="footerContactItem">
              <PhoneIcon size={18} />
              <a href={`tel:${SITE.phoneTel}`} onClick={() => trackEvent('click_phone_call', { source: 'footer_hausarzt' })}>
                Hausarzt: {SITE.phone}
              </a>
            </div>
            <div className="footerContactItem">
              <PhoneIcon size={18} />
              <a href={`tel:${SITE.phoneTelUro}`} onClick={() => trackEvent('click_phone_call', { source: 'footer_urologie' })}>
                Urologie: {SITE.phoneUro}
              </a>
            </div>
            <div className="footerContactItem">
              <MailIcon size={18} />
              <a href={`mailto:${SITE.email}`} onClick={() => trackEvent('click_email', { source: 'footer' })}>
                {SITE.email}
              </a>
            </div>
            <div className="footerSocial">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            </div>
            <div style={{ marginTop: '20px' }}>
              <a
                href={SITE.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.25)',
                  gap: '8px',
                  padding: '9px 18px',
                  fontSize: '13.5px',
                  borderRadius: '6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
              >
                <span style={{ color: '#f59e0b', display: 'flex' }}><StarIcon size={15} filled /></span> Auf Google bewerten
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar with legal links */}
        <div className="footerBottom">
          <p>&copy; {currentYear} Hausarztpraxis Winterthur. Alle Rechte vorbehalten.</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href={`tel:${SITE.phoneTel}`} style={{ color: 'rgba(255,255,255,.7)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}>
              <PhoneIcon size={13} /> {SITE.phone}
            </a>
            <span style={{ color: 'rgba(255,255,255,.3)' }}>|</span>
            <a href={`tel:${SITE.phoneTelUro}`} style={{ color: 'rgba(255,255,255,.7)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}>
              <PhoneIcon size={13} /> {SITE.phoneUro}
            </a>
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="/impressum" className="footerLegal">Impressum</a>
            <a href="/datenschutz" className="footerLegal">Datenschutz</a>
            <a href="/cookies" className="footerLegal">Cookies</a>
            <span style={{ color: 'rgba(255,255,255,.3)' }}>|</span>
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', textDecoration: 'none' }} title="Jerumed Nexus">Designed by Jerumed Nexus</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

