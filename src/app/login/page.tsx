'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLang } from '@/context/LangContext';

export default function LoginPage() {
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
      
      <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '450px', padding: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{t.nav.login}</h2>
          <p style={{ color: 'var(--text-muted)' }}>{lang === 'AZ' ? 'Xoş gəlmisiniz!' : 'Welcome back!'}</p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <label style={{ fontWeight: 600 }}>Email</label>
            <input 
              type="email" 
              required 
              placeholder="example@vitawatt.com"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label style={{ fontWeight: 600 }}>{lang === 'AZ' ? 'Şifrə' : 'Password'}</label>
              <Link href="#" style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{lang === 'AZ' ? 'Unutmusunuz?' : 'Forgot?'}</Link>
            </div>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary animate-pulse-glow" style={{ marginTop: '1.5rem', borderRadius: '1rem' }}>
            {t.nav.login}
          </button>
        </form>

        <p style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {lang === 'AZ' ? 'Hesabınız yoxdur?' : "Don't have an account?"} <Link href="/register" style={{ color: 'var(--primary)', fontWeight: 700 }}>{t.nav.register}</Link>
        </p>
      </div>
    </div>
  );
}
