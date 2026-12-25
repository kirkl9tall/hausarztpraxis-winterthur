'use client';
import { useEffect } from 'react';
import { trackEvent } from '@/utils/analytics';
import { SITE } from '@/data/siteData';
import { CloseIcon, CalendarIcon, PhoneIcon } from '@/components/Icons';
import Image from 'next/image';

export default function TeamModal({ member, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h); };
  }, [onClose]);

  if (!member) return null;

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modalContent" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
        {/* Header with photo */}
        <div style={{ background: 'linear-gradient(135deg, var(--navy), var(--navy-dark))', padding: '36px 28px', borderRadius: '6px 6px 0 0', textAlign: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '6px 6px 0 0', backgroundImage: 'radial-gradient(rgba(255,255,255,.04) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            {member.photo ? (
              <Image src={member.photo} alt={member.name} width={110} height={110} style={{ borderRadius: '50%', objectFit: 'cover', margin: '0 auto 20px', display: 'block', border: '4px solid rgba(255,255,255,.15)', boxShadow: '0 8px 30px rgba(0,0,0,.3)' }} />
            ) : (
              <div style={{ width: 110, height: 110, borderRadius: '50%', margin: '0 auto 20px', background: 'linear-gradient(135deg, var(--teal-light), var(--teal-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-head)', fontSize: 38, fontWeight: 700, color: 'white', border: '4px solid rgba(255,255,255,.15)' }}>
                {member.initials}
              </div>
            )}
            <h3 style={{ fontFamily: 'var(--f-head)', fontSize: 24, fontWeight: 700, color: 'white', marginBottom: 6 }}>{member.name}</h3>
            <p style={{ fontSize: 14, color: 'var(--green-light)', fontWeight: 500, whiteSpace: 'pre-line' }}>{member.role}</p>
          </div>
        </div>
        <button className="modalClose" onClick={onClose} aria-label="Schliessen" style={{ color: 'white' }}><CloseIcon size={24} /></button>
        {/* Bio */}
        <div style={{ padding: '32px 32px 40px' }}>
          <p style={{ fontSize: 16, lineHeight: 1.85, color: 'var(--text-light)' }}>{member.bio}</p>
          <div style={{ marginTop: 28, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ fontSize: 14, padding: '12px 26px' }} onClick={() => trackEvent('click_book_appointment', { source: 'team_modal' })}><CalendarIcon size={18} /> Termin vereinbaren</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline" style={{ fontSize: 14, padding: '12px 26px' }} onClick={() => trackEvent('click_phone_call', { source: 'team_modal' })}><PhoneIcon size={18} /> Anrufen</a>
          </div>
        </div>
      </div>
    </div>
  );
}
