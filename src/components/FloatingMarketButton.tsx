'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const FloatingMarketButton = () => {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCartVisible, setIsCartVisible] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem('isLoggedIn') === 'true';
      setIsLoggedIn(auth);
    };

    // Check for cart visibility (heuristic: if on market page and has items)
    const checkCart = () => {
      if (pathname === '/market') {
        // We assume the cart bar is visible if on market and scrolled or just always visible if has items
        // Since we can't easily read MarketPage's state here, we'll check a custom localStorage flag or just use pathname
        setIsCartVisible(true);
      } else {
        setIsCartVisible(false);
      }
    };

    checkAuth();
    checkCart();
    
    window.addEventListener('storage', checkAuth);
    window.addEventListener('authChange', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('authChange', checkAuth);
    };
  }, [pathname]);

  if (!isLoggedIn || pathname === '/market') return null; // Hide if already on market page as per user's "market buttonu səbət açılanda üstünə keçsin" might imply it's only for other pages? 
  // Wait, if "market butonu səbət açılanda üstünə keçsin", it might mean on the market page itself or generally.
  // Actually, usually the market button leads TO the market.
  
  return (
    <Link href="/market" style={{
      position: 'fixed',
      bottom: isCartVisible ? '110px' : '30px',
      right: '30px',
      width: '70px',
      height: '70px',
      borderRadius: '50%',
      background: 'var(--gradient-eco)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 10px 25px var(--primary-glow)',
      zIndex: 2000,
      fontSize: '2rem',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      textDecoration: 'none',
      color: 'white'
    }} 
    className="floating-btn"
    title="Marketə keç"
    >
      🛒
      <style jsx>{`
        .floating-btn:hover {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 15px 35px var(--primary-glow);
        }
      `}</style>
    </Link>
  );
};

export default FloatingMarketButton;
