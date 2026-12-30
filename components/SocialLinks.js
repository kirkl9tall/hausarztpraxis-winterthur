import { SITE } from '@/data/siteData';
import { FacebookIcon, InstagramIcon, GoogleMapsIcon } from '@/components/Icons';

const LINKS = [
  [SITE.facebook, 'Facebook', FacebookIcon],
  [SITE.instagram, 'Instagram', InstagramIcon],
  [SITE.googleBusiness, 'Google', GoogleMapsIcon],
];

export default function SocialLinks() {
  return (
    <div className="social">
      {LINKS.map(([href, label, Icon]) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${label === 'Google' ? SITE.name : 'Praxen Jerumed'}`}><Icon size={20} /></a>
      ))}
    </div>
  );
}
