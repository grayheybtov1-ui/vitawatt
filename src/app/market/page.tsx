'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLang } from '@/context/LangContext';

const products = [
  { id: 'mini', price: 1200 },
  { id: 'mega', price: 5500 }
];

export default function MarketPage() {
  const { t } = useLang();
  const [cart, setCart] = useState<any[]>([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (product: any) => {
    const pInfo = product.id === 'mini' ? t.market.mini : t.market.mega;
    setCart([...cart, { ...product, ...pInfo }]);
  };

  return (
    <div className="section" style={{ paddingBottom: '150px' }}>
      <div className="bg-overlay market-bg"></div>
      <div className="container">
        <div style={{ marginBottom: '4rem' }}>
          <h1 className="section-title animate-slide-up" style={{ textAlign: 'left', margin: 0 }}>{t.market.title}</h1>
          <p className="animate-slide-up" style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>{t.market.subtitle}</p>
        </div>

        <div className="grid grid-3">
          {products.map((p, i) => (
            <div key={p.id} className="glass-card animate-slide-up" style={{ display: 'flex', flexDirection: 'column', animationDelay: `${i * 0.1}s` }}>
              <div style={{ 
                height: '250px', 
                background: p.id === 'mini' ? 'var(--gradient-eco)' : 'var(--secondary)', 
                borderRadius: '1.5rem', 
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '5rem',
                opacity: 0.8
              }} className="animate-float">
                {p.id === 'mini' ? '📦' : '🏭'}
              </div>
              <h3 style={{ fontSize: '1.8rem' }}>{p.id === 'mini' ? t.market.mini.name : t.market.mega.name}</h3>
              <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem', fontSize: '1.1rem' }}>
                {p.id === 'mini' ? t.market.mini.desc : t.market.mega.desc}
              </p>
              
              <div style={{ marginTop: 'auto' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                   <label style={{ fontSize: '1rem', fontWeight: 600 }}>{t.market.options}:</label>
                   <select style={{ marginTop: '0.5rem' }}>
                     <option>Standart Paket</option>
                     <option>Premium Filtrasiya (+200 AZN)</option>
                     <option>Uzaqdan İdarəetmə (+150 AZN)</option>
                   </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800 }} className="text-gradient">{p.price} AZN</span>
                  <button onClick={() => addToCart(p)} className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
                    {t.market.addToCart}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Why VITAWATT Section */}
        <div style={{ marginTop: '8rem' }}>
          <h2 className="section-title animate-slide-up" style={{ fontSize: '2.5rem', textAlign: 'left' }}>{t.market.why}</h2>
          <div className="grid grid-3" style={{ marginTop: '3rem' }}>
            <div className="glass-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔋</div>
              <h4>{t.market.w1}</h4>
              <p style={{ color: 'var(--text-muted)' }}>{t.market.w1d}</p>
            </div>
            <div className="glass-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💧</div>
              <h4>{t.market.w2}</h4>
              <p style={{ color: 'var(--text-muted)' }}>{t.market.w2d}</p>
            </div>
            <div className="glass-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🛠️</div>
              <h4>{t.market.w3}</h4>
              <p style={{ color: 'var(--text-muted)' }}>{t.market.w3d}</p>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY BOTTOM CART INDICATOR */}
      <div className={`sticky-cart ${cart.length > 0 ? 'visible' : ''} ${scrolled ? 'scrolled' : ''}`}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="cart-icon">🛒</div>
            <div>
              <h4 style={{ margin: 0 }}>{t.market.cart} ({cart.length})</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.7 }}>
                {cart.reduce((sum, item) => sum + item.price, 0)} AZN
              </p>
            </div>
          </div>
          <Link href="/checkout" className="btn btn-primary" style={{ padding: '0.8rem 3rem' }}>
            {t.checkout.pay} ➔
          </Link>
        </div>
      </div>

      <style jsx>{`
        .sticky-cart {
          position: fixed;
          bottom: -100px;
          left: 0;
          width: 100%;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-top: 1px solid var(--primary);
          padding: 1.5rem 0;
          z-index: 1000;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 -20px 40px rgba(0,0,0,0.3);
        }
        .sticky-cart.visible {
          bottom: 0;
        }
        .sticky-cart.scrolled {
          background: rgba(46, 204, 113, 0.1);
          border-top-color: var(--secondary);
        }
        .cart-icon {
          width: 50px;
          height: 50px;
          background: var(--gradient-eco);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          box-shadow: 0 0 20px var(--primary-glow);
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
}
