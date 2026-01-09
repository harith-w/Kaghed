
import React from 'react';
import { IMAGES } from './constants';

const HeroGrid: React.FC = () => {
    return (
        <section className="py-20 bg-white dark:bg-background-dark overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-12 gap-4 md:gap-8">
                    
                    {/* Featured Large - Left */}
                    <div className="col-span-12 md:col-span-7 aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-sm group relative">
                        <img 
                            src={IMAGES.hero3} 
                            alt="Luxury Details" 
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-700"></div>
                    </div>

                    {/* Tall - Right Top */}
                    <div className="col-span-6 md:col-span-5 aspect-[3/4] overflow-hidden rounded-sm group translate-y-8 md:translate-y-16">
                        <img 
                            src={IMAGES.hero1} 
                            alt="Wedding Suite" 
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                        />
                    </div>

                    {/* Landscape - Left Bottom */}
                    <div className="col-span-6 md:col-span-4 aspect-square md:aspect-[4/3] overflow-hidden rounded-sm group -translate-y-4 md:-translate-y-12">
                        <img 
                            src={IMAGES.hero2} 
                            alt="Table Setting" 
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                        />
                    </div>

                    {/* Small Accent - Center Bottom */}
                    <div className="hidden md:block md:col-span-3 aspect-[3/4] overflow-hidden rounded-sm group translate-y-4">
                        <img 
                            src={IMAGES.insta5} 
                            alt="Paper Texture" 
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                        />
                    </div>

                    {/* Final Large - Right Bottom */}
                    <div className="col-span-12 md:col-span-5 aspect-[16/9] md:aspect-square overflow-hidden rounded-sm group">
                        <img 
                            src={IMAGES.hero4} 
                            alt="Event Showcase" 
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HeroGrid;
