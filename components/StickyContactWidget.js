'use client';
import { Phone, Calendar, Mail } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';
import { SITE } from '@/data/siteData';

export default function StickyContactWidget() {
  return (
    <>
      <style>{`
        /* ── Mobile: full-width bottom bar ── */
        .stickyWidget {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          background: white;
          box-shadow: 0 -4px 20px rgba(0,0,0,0.10);
          z-index: 9990;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-top: 1px solid #e8eef5;
          gap: 8px;
        }

        /* ── Desktop: hidden – floating pill shown instead ── */
        @media (min-width: 1024px) {
          .stickyWidget {
            display: none;
          }
        }

        /* ── Shared button ── */
        .widgetBtn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 12px 8px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.2s ease;
          cursor: pointer;
          border: none;
        }
        .btnPhone {
          background: #f0fdf4;
          color: #166534;
        }
        .btnPhone:hover { background: #dcfce7; }

        .btnTermin {
          background: var(--navy, #1e3a8a);
          color: white;
          box-shadow: 0 4px 12px rgba(30,58,138,0.30);
          animation: pulseTermin 2.2s infinite;
        }
        .btnTermin:hover {
          background: var(--navy-dark, #172554);
          animation: none;
        }

        @keyframes pulseTermin {
          0%   { box-shadow: 0 0 0 0   rgba(30, 58, 138, 0.45); }
          70%  { box-shadow: 0 0 0 11px rgba(30, 58, 138, 0); }
          100% { box-shadow: 0 0 0 0   rgba(30, 58, 138, 0); }
        }

        /* ══════════════════════════════════════
           Desktop floating pill (bottom-right)
           ══════════════════════════════════════ */
        .desktopPill {
          display: none;
        }

        @media (min-width: 1024px) {
          .desktopPill {
            position: fixed;
            bottom: 32px;
            right: 28px;
            z-index: 9990;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 10px;
          }

          .desktopPillBtn {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 13px 22px;
            border-radius: 50px;
            font-family: var(--f-body, system-ui, sans-serif);
            font-weight: 600;
            font-size: 14px;
            text-decoration: none;
            cursor: pointer;
            border: none;
            box-shadow: 0 6px 24px rgba(0,0,0,0.16);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            white-space: nowrap;
          }
          .desktopPillBtn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.20);
          }

          .desktopPillTermin {
            background: var(--navy, #1e3a8a);
            color: white;
            animation: pilsPulse 2.4s infinite;
          }
          .desktopPillTermin:hover { animation: none; }

          .desktopPillPhone {
            background: white;
            color: #166534;
            border: 1.5px solid #bbf7d0;
          }
          .desktopPillPhone:hover { background: #f0fdf4; }

          .desktopPillEmail {
            background: white;
            color: #1e40af;
            border: 1.5px solid #bfdbfe;
          }
          .desktopPillEmail:hover { background: #eff6ff; }

          @keyframes pilsPulse {
            0%   { box-shadow: 0 6px 24px rgba(30,58,138,0.35), 0 0 0 0   rgba(30,58,138,0.4); }
            70%  { box-shadow: 0 6px 24px rgba(30,58,138,0.20), 0 0 0 12px rgba(30,58,138,0); }
            100% { box-shadow: 0 6px 24px rgba(30,58,138,0.35), 0 0 0 0   rgba(30,58,138,0); }
          }
        }
      `}</style>

      {/* ── Mobile bottom bar ── */}
      <div className="stickyWidget">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="widgetBtn btnPhone"
          onClick={() => trackEvent('click_phone_call', { source: 'sticky_mobile' })}
        >
          <Phone size={17} />
          Anrufen
        </a>
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="widgetBtn btnTermin"
          onClick={() => trackEvent('click_book_appointment', { source: 'sticky_mobile' })}
        >
          <Calendar size={17} />
          Termin buchen
        </a>
      </div>

      {/* ── Desktop floating pill ── */}
      <div className="desktopPill">
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="desktopPillBtn desktopPillTermin"
          id="cta-sticky-desktop-termin"
          onClick={() => trackEvent('click_book_appointment', { source: 'sticky_desktop' })}
        >
          <Calendar size={18} />
          Termin vereinbaren
        </a>
        <a
          href={`tel:${SITE.phoneTel}`}
          className="desktopPillBtn desktopPillPhone"
          id="cta-sticky-desktop-phone"
          onClick={() => trackEvent('click_phone_call', { source: 'sticky_desktop' })}
        >
          <Phone size={16} />
          {SITE.phone}
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="desktopPillBtn desktopPillEmail"
          id="cta-sticky-desktop-email"
          onClick={() => trackEvent('click_email', { source: 'sticky_desktop' })}
        >
          <Mail size={16} />
          E-Mail schreiben
        </a>
      </div>
    </>
  );
}
