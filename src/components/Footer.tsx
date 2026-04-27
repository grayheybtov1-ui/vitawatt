'use client';

import React from 'react';
import { useLang } from '@/context/LangContext';

const Footer = () => {
  const { lang, t } = useLang();

  return (
    <footer className="section glass" style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', background: 'var(--background)' }}>
      <div className="container">
        <div className="grid grid-3">
          <div>
            <h3 className="text-gradient" style={{ marginBottom: '1.5rem', fontSize: '2rem', fontWeight: 800 }}>VITAWATT</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              {lang === 'AZ' 
                ? 'Tullantını enerjiyə çevirən gələcəyin texnologiyası. Ekoloji təmizlik və enerji müstəqilliyi üçün innovativ həllər.'
                : 'Future technology turning waste into energy. Innovative solutions for environmental cleanliness and energy independence.'}
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>{lang === 'AZ' ? 'Sürətli Keçidlər' : 'Quick Links'}</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              <li>{t.nav.home}</li>
              <li>{t.nav.about}</li>
              <li>{lang === 'AZ' ? 'Məhsullar' : 'Products'}</li>
              <li>{lang === 'AZ' ? 'Əlaqə' : 'Contact'}</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>{lang === 'AZ' ? 'Əlaqə' : 'Contact'}</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              <li>Email: info@vitawatt.com</li>
              <li>Tel: +994 50 123 45 67</li>
              <li>{lang === 'AZ' ? 'Ünvan: Bakı, Azərbaycan' : 'Address: Baku, Azerbaijan'}</li>
            </ul>
          </div>
        </div>
        <div style={{ 
          marginTop: '5rem', 
          textAlign: 'center', 
          color: 'var(--text-muted)', 
          fontSize: '1rem',
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '3rem'
        }}>
          © {new Date().getFullYear()} VITAWATT. {lang === 'AZ' ? 'Bütün hüquqlar qorunur.' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
