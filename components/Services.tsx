import React from 'react';
import { DETAILED_SERVICES } from './constants';
import { useLanguage } from '../context/LanguageContext';

const Services: React.FC = () => {
    const { t, language } = useLanguage();

    return (
        <section id="services" className="py-16 md:py-24 border-t border-stone-200 dark:border-stone-800 relative bg-stone-50 dark:bg-stone-900/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-stone-50 dark:bg-stone-900 rotate-45 border-l border-t border-stone-200 dark:border-stone-800"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className={`text-xs font-bold tracking-[0.3em] text-stone-400 dark:text-stone-500 uppercase mb-4 block ${language === 'ar' ? 'font-arabic' : ''}`}>
                        {t.services.super}
                    </span>
                    <h2 className={`text-4xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-6`}>
                        {t.services.title}
                    </h2>
                    <div className="h-px w-24 bg-stone-300 dark:bg-stone-700 mx-auto mb-8"></div>
                    <p className={`text-stone-600 dark:text-stone-400 leading-relaxed text-lg ${language === 'ar' ? 'font-arabic' : 'font-light'}`}>
                        {t.services.intro}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {DETAILED_SERVICES.map((service, index) => (
                        <div key={index} className="bg-white dark:bg-stone-800 p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300 border border-stone-100 dark:border-stone-700/50">
                            <div className="w-16 h-16 mx-auto bg-stone-50 dark:bg-stone-700 rounded-full flex items-center justify-center mb-6 text-stone-700 dark:text-stone-200">
                                <span className="material-icons-outlined text-2xl">{service.icon}</span>
                            </div>
                            <h3 className={`text-xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-4`}>
                                {language === 'ar' ? service.titleAr : service.title}
                            </h3>
                            <p className={`text-sm text-stone-600 dark:text-stone-300 leading-relaxed ${language === 'ar' ? 'font-arabic' : 'font-light'}`}>
                                {language === 'ar' ? service.descriptionAr : service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;