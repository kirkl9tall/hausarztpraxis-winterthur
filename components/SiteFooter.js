import Image from 'next/image';
import Link from 'next/link';
import { SITE, PHONES, NAV_LINKS, LOCAL_LINKS, FOOTER_PARTNERS } from '@/data/siteData';
import { SERVICE_PAGES } from '@/data/services';
import { TEAM } from '@/data/team';
import FooterGroup from '@/components/FooterGroup';
import { CookieSettingsButton } from '@/components/CookieConsent';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from '@/components/Icons';

/* No Facebook or Instagram: the practice has not named its accounts yet */
const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export default function SiteFooter() {
  return (
    <footer className="footer" data-area="footer">
      <div className="wrap">
        <div className="footerGrid">
          <div>
            <Image src="/images/logo-hell.webp" alt={SITE.name} className="footerLogo" width={333} height={61} sizes="333px" />
            <p className="footerText">Hausarztpraxis mit urologischer und kardiologischer Sprechstunde an der Eichgutstrasse 1 in Winterthur. Sprechstunde nur mit Termin.</p>
            <a href="https://www.laborteam.ch/" {...newTab} className="footerPartnerLogo" aria-label="Partner: Labor Team">
              <Image src="/images/labor-team.webp" alt="" width={96} height={86} />
            </a>
          </div>

          <FooterGroup id="footer-navigation" title="Navigation">
            {[...NAV_LINKS, ...LOCAL_LINKS].map((l) => <Link key={l.href} href={l.href} className="footerLink">{l.label}</Link>)}
          </FooterGroup>

          <FooterGroup id="footer-leistungen" title="Leistungen">
            {SERVICE_PAGES.map((s) => <Link key={s.slug} href={s.href} className="footerLink">{s.title}</Link>)}
          </FooterGroup>

          <FooterGroup id="footer-team" title="Ärzte & Partner">
            {TEAM.map((d) => <Link key={d.slug} href={`/team/${d.slug}`} className="footerLink">{d.name}</Link>)}
            {FOOTER_PARTNERS.map((p) => <a key={p.label} href={p.link} {...newTab} className="footerLink">{p.label}</a>)}
          </FooterGroup>

          <div>
            <h2 className="footerTitle">Kontakt</h2>
            {Object.values(PHONES).map((p) => (
              <div key={p.line} className="footerContact"><PhoneIcon size={18} /><a href={`tel:${p.tel}`}>{p.label} {p.number}</a></div>
            ))}
            <div className="footerContact"><MailIcon size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div className="footerContact"><MapPinIcon size={18} /><a href={SITE.mapsLink} {...newTab}>{SITE.address}</a></div>
            <div className="footerContact"><ClockIcon size={18} /><span>{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</span></div>
          </div>
        </div>

        <div className="footerBottom">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.</p>
          <div>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/cookies">Cookies</Link>
            <CookieSettingsButton />
            <a href="https://jerumed-nexus.ch" {...newTab}>Designed by Jerumed Nexus</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
