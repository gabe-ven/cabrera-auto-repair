'use client';
import { useEffect, useRef } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';

export default function HeroSection({ onSchedule }: { onSchedule: () => void }) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) bgRef.current.style.transform = `translateY(${window.scrollY * 0.32}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" style={{ position: 'relative', minHeight: 'clamp(520px,72vh,800px)', background: '#0A0A0A', display: 'flex', alignItems: 'center' }}>
      {/* Parallax background — clipped independently so overflow:hidden isn't needed on the section */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <div ref={bgRef} style={{ position: 'absolute', inset: '-18% 0 -18% 0', willChange: 'transform' }}>
          <img
            src="/assets/images/hero-cars.png"
            alt="Cabrera Auto Repair shop in Woodland, CA"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg,rgba(0,0,0,0.86) 0%,rgba(0,0,0,0.6) 55%,rgba(0,0,0,0.3) 100%)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, padding: 'clamp(48px,6vw,80px) clamp(24px,5vw,80px)', width: '100%' }}>
        <div style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <span style={{ color: '#C41E1E', fontSize: 15, letterSpacing: 2 }}>★★★★★</span>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", color: 'rgba(255,255,255,0.65)', fontSize: 12, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase' }}>Highly Rated · Woodland, CA</span>
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 'clamp(48px,7.5vw,96px)', lineHeight: 0.95, color: '#FFFFFF', margin: 0, letterSpacing: '0.01em' }}>
            Honest Auto Repair<br />
            <span style={{ color: '#C41E1E' }}>You Can Trust</span><br />
            in Woodland
          </h1>
          <p style={{ fontFamily: 'Inter,sans-serif', color: 'rgba(255,255,255,0.72)', fontSize: 'clamp(14px,1.4vw,17px)', marginTop: 18, marginBottom: 28, maxWidth: 480, lineHeight: 1.65 }}>
            Locally owned since 2014. Fair prices, reliable repairs, and bilingual service — English &amp; Spanish. All makes and models welcome.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              onClick={onSchedule}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#FFFFFF', color: '#C41E1E', border: 'none', borderRadius: 50, padding: '14px 28px', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 200ms, transform 200ms, box-shadow 200ms', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}
              onMouseEnter={e => { e.currentTarget.style.background='#C41E1E'; e.currentTarget.style.color='#fff'; e.currentTarget.style.transform='translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='#FFFFFF'; e.currentTarget.style.color='#C41E1E'; e.currentTarget.style.transform='translateY(0)'; }}>
              Schedule Service <ArrowUpRight size={16} />
            </button>
            <a href="tel:5306611899" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#ffffff', textDecoration: 'none', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 600, fontSize: 16, letterSpacing: '0.06em', opacity: 0.85 }}>
              <Phone size={15} />(530) 661-1899
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
