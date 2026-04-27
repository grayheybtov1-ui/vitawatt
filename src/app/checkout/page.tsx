'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLang } from '@/context/LangContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { t, lang } = useLang();
  const [loading, setLoading] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push('/confirmation');
    }, 2000);
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 className="section-title animate-slide-up" style={{ textAlign: 'left' }}>{t.checkout.title}</h1>
        
        <div className="grid animate-slide-up" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
          <div className="glass-card">
            <h3>{t.checkout.cardDetails}</h3>
            <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>{t.checkout.cardNumber}</label>
                <input type="text" placeholder="0000 0000 0000 0000" required />
              </div>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>{t.checkout.expiry}</label>
                  <input type="text" placeholder="MM/YY" required />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>CVV</label>
                  <input type="text" placeholder="123" required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary animate-pulse-glow" style={{ marginTop: '1rem', padding: '1rem' }} disabled={loading}>
                {loading ? t.checkout.processing : t.checkout.pay}
              </button>
            </form>
          </div>

          <div className="glass-card" style={{ height: 'fit-content' }}>
            <h3>{t.checkout.summary}</h3>
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '40px', height: '40px', background: 'var(--primary-glow)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📦</div>
                  <span>Mini Modul x1</span>
                </div>
                <span style={{ fontWeight: 700 }}>1200 AZN</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>{lang === 'AZ' ? 'Çatdırılma' : 'Shipping'}</span>
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{t.checkout.free}</span>
              </div>
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 800 }}>
                <span>{t.checkout.total}</span>
                <span className="text-gradient">1200 AZN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
