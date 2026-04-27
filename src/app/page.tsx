'use client';

import React from 'react';
import Link from 'next/link';
import { useLang } from '@/context/LangContext';

export default function Home() {
  const { t } = useLang();

  return (
    <div className="landing-page">
      <div className="bg-overlay hero-bg"></div>
      {/* Hero Section */}
      <section className="hero flex-center" style={{ 
        minHeight: '100vh', 
        position: 'relative', 
        overflow: 'hidden',
        marginTop: '-80px'
      }}>
        <div className="hero-mesh"></div>
        <div className="hero-visual"></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <span className="glass" style={{ 
              padding: '0.5rem 1.5rem', 
              borderRadius: '100px', 
              fontSize: '0.9rem', 
              fontWeight: 700, 
              color: 'var(--primary)',
              border: '1px solid var(--primary)',
              marginBottom: '2rem',
              display: 'inline-block'
            }}>
              BIO-ELECTROGENIC SYSTEMS
            </span>
          </div>

          <h1 className="animate-slide-up" style={{ 
            fontSize: '5.5rem', 
            fontWeight: 800, 
            marginBottom: '2rem', 
            lineHeight: 1.05,
            animationDelay: '0.2s'
          }}>
            {t.hero.title.split(' ').map((word: string, i: number) => (
              <span key={i} className={i > 4 ? 'text-gradient' : ''}> {word}</span>
            ))}
          </h1>

          <p className="animate-slide-up" style={{ 
            fontSize: '1.4rem', 
            color: 'var(--text-muted)', 
            marginBottom: '3.5rem', 
            maxWidth: '850px', 
            marginInline: 'auto',
            animationDelay: '0.3s'
          }}>
            {t.hero.subtitle}
          </p>

          <div className="animate-slide-up flex-center" style={{ gap: '2rem', animationDelay: '0.4s' }}>
            <Link href="/about" className="btn btn-primary animate-pulse-glow" style={{ fontSize: '1.2rem' }}>
              {t.hero.learnMore} ➜
            </Link>
            <Link href="/register" className="btn btn-outline" style={{ fontSize: '1.2rem' }}>
              {t.hero.start}
            </Link>
          </div>
        </div>

        {/* Floating Background Shapes */}
        <div className="animate-float" style={{ position: 'absolute', top: '20%', left: '10%', width: '100px', height: '100px', background: 'var(--gradient-eco)', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', opacity: 0.2 }}></div>
        <div className="animate-float" style={{ position: 'absolute', bottom: '20%', right: '10%', width: '150px', height: '150px', background: 'var(--secondary)', borderRadius: '50% 50% 20% 80% / 25% 80% 20% 75%', opacity: 0.1, animationDelay: '2s' }}></div>
      </section>

      {/* Quick Info Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {[
              { id: 'eco', icon: '🌱' },
              { id: 'energy', icon: '⚡' },
              { id: 'cycle', icon: '♻️' }
            ].map((feature, i) => (
              <div key={i} className="glass-card animate-slide-up" style={{ textAlign: 'center', animationDelay: `${0.5 + i * 0.1}s` }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }} className="animate-float">{feature.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.features[feature.id].title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{t.features[feature.id].desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section" style={{ position: 'relative' }}>
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1.2fr 0.8fr', alignItems: 'center', gap: '6rem' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: '3.5rem' }}>{t.about.title}</h2>
              <p style={{ fontSize: '1.3rem', marginBottom: '2.5rem', color: 'var(--text-muted)' }}>
                {t.about.desc}
              </p>
              <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '3rem' }}>
                {[t.about.p1, t.about.p2, t.about.p3].map((p, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold' }}>✓</div>
                    <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{p}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline">{t.about.readMore}</button>
            </div>
            <div className="glass-card" style={{ 
              height: '550px', 
              padding: '1rem', 
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
               <div className="animate-float" style={{ 
                 width: '100%', 
                 height: '100%', 
                 background: 'var(--gradient-eco)', 
                 borderRadius: '1.5rem',
                 opacity: 0.3,
                 position: 'absolute'
               }}></div>
               <div style={{ zIndex: 1, fontSize: '10rem' }}>🧬</div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Preview */}
      <section className="section" style={{ background: 'var(--glass-bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 className="section-title" style={{ fontSize: '3.5rem' }}>{t.market.title}</h2>
            <p className="section-subtitle" style={{ fontSize: '1.3rem' }}>{t.market.subtitle}</p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))' }}>
            <div className="glass-card" style={{ display: 'flex', gap: '3rem', padding: '3rem' }}>
              <div style={{ width: '200px', height: '200px', background: 'var(--gradient-eco)', borderRadius: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>📦</div>
              <div>
                <h3 style={{ fontSize: '2rem' }}>{t.market.mini.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', margin: '1rem 0 2rem' }}>{t.market.mini.desc}</p>
                <Link href="/login" className="btn btn-primary" style={{ padding: '0.8rem 2.5rem' }}>{t.market.buy}</Link>
              </div>
            </div>
            <div className="glass-card" style={{ display: 'flex', gap: '3rem', padding: '3rem' }}>
              <div style={{ width: '200px', height: '200px', background: 'var(--secondary)', borderRadius: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>🏭</div>
              <div>
                <h3 style={{ fontSize: '2rem' }}>{t.market.mega.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', margin: '1rem 0 2rem' }}>{t.market.mega.desc}</p>
                <Link href="/login" className="btn btn-primary" style={{ padding: '0.8rem 2.5rem' }}>{t.market.buy}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
