'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLang } from '@/context/LangContext';

const Header = () => {
  const router = useRouter();
  const { lang, t, toggleLang } = useLang();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem('isLoggedIn') === 'true';
      setIsLoggedIn(auth);
    };

    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    checkAuth();
    window.addEventListener('storage', checkAuth);
    window.addEventListener('authChange', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('authChange', checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    window.dispatchEvent(new Event('authChange'));
    router.push('/');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <header className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      padding: '0.8rem 0',
      transition: 'var(--transition)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div className="logo" style={{
          fontSize: '1.8rem',
          fontWeight: 800,
          letterSpacing: '3px'
        }}>
          <Link href="/">
            <span className="text-gradient">VITAWATT</span>
          </Link>
        </div>

        <nav style={{
          display: 'flex',
          gap: '2rem'
        }}>
          <Link href="/" className="nav-link">{t.nav.home}</Link>
          <Link href="/about" className="nav-link">{t.nav.about}</Link>
          <Link href="/intro" className="nav-link">{t.nav.intro}</Link>
          <Link href="/network" className="nav-link">{t.nav.network}</Link>
        </nav>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.2rem'
        }}>
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="btn-icon" 
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Language Toggle */}
          <button 
            onClick={toggleLang} 
            className="btn-icon" 
            style={{ fontWeight: 800, fontSize: '0.8rem' }}
          >
            {lang}
          </button>

          {isLoggedIn ? (
            <>
              {/* Logout Button */}
              <button 
                onClick={handleLogout} 
                className="btn btn-outline" 
                style={{ padding: '0.5rem 1.5rem', borderRadius: '12px' }}
              >
                {t.nav.logout}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline" style={{ padding: '0.5rem 1.5rem', borderRadius: '12px' }}>{t.nav.login}</Link>
              <Link href="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', borderRadius: '12px' }}>{t.nav.register}</Link>
            </>
          )}
        </div>
      </div>
      <style jsx>{`
        .btn-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          color: var(--foreground);
          transition: var(--transition);
          cursor: pointer;
        }
        .btn-icon:hover {
          border-color: var(--primary);
          background: var(--primary-glow);
          transform: translateY(-2px);
        }
      `}</style>
    </header>
  );
};

export default Header;
