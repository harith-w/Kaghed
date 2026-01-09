
import React, { useState, useEffect } from 'react';

// Providers
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';

// Components
import Header from './components/Header';
import HeroGrid from './components/HeroGrid';
import Welcome from './components/Welcome';
import Services from './components/Services';
import Shop from './components/Shop';
import CustomDesign from './components/CustomDesign';
import About from './components/About';
import Contact from './components/Contact';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { useLanguage } from './context/LanguageContext';

const PhilosophySnippet: React.FC = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  return (
    <div className="py-24 bg-stone-50 dark:bg-stone-900/30">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="w-12 h-px bg-stone-300 dark:bg-stone-700 mx-auto mb-10"></div>
        <h3 className={`text-2xl md:text-4xl ${isArabic ? 'font-arabic font-bold' : 'font-display italic'} text-stone-800 dark:text-stone-100 leading-relaxed`}>
          {isArabic 
            ? "نحن لا نصنع مجرد ورق، نحن نخلد المشاعر في تفاصيل ملموسة لتبقى ذكرى لا تمحى." 
            : "We don't just create paper; we immortalize emotions in tactile details that remain as indelible memories."}
        </h3>
        <div className="w-12 h-px bg-stone-300 dark:bg-stone-700 mx-auto mt-10"></div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('welcome');

  useEffect(() => {
    const handleNavigation = () => {
      const hash = window.location.hash.replace('#', '') || 'welcome';
      setActiveTab(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleNavigation);
    handleNavigation();

    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  return (
    <LanguageProvider>
      <CartProvider>
        <div className="min-h-screen bg-stone-50 dark:bg-stone-900 transition-colors duration-300 selection:bg-stone-200 dark:selection:bg-stone-700">
          <div className="flex flex-col min-h-screen">
            <Header /> 
            <CartDrawer />
            
            <main className="flex-grow">
              <div key={activeTab} className="animate-fade-in transition-opacity duration-500">
                {activeTab === 'welcome' && (
                  <div className="space-y-0">
                    <Welcome />
                    <HeroGrid />
                    <PhilosophySnippet />
                    <InstagramFeed />
                  </div>
                )}
                {activeTab === 'shop' && <Shop />}
                {activeTab === 'custom-design' && <CustomDesign />}
                {activeTab === 'services' && <Services />}
                {activeTab === 'about' && <About />}
                {activeTab === 'contact' && <Contact />}
              </div>
            </main>

            <Footer />
          </div>
        </div>
      </CartProvider>
    </LanguageProvider>
  );
};

export default App;
