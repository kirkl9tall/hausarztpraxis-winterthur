import Link from 'next/link';
import { SITE } from '@/data/siteData';

export const metadata = {
  title: `Seite nicht gefunden | ${SITE.name}`,
  description: 'Diese Adresse gibt es auf unserer Website nicht oder nicht mehr.',
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="wrap notFound">
        <h1>Seite nicht gefunden</h1>
        <p>Diese Adresse gibt es auf unserer Website nicht oder nicht mehr.</p>
        <div className="btnRow">
          <Link href="/" className="btn btnPrimary">Startseite</Link>
          <Link href="/leistungen" className="btn btnOutline">Leistungen</Link>
          <Link href="/#contact" className="btn btnOutline">Kontakt</Link>
        </div>
      </div>
    </main>
  );
}
