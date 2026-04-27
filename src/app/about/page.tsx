'use client';

import React from 'react';
import { useLang } from '@/context/LangContext';

export default function AboutPage() {
  const { t } = useLang();

  return (
    <div className="section">
      <div className="container">
        <h1 className="section-title animate-slide-up">{t.about.title}</h1>
        <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>{t.about.desc}</p>
        
        <div className="glass-card animate-slide-up" style={{ marginTop: '3rem', animationDelay: '0.2s' }}>
          <div className="grid grid-3">
            <div>
              <h3 className="text-gradient" style={{ marginBottom: '1rem' }}>{t.about.p1}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{t.features.eco.desc}</p>
            </div>
            <div>
              <h3 className="text-gradient" style={{ marginBottom: '1rem' }}>{t.about.p2}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{t.features.energy.desc}</p>
            </div>
            <div>
              <h3 className="text-gradient" style={{ marginBottom: '1rem' }}>{t.about.p3}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{t.features.cycle.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
