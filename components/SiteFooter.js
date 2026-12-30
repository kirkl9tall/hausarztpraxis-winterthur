import Image from 'next/image';
import Link from 'next/link';
import { SITE, PHONES, OPEN_DAYS, OPENING, NAV_LINKS, LOCAL_LINKS, FOOTER_PARTNERS } from '@/data/siteData';
import { SERVICE_PAGES } from '@/data/services';
import { TEAM } from '@/data/team';
import SocialLinks from '@/components/SocialLinks';
import FooterGroup from '@/components/FooterGroup';
import { CookieSettingsButton } from '@/components/CookieConsent';
import { PhoneIcon, MailIcon, MapPinIcon } from '@/components/Icons';

const newTab = { target: '_blank', rel: 'noopener noreferrer' };
const WEEK = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const isOpen = (day) => OPEN_DAYS.some((d) => d.short === day);

/* Four contact blocks on the edge between page and footer, then the week, then the links */
export default function SiteFooter() {
  return (
    <footer className="footer" data-area="footer">
      <div className="wrap">
        <div className="footerTiles">
          {Object.values(PHONES).map((p) => (
            <a key={p.line} href={`tel:${p.tel}`}><PhoneIcon size={22} /><span>{p.label}</span> <strong>{p.number}</strong></a>
          ))}
          <a href={SITE.mapsLink} {...newTab}><MapPinIcon size={22} /><span>{SITE.addressCity}</span> <strong>{SITE.addressStreet}</strong></a>
          <a href={`mailto:${SITE.email}`}><MailIcon size={22} /><span>E-Mail</span> <strong>{SITE.email}</strong></a>
        </div>

        <div className="footerMain">
          <div className="footerAbout">
            <Image src="/images/logo-hell.webp" alt={SITE.name} className="footerLogo" width={333} height={61} sizes="333px" />
            <p>Hausarztpraxis mit urologischer und kardiologischer Sprechstunde an der Eichgutstrasse 1 in Winterthur. Sprechstunde nur mit Termin.</p>
            <div className="week" aria-hidden="true">
              {WEEK.map((day) => (
                <div key={day} className={isOpen(day) ? 'weekOpen' : undefined}>
                  <span>{day}</span>
                  {OPENING.map(([from]) => <i key={from} />)}
                </div>
              ))}
            </div>
            <p className="weekText">{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</p>
            <SocialLinks />
          </div>

          <div className="footerLinks">
            <FooterGroup id="footer-leistungen" title="Leistungen">
              {SERVICE_PAGES.map((s) => <Link key={s.slug} href={s.href} className="footerLink">{s.title}</Link>)}
            </FooterGroup>
            <FooterGroup id="footer-navigation" title="Praxis">
              {[...NAV_LINKS, ...LOCAL_LINKS].map((l) => <Link key={l.href} href={l.href} className="footerLink">{l.label}</Link>)}
              {TEAM.map((d) => <Link key={d.slug} href={`/team/${d.slug}`} className="footerLink">{d.name}</Link>)}
            </FooterGroup>
          </div>
        </div>

        <div className="footerPartners">
          <h2 className="footerTitle">Praxen und Partner</h2>
          <div>
            {FOOTER_PARTNERS.map((p) => <a key={p.label} href={p.link} {...newTab} className="footerLink">{p.label}</a>)}
          </div>
          <Image src="/images/labor-team.webp" alt="" width={72} height={64} />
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
