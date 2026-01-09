
import React from 'react';
import { IMAGES } from './constants';
import { useLanguage } from '../context/LanguageContext';

const About: React.FC = () => {
    const { t, language } = useLanguage();
    const isArabic = language === 'ar';

    return (
        <section id="about" className="py-20 md:py-32 bg-white dark:bg-background-dark">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <div className="relative order-2 md:order-1">
                        <div className="aspect-[4/5] bg-stone-100 dark:bg-stone-800 overflow-hidden rounded-sm relative z-10 shadow-2xl">
                            <img 
                                src={IMAGES.insta6} 
                                alt="Studio Craftsmanship" 
                                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000"
                            />
                        </div>
                        <div className={`absolute -top-6 -left-6 w-full h-full border border-stone-100 dark:border-stone-800 -z-0 ${isArabic ? '-right-6 -left-auto' : ''}`}></div>
                    </div>

                    <div className="order-1 md:order-2">
                        <span className={`text-[10px] font-bold tracking-[0.4em] text-stone-400 dark:text-stone-500 uppercase mb-6 block ${isArabic ? 'font-arabic' : ''}`}>
                            {t.about.super}
                        </span>
                        <h2 className={`text-4xl md:text-5xl ${isArabic ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-10`}>
                            {t.about.title}
                        </h2>
                        
                        <div className={`space-y-8 text-stone-600 dark:text-stone-400 ${isArabic ? 'font-arabic text-base md:text-lg' : 'font-light text-xl'} leading-relaxed`}>
                            <p className="font-medium text-stone-900 dark:text-stone-200">{t.about.p1}</p>
                            <p>{t.about.p2}</p>
                            <p>{t.about.p3}</p>
                        </div>

                        <div className="mt-16 flex items-center gap-6">
                             <div className="h-px w-16 bg-stone-300 dark:bg-stone-700"></div>
                             <span className={`italic text-stone-800 dark:text-stone-200 text-2xl ${isArabic ? 'font-arabic' : 'font-display'}`}>
                                 {isArabic ? 'استوديو كاغد' : 'Kaghed Studio'}
                             </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
