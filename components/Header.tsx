import React, { useState, useEffect } from 'react';
import { NAVIGATION_LINKS } from './constants';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [currentTab, setCurrentTab] = useState('home');
    const { toggleCart, cartCount } = useCart();
    const { language, setLanguage, t } = useLanguage();

    useEffect(() => {
        // إدارة الثيم
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        }

        // تحديث التبويب النشط بناءً على الرابط
        const updateTab = () => {
            const hash = window.location.hash.replace('#', '') || 'home';
            setCurrentTab(hash);
        };

        window.addEventListener('hashchange', updateTab);
        updateTab();

        return () => window.removeEventListener('hashchange', updateTab);
    }, []);

    const toggleTheme = () => {
        const newDarkMode = !isDarkMode;
        setIsDarkMode(newDarkMode);
        document.documentElement.classList.toggle('dark', newDarkMode);
    };

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'ar' : 'en');
    };

    const handleLinkClick = (hash: string) => {
        window.location.hash = hash;
        setIsMenuOpen(false);
    };

    const handleLogoClick = () => {
        window.location.hash = '';
        setCurrentTab('home');
        setIsMenuOpen(false);
    };

    return (
        <header className="py-6 border-b border-stone-200 dark:border-stone-800 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm z-50 transition-colors duration-300">
            <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors"
                    >
                        <span className="material-icons-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
                    </button>
                </div>

                {/* Desktop Nav */}
                <nav className={`hidden md:flex items-center space-x-8 ${language === 'ar' ? 'space-x-reverse' : ''} text-sm tracking-wider uppercase`}>
                    {NAVIGATION_LINKS.map((link) => {
                        const linkHash = link.href.replace('#', '');
                        const isActive = currentTab === linkHash;
                        
                        return (
                            <button 
                                key={link.name}
                                onClick={() => handleLinkClick(linkHash)}
                                className={`hover:text-stone-900 dark:hover:text-white transition-all duration-300 relative group uppercase ${language === 'ar' ? 'font-arabic font-medium' : 'font-display'} ${isActive ? 'text-stone-900 dark:text-white font-bold' : 'text-stone-700 dark:text-stone-300 font-medium'}`}
                            >
                                {t.nav[link.name as keyof typeof t.nav]}
                                <span className={`absolute -bottom-1 left-0 h-0.5 bg-stone-800 dark:bg-stone-200 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </button>
                        );
                    })}
                </nav>

                {/* Logo */}
                <div 
                    onClick={handleLogoClick}
                    className={`text-3xl ${language === 'ar' ? 'font-arabic font-bold tracking-normal' : 'font-display tracking-[0.2em]'} uppercase text-stone-800 dark:text-stone-100 cursor-pointer transition-all duration-300 min-w-[140px] text-center hover:opacity-70`}
                >
                    {language === 'ar' ? 'كاغد' : 'KAGHED'}
                </div>

                {/* Right Icons */}
                <div className={`flex items-center ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'} gap-2`}>
                    <button 
                        onClick={toggleLanguage}
                        className="p-2 text-xs font-bold text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors w-8 h-8 flex items-center justify-center border border-stone-200 dark:border-stone-700 font-arabic"
                    >
                        {language === 'en' ? 'ع' : 'EN'}
                    </button>

                    <button onClick={toggleTheme} className="p-2 text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors">
                        <span className="material-icons-outlined text-xl">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
                    </button>

                    <button onClick={toggleCart} className="p-2 text-stone-800 dark:text-stone-100 hover:text-stone-900 dark:hover:text-white transition-colors duration-300 relative group">
                        <span className="material-icons-outlined">shopping_bag</span>
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 h-4 w-4 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 text-[10px] flex items-center justify-center rounded-full font-bold animate-pulse">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-background-light dark:bg-background-dark border-b border-stone-200 dark:border-stone-800 animate-fade-in shadow-lg">
                    <nav className="flex flex-col py-4">
                        {NAVIGATION_LINKS.map((link) => {
                            const linkHash = link.href.replace('#', '');
                            const isActive = currentTab === linkHash;
                            return (
                                <button 
                                    key={link.name}
                                    onClick={() => handleLinkClick(linkHash)}
                                    className={`px-6 py-4 text-sm tracking-wider uppercase text-left transition-colors border-b border-stone-100 dark:border-stone-800 last:border-0 ${isActive ? 'text-stone-900 dark:text-white font-bold bg-stone-50 dark:bg-stone-800' : 'text-stone-700 dark:text-stone-200'} ${language === 'ar' ? 'font-arabic text-right' : 'font-display'}`}
                                >
                                    {t.nav[link.name as keyof typeof t.nav]}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;