'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLang } from '@/context/LangContext';

export default function RegisterPage() {
  const router = useRouter();
  const { lang, t } = useLang();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    window.dispatchEvent(new Event('authChange'));
    router.push('/market');
  };

  return (
    <div className="section flex-center" style={{ minHeight: '90vh', position: 'relative', overflow: 'hidden' }}>
      <div className="hero-visual" style={{ opacity: 0.2 }}></div>
      
      <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '500px', padding: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{t.nav.register}</h2>
          <p style={{ color: 'var(--text-muted)' }}>{lang === 'AZ' ? 'Bizə qoşulun!' : 'Join us today!'}</p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <label style={{ fontWeight: 600 }}>{lang === 'AZ' ? 'Ad və Soyad' : 'Full Name'}</label>
            <input type="text" required placeholder="John Doe" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <label style={{ fontWeight: 600 }}>Email</label>
            <input type="email" required placeholder="example@vitawatt.com" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <label style={{ fontWeight: 600 }}>{lang === 'AZ' ? 'Şifrə' : 'Password'}</label>
            <input type="password" required placeholder="••••••••" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
            <input type="checkbox" required style={{ width: '20px', height: '20px' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              {lang === 'AZ' ? 'Qaydalar və şərtlərlə razıyam' : 'I agree to the terms and conditions'}
            </span>
          </div>
          <button type="submit" className="btn btn-primary animate-pulse-glow" style={{ marginTop: '1rem', borderRadius: '1rem' }}>
            {t.nav.register}
          </button>
        </form>

        <p style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {lang === 'AZ' ? 'Artıq hesabınız var?' : 'Already have an account?'} <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>{t.nav.login}</Link>
        </p>
      </div>
    </div>
  );
}
