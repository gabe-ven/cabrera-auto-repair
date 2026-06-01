'use client';
import { MapPin, Clock, Phone, CreditCard } from 'lucide-react';

const iconBox: React.CSSProperties = {
  width: 46, height: 46, borderRadius: '50%', background: '#C41E1E',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
};
const colLabel: React.CSSProperties = {
  fontFamily: "'Barlow Condensed',sans-serif", color: '#ffffff',
  fontSize: 11, fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', marginBottom: 3,
};
const colVal: React.CSSProperties = {
  fontFamily: "'Barlow Condensed',sans-serif", color: 'rgba(255,255,255,0.75)',
  fontSize: 14, fontWeight: 500, lineHeight: 1.4,
};

export default function InfoBar() {
  return (
    <div style={{ background: '#1C1C1C', padding: '0 clamp(24px,5vw,60px)' }}>
      <div className="info-bar-grid" style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderRadius: 10, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 'clamp(18px,3vw,28px) clamp(16px,2.5vw,28px)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={iconBox}><MapPin size={20} color="#fff" /></div>
          <div><div style={colLabel}>Address</div><div style={colVal}>1123 E Street<br />Woodland, CA 95776</div></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 'clamp(18px,3vw,28px) clamp(16px,2.5vw,28px)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={iconBox}><Clock size={20} color="#fff" /></div>
          <div><div style={colLabel}>Shop Hours</div><div style={colVal}>Mon–Sat: 9:00am–6:00pm<br />Sunday: Closed</div></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 'clamp(18px,3vw,28px) clamp(16px,2.5vw,28px)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={iconBox}><Phone size={20} color="#fff" /></div>
          <div>
            <div style={colLabel}>Give Us a Call</div>
            <a href="tel:5306611899" style={{ ...colVal, textDecoration: 'none', display: 'block', color: '#ffffff', fontWeight: 700, fontSize: 16 }}>(530) 661-1899</a>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 'clamp(18px,3vw,28px) clamp(16px,2.5vw,28px)' }}>
          <div style={iconBox}><CreditCard size={20} color="#fff" /></div>
          <div>
            <div style={colLabel}>Payment</div>
            <div style={colVal}>Credit Cards Accepted<br />Se Habla Español</div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:767px){.info-bar-grid{grid-template-columns:1fr 1fr!important}}`}</style>
    </div>
  );
}
