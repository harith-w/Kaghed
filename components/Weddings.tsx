import React from 'react';
import { WEDDING_SUITES, PROCESS_STEPS } from './constants';
import { useLanguage } from '../context/LanguageContext';

const Weddings: React.FC = () => {
    const { t, language } = useLanguage();

    return (
        <section id="weddings" className="py-16 md:py-28 bg-stone-50 dark:bg-stone-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="text-center mb-20 animate-fade-in-up">
                    <span className={`text-xs font-bold tracking-[0.3em] text-stone-400 dark:text-stone-500 uppercase mb-4 block ${language === 'ar' ? 'font-arabic' : ''}`}>
                        {t.weddings.super}
                    </span>
                    <h2 className={`text-4xl md:text-5xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-6`}>
                        {t.weddings.title}
                    </h2>
                    <div className="h-px w-24 bg-stone-300 dark:bg-stone-700 mx-auto mb-8"></div>
                    <p className={`max-w-2xl mx-auto text-stone-600 dark:text-stone-400 leading-relaxed text-lg ${language === 'ar' ? 'font-arabic' : 'font-light'}`}>
                        {t.weddings.intro}
                    </p>
                </div>

                {/* Portfolio Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    {WEDDING_SUITES.map((suite, index) => (
                        <div key={index} className="group relative overflow-hidden bg-white dark:bg-stone-800 shadow-sm hover:shadow-xl transition-all duration-500">
                            <div className="aspect-[4/3] overflow-hidden">
                                <img 
                                    src={suite.image} 
                                    alt={suite.title} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-8 text-center bg-white dark:bg-stone-900 relative z-10 -mt-10 mx-6 shadow-md border border-stone-100 dark:border-stone-800">
                                <h3 className={`text-2xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-2`}>
                                    {language === 'ar' ? suite.titleAr : suite.title}
                                </h3>
                                <p className={`text-stone-600 dark:text-stone-400 text-sm leading-relaxed ${language === 'ar' ? 'font-arabic' : 'font-light'}`}>
                                    {language === 'ar' ? suite.descriptionAr : suite.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Process Section */}
                <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-8 md:p-16 rounded-sm mb-20">
                    <div className="text-center mb-12">
                         <h3 className={`text-2xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-2`}>
                             {t.weddings.processTitle}
                        </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-stone-200 dark:bg-stone-800 -z-0"></div>

                        {PROCESS_STEPS.map((step) => (
                            <div key={step.id} className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center mb-6 shadow-sm">
                                    <span className="material-icons-outlined text-3xl text-stone-600 dark:text-stone-300">{step.icon}</span>
                                </div>
                                <h4 className={`text-xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-2`}>
                                    {language === 'ar' ? step.titleAr : step.title}
                                </h4>
                                <p className={`text-stone-600 dark:text-stone-400 text-sm leading-relaxed ${language === 'ar' ? 'font-arabic' : ''}`}>
                                    {language === 'ar' ? step.descriptionAr : step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                    <a href="#contact" className={`inline-block px-12 py-4 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 text-sm uppercase tracking-[0.2em] hover:bg-stone-700 dark:hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${language === 'ar' ? 'font-arabic tracking-normal' : ''}`}>
                        {t.weddings.cta}
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Weddings;