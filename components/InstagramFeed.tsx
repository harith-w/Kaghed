
import React from 'react';
import { IMAGES } from './constants';
import { useLanguage } from '../context/LanguageContext';

const InstagramFeed: React.FC = () => {
    const { t, language } = useLanguage();
    const feedImages = [
        { src: IMAGES.insta1, alt: "Stationery set with gold accents" },
        { src: IMAGES.insta2, alt: "Textured invitation with calligraphy" },
        { src: IMAGES.insta3, alt: "Wax seal stamp on envelope" },
        { src: IMAGES.insta4, alt: "Save the date card with silk ribbon" },
        { src: IMAGES.insta5, alt: "Elegant wedding table setting" },
        { src: IMAGES.insta6, alt: "Fine paper and envelopes collection" },
    ];

    return (
        <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900/50">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                <div className="text-center mb-12">
                    <h3 className={`text-2xl ${language === 'ar' ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-2`}>{t.instagram.title}</h3>
                    <a href="https://www.instagram.com/kaghed1" target="_blank" rel="noopener noreferrer" className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-white transition-colors tracking-widest text-sm">
                        @kaghed1
                    </a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {feedImages.map((img, index) => (
                        <div key={index} className="aspect-square overflow-hidden group relative rounded-sm shadow-sm">
                             <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-all duration-300 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                 <span className="material-icons-outlined text-white text-3xl drop-shadow-lg">open_in_new</span>
                             </div>
                            <img 
                                src={img.src} 
                                alt={img.alt} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;
