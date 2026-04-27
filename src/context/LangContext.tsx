'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'AZ' | 'EN';

const translations = {
  AZ: {
    nav: {
      home: 'Ana səhifə',
      about: 'Haqqımızda',
      intro: 'Tanıtım',
      network: 'Şəbəkə',
      login: 'Giriş',
      register: 'Qeydiyyat',
      logout: 'Çıxış',
      market: 'Market'
    },
    hero: {
      title: 'Tullantını Enerjiyə Çevirən Gələcəyin Texnologiyası',
      subtitle: 'VITAWATT bio-elektrogenik sistemləri ilə tullantı sularını təmizləyərək həm ekologiyanı qoruyun, həm də yaşıl enerji istehsal edin.',
      learnMore: 'Daha çox öyrən',
      start: 'İndi başla'
    },
    features: {
      eco: { title: 'Ekoloji Təmizləmə', desc: 'Tullantı sularının 95% effektivliklə bioloji təmizlənməsi.' },
      energy: { title: 'Enerji İstehsalı', desc: 'Bakterial proseslər nəticəsində birbaşa elektrik enerjisi.' },
      cycle: { title: 'Resurs Dövranı', desc: 'Tullantıların resursa çevrildiyi tam qapalı dövriyyə.' }
    },
    about: {
      title: 'Layihə Haqqında',
      desc: 'VITAWATT – bioloji tullantıların idarə edilməsi sahəsində inqilabi həlldir. Bizim sistemlər mikroorqanizmlərin metabolik fəaliyyətindən istifadə edərək kimyəvi enerjini birbaşa elektrik enerjisinə çevirir.',
      p1: 'Yüksək səmərəlilik və aşağı texniki xidmət',
      p2: 'CO2 emissiyasının minimuma endirilməsi',
      p3: 'Modul tipli quraşdırılma imkanı',
      readMore: 'Ətraflı oxu'
    },
    intro: {
      title: 'Tanıtım',
      subtitle: 'VITAWATT bio-elektrogenik sisteminin interaktiv təqdimatı',
      video: 'VİDEO TƏQDİMAT',
      f1: 'Enerji Analizi',
      f1d: 'Məhsulun enerji istehsal potensialını vizual olaraq izləyin.',
      f2: 'Quraşdırılma',
      f2d: 'Sistemin necə asan quraşdırıldığını addım-addım görün.',
      f3: 'Təsir Hesablayıcı',
      f3d: 'Ekoloji ayaq izinizi nə qədər azaltdığınızı hesablayın.'
    },
    network: {
      title: 'Şəbəkə',
      subtitle: 'Real vaxt rejimində qlobal təsirimiz',
      totalEnergy: 'Ümumi Enerji',
      waterTreated: 'Təmizlənmiş Su',
      activeModules: 'Aktiv Modullar',
      co2Saved: 'CO2 Qənaəti',
      mapTitle: 'Aktiv Şəbəkə Xəritəsi',
      mapLoading: 'Xəritə yüklənilir...'
    },
    market: {
      title: 'VITAWATT Market',
      subtitle: 'Sizin üçün uyğun olan VITAWATT modulunu seçin',
      buy: 'İndi Al',
      addToCart: 'Səbətə at',
      cart: 'Səbət',
      options: 'Avadanlıq seçimi',
      mini: { name: 'Mini Modul', desc: 'Fərdi evlər və kiçik təsərrüfatlar üçün ideal həll.' },
      mega: { name: 'Mega Modul', desc: 'Sənaye müəssisələri və şəhər infrastrukturu üçün.' },
      why: 'Niyə VITAWATT modulları?',
      w1: 'Davamlı Enerji',
      w1d: '7/24 fasiləsiz enerji istehsalı.',
      w2: 'Su Təmizləmə',
      w2d: 'Tullantı sularının təkrar istifadəsi.',
      w3: 'Asan Quraşdırılma',
      w3d: 'Plug & Play sistemi ilə sürətli işə düşmə.'
    },
    checkout: {
      title: 'Ödəniş',
      cardDetails: 'Kart Məlumatları',
      cardNumber: 'Kartın Nömrəsi',
      expiry: 'Son Tarix',
      pay: 'Ödəniş Et',
      summary: 'Sifariş Xülasəsi',
      total: 'Cəmi',
      processing: 'İşlənilir...',
      free: 'Pulsuz'
    },
    confirmation: {
      title: 'Sifarişiniz Uğurla Tamamlandı!',
      subtitle: 'Təşəkkür edirik! Sifarişiniz qəbul edildi. Tezliklə mütəxəssislərimiz sizinlə əlaqə saxlayacaq.',
      orderNumber: 'Sifariş nömrəsi',
      backHome: 'Ana səhifəyə qayıt'
    }
  },
  EN: {
    nav: {
      home: 'Home',
      about: 'About',
      intro: 'Intro',
      network: 'Network',
      login: 'Sign In',
      register: 'Register',
      logout: 'Logout',
      market: 'Market'
    },
    hero: {
      title: 'Future Tech Turning Waste into Energy',
      subtitle: 'Protect the environment and generate green energy by treating wastewater with VITAWATT bio-electrogenic systems.',
      learnMore: 'Learn More',
      start: 'Start Now'
    },
    features: {
      eco: { title: 'Ecological Cleaning', desc: 'Biological treatment of wastewater with 95% efficiency.' },
      energy: { title: 'Energy Production', desc: 'Direct electrical energy as a result of bacterial processes.' },
      cycle: { title: 'Resource Cycle', desc: 'Full closed loop where waste is turned into resources.' }
    },
    about: {
      title: 'About the Project',
      desc: 'VITAWATT is a revolutionary solution in biological waste management. Our systems convert chemical energy directly into electricity using the metabolic activity of microorganisms.',
      p1: 'High efficiency and low maintenance',
      p2: 'Minimizing CO2 emissions',
      p3: 'Modular installation options',
      readMore: 'Read More'
    },
    intro: {
      title: 'Introduction',
      subtitle: 'Interactive presentation of the VITAWATT bio-electrogenic system',
      video: 'VIDEO PRESENTATION',
      f1: 'Energy Analysis',
      f1d: 'Visually monitor the energy production potential of the product.',
      f2: 'Installation',
      f2d: 'See how easily the system is installed step-by-step.',
      f3: 'Impact Calculator',
      f3d: 'Calculate how much you have reduced your environmental footprint.'
    },
    network: {
      title: 'Network',
      subtitle: 'Our global impact in real-time',
      totalEnergy: 'Total Energy',
      waterTreated: 'Water Treated',
      activeModules: 'Active Modules',
      co2Saved: 'CO2 Saved',
      mapTitle: 'Active Network Map',
      mapLoading: 'Map loading...'
    },
    market: {
      title: 'VITAWATT Market',
      subtitle: 'Choose the VITAWATT module that suits you',
      buy: 'Buy Now',
      addToCart: 'Add to Cart',
      cart: 'Cart',
      options: 'Equipment Selection',
      mini: { name: 'Mini Module', desc: 'Ideal solution for individual homes and small farms.' },
      mega: { name: 'Mega Module', desc: 'For industrial enterprises and urban infrastructure.' },
      why: 'Why VITAWATT modules?',
      w1: 'Sustainable Energy',
      w1d: '24/7 continuous energy production.',
      w2: 'Water Treatment',
      w2d: 'Reuse of wastewater.',
      w3: 'Easy Installation',
      w3d: 'Fast startup with Plug & Play system.'
    },
    checkout: {
      title: 'Checkout',
      cardDetails: 'Card Details',
      cardNumber: 'Card Number',
      expiry: 'Expiry Date',
      pay: 'Pay Now',
      summary: 'Order Summary',
      total: 'Total',
      processing: 'Processing...',
      free: 'Free'
    },
    confirmation: {
      title: 'Order Completed Successfully!',
      subtitle: 'Thank you! Your order has been received. Our specialists will contact you shortly.',
      orderNumber: 'Order Number',
      backHome: 'Back to Home'
    }
  }
};

interface LangContextType {
  lang: Language;
  t: any;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export const LangProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Language>('AZ');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as Language;
    if (savedLang) setLang(savedLang);
  }, []);

  const toggleLang = () => {
    const newLang = lang === 'AZ' ? 'EN' : 'AZ';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error('useLang must be used within LangProvider');
  return context;
};
