import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
    const { t, language } = useLanguage();
    const phone = '07832203300';

    const fontClass = language === 'ar' ? 'font-arabic' : '';

    return (
        <footer className="py-12 md:py-20 text-center text-stone-500 dark:text-stone-400 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div 
                    onClick={() => window.location.hash = ''}
                    className={`text-4xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display tracking-[0.2em]'} uppercase text-stone-800 dark:text-stone-100 mb-8 cursor-pointer hover:opacity-70 transition-opacity`}
                >
                    {language === 'ar' ? 'كاغد' : 'KAGHED'}
                </div>
                
                <div className={`flex justify-center items-center space-x-6 mb-8 text-sm tracking-wide ${fontClass}`}>
                    <a href="https://www.instagram.com/kaghed1" target="_blank" rel="noopener noreferrer" className="hover:text-stone-800 dark:hover:text-white transition-colors duration-300">
                        Instagram
                    </a>
                    <span className="text-stone-300 dark:text-stone-700">•</span>
                    <a href={`tel:${phone}`} className="hover:text-stone-800 dark:hover:text-white transition-colors duration-300 font-sans">
                        {phone}
                    </a>
                </div>

                <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-xs tracking-widest uppercase opacity-70 ${fontClass}`}>
                    <div>
                         <h4 className="font-bold mb-2 text-stone-800 dark:text-stone-200">{t.footer.location}</h4>
                         <p className="whitespace-pre-line">{language === 'ar' ? 'بغداد، العراق' : 'Baghdad, Iraq'}</p>
                    </div>
                    <div>
                         <h4 className="font-bold mb-2 text-stone-800 dark:text-stone-200">{t.footer.inquiries}</h4>
                         <p>info@kaghed.com</p>
                    </div>
                     <div>
                         <h4 className="font-bold mb-2 text-stone-800 dark:text-stone-200">{t.footer.hours}</h4>
                         <p>{language === 'ar' ? 'الأحد - الخميس: 10 ص - 6 م' : 'Sun-Thu: 10am - 6pm'}</p>
                    </div>
                </div>

                <p className="text-xs tracking-wider opacity-60">
                    &copy; {new Date().getFullYear()} {language === 'ar' ? 'كاغد' : 'Kaghed'}. {t.footer.rights}
                </p>
            </div>
        </footer>
    );
};

export default Footer;