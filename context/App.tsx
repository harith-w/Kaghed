
import React from 'react';
import Header from './components/Header';
import HeroGrid from './components/HeroGrid';
import Welcome from './components/Welcome';
import Shop from './components/Shop';
import Services from './components/Services';
import Weddings from './components/Weddings';
import About from './components/About';
import Contact from './components/Contact';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
    return (
        <LanguageProvider>
            <CartProvider>
                <div className="min-h-screen flex flex-col font-display bg-background-light dark:bg-background-dark overflow-x-hidden scroll-smooth transition-colors duration-300">
                    <Header />
                    <CartDrawer />
                    <main className="flex-grow w-full">
                        <HeroGrid />
                        <Welcome />
                        <Weddings />
                        <Shop />
                        <Services />
                        <About />
                        <Contact />
                        <InstagramFeed />
                    </main>
                    <Footer />
                </div>
            </CartProvider>
        </LanguageProvider>
    );
};

export default App;
