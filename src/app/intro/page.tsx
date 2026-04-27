'use client';

import React from 'react';
import { useLang } from '@/context/LangContext';

export default function IntroPage() {
  const { t } = useLang();

  return (
    <div className="section">
      <div className="bg-overlay tech-bg"></div>
      <div className="container">
        <h1 className="section-title animate-slide-up">{t.intro.title}</h1>
        <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>{t.intro.subtitle}</p>

        <div className="grid animate-slide-up" style={{ gridTemplateColumns: '1fr', gap: '3rem', animationDelay: '0.2s' }}>
          <div className="glass-card" style={{ height: '450px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(45deg, #1e3a8a, #2ECC71)', position: 'relative', overflow: 'hidden' }}>
             <div style={{ textAlign: 'center', zIndex: 1 }}>
               <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{t.intro.video}</h2>
               <button className="btn btn-primary animate-pulse-glow" style={{ borderRadius: '50%', width: '80px', height: '80px', fontSize: '1.5rem' }}>▶</button>
             </div>
             <div className="hero-mesh"></div>
          </div>

          <div className="grid grid-3">
             <div className="glass-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
               <h4 className="text-gradient">1. {t.intro.f1}</h4>
               <p style={{ color: 'var(--text-muted)' }}>{t.intro.f1d}</p>
             </div>
             <div className="glass-card animate-slide-up" style={{ animationDelay: '0.4s' }}>
               <h4 className="text-gradient">2. {t.intro.f2}</h4>
               <p style={{ color: 'var(--text-muted)' }}>{t.intro.f2d}</p>
             </div>
             <div className="glass-card animate-slide-up" style={{ animationDelay: '0.5s' }}>
               <h4 className="text-gradient">3. {t.intro.f3}</h4>
               <p style={{ color: 'var(--text-muted)' }}>{t.intro.f3d}</p>
               </div>
          </div>
        </div>
      </div>
    </div>
  );
}
