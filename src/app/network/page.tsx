'use client';

import React from 'react';
import { useLang } from '@/context/LangContext';

export default function NetworkPage() {
  const { t } = useLang();

  const stats = [
    { label: t.network.totalEnergy, value: '45.2 MWh', icon: '⚡' },
    { label: t.network.waterTreated, value: '12.8 ML', icon: '💧' },
    { label: t.network.activeModules, value: '1,240+', icon: '📦' },
    { label: t.network.co2Saved, value: '8.4 Ton', icon: '🌍' }
  ];

  return (
    <div className="section">
      <div className="bg-overlay tech-bg"></div>
      <div className="container">
        <h1 className="section-title animate-slide-up">{t.network.title}</h1>
        <p className="section-subtitle animate-slide-up" style={{ animationDelay: '0.1s' }}>{t.network.subtitle}</p>

        <div className="grid animate-slide-up" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginTop: '3rem', animationDelay: '0.2s' }}>
          {stats.map((s, i) => (
            <div key={i} className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }} className="animate-float">{s.icon}</div>
              <div style={{ fontSize: '2.2rem', fontWeight: 800 }} className="text-gradient">{s.value}</div>
              <div style={{ color: 'var(--text-muted)', fontWeight: 600, marginTop: '0.5rem' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="glass-card animate-slide-up" style={{ marginTop: '4rem', height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center', animationDelay: '0.3s' }}>
           <div style={{ textAlign: 'center', width: '100%' }}>
             <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{t.network.mapTitle}</h3>
             <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{t.network.mapLoading}</p>
             <div style={{ width: '80%', height: '12px', background: 'var(--glass-bg)', borderRadius: '100px', margin: '0 auto', overflow: 'hidden' }}>
               <div style={{ width: '65%', height: '100%', background: 'var(--gradient-eco)', boxShadow: '0 0 15px var(--primary-glow)' }}></div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
