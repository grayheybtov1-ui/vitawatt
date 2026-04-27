'use client';

import React from 'react';
import Link from 'next/link';
import { useLang } from '@/context/LangContext';

export default function ConfirmationPage() {
  const { t } = useLang();

  return (
    <div className="section flex-center" style={{ minHeight: '80vh' }}>
      <div className="glass-card animate-slide-up" style={{ textAlign: 'center', maxWidth: '600px', padding: '4rem' }}>
        <div style={{ fontSize: '6rem', marginBottom: '2rem' }} className="animate-float">✅</div>
        <h1 className="section-title" style={{ fontSize: '2.5rem' }}>{t.confirmation.title}</h1>
        <p className="section-subtitle" style={{ marginBottom: '3rem', fontSize: '1.2rem' }}>
          {t.confirmation.subtitle}
        </p>
        <div style={{ background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '1rem', marginBottom: '3rem', border: '1px dashed var(--primary)' }}>
          <strong style={{ opacity: 0.7 }}>{t.confirmation.orderNumber}:</strong> 
          <span style={{ fontSize: '1.2rem', fontWeight: 800, marginLeft: '1rem' }} className="text-gradient">#VW-99421</span>
        </div>
        <Link href="/" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
          {t.confirmation.backHome}
        </Link>
      </div>
    </div>
  );
}
