import Link from 'next/link';

export const metadata = {
  title: 'Seite nicht gefunden – Hausarztpraxis Winterthur',
  description: 'Die gesuchte Seite existiert nicht. Zurück zur Startseite der Hausarztpraxis Winterthur.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', 'Source Sans 3', sans-serif",
      background: 'linear-gradient(135deg, #0c1a2e 0%, #142d4c 50%, #0c1a2e 100%)',
      color: 'white',
      padding: '24px',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 520 }}>
        {/* 404 number */}
        <p style={{
          fontSize: 'clamp(80px, 15vw, 140px)',
          fontWeight: 800,
          lineHeight: 1,
          marginBottom: 8,
          background: 'linear-gradient(135deg, #14b8a6, #06b6d4, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.03em',
        }}>
          404
        </p>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(22px, 3vw, 32px)',
          fontWeight: 700,
          marginBottom: 16,
          lineHeight: 1.3,
        }}>
          Seite nicht gefunden
        </h1>

        {/* Description */}
        <p style={{
          fontSize: 16,
          lineHeight: 1.75,
          color: 'rgba(255,255,255,0.7)',
          marginBottom: 40,
          maxWidth: 400,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}>
          Die Seite, die Sie suchen, existiert nicht oder wurde verschoben.
          Bitte besuchen Sie unsere Startseite.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 32px',
              borderRadius: 8,
              background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
              color: 'white',
              fontWeight: 600,
              fontSize: 15,
              textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 20px rgba(20,184,166,0.3)',
            }}
          >
            ← Zur Startseite
          </Link>
          <a
            href="tel:+41522123536"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 32px',
              borderRadius: 8,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'white',
              fontWeight: 600,
              fontSize: 15,
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
          >
            📞 Praxis anrufen: 052 212 35 36
          </a>
        </div>
      </div>
    </div>
  );
}
