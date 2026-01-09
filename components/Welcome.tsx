
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Welcome: React.FC = () => {
    const { t, language } = useLanguage();
    const isArabic = language === 'ar';

    const handleCtaClick = (e: React.MouseEvent) => {
        e.preventDefault();
        window.location.hash = 'shop';
    };

    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white dark:bg-background-dark">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-[0.02] dark:opacity-[0.04] flex items-center justify-center">
                <span className={`text-[20vw] font-display select-none ${isArabic ? 'font-arabic' : ''}`}>
                    {isArabic ? 'كاغد' : 'KAGHED'}
                </span>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center">
                    {/* Animated Pre-title */}
                    <div className="mb-6 animate-fade-in opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
                        <span className={`inline-block px-4 py-1 border-y border-stone-100 dark:border-stone-800 text-[9px] uppercase tracking-[0.6em] text-stone-400 dark:text-stone-500 font-bold ${isArabic ? 'font-arabic tracking-normal' : ''}`}>
                            {isArabic ? 'استوديو التصميم الفاخر' : 'THE LUXURY DESIGN STUDIO'}
                        </span>
                    </div>

                    {/* Refined Grand Title - Smaller and Thinner */}
                    <h1 className={`text-4xl md:text-5xl lg:text-6xl ${isArabic ? 'font-arabic font-light' : 'font-display font-light'} text-stone-800 dark:text-stone-100 mb-8 tracking-widest leading-tight opacity-0 animate-fade-in-up`} style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
                        {t.welcome.title}
                    </h1>

                    {/* Poetic Subtitle - Slightly smaller */}
                    <div className="max-w-xl mx-auto mb-14 opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
                        <p className={`text-lg md:text-xl text-stone-400 dark:text-stone-500 leading-relaxed italic ${isArabic ? 'font-arabic font-light not-italic' : 'font-display'}`}>
                            {t.welcome.text}
                        </p>
                    </div>

                    {/* Refined CTA Button - More Minimal */}
                    <button 
                        onClick={handleCtaClick}
                        className={`group relative px-14 py-4 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-[10px] uppercase tracking-[0.5em] font-medium transition-all duration-700 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-100 dark:hover:text-stone-900 opacity-0 animate-fade-in-up ${isArabic ? 'font-arabic tracking-normal' : ''}`}
                        style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}
                    >
                        <span className="relative z-10">{t.welcome.cta}</span>
                    </button>

                    {/* Minimal Scroll Indicator */}
                    <div className="mt-20 flex flex-col items-center gap-3 opacity-20">
                        <div className="w-px h-10 bg-gradient-to-b from-stone-800 to-transparent dark:from-stone-200 animate-pulse"></div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 1.4s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </section>
    );
};

export default Welcome;
