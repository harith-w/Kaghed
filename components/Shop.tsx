
import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, IMAGES } from './constants';
import { Product } from '../types';
import { supabase } from '../supabaseClient'; // تأكد من عدد النقاط حسب مكان الملف

// بيانات وهمية للمنتجات الداخلية لكل مجموعة (تم تحديث التصنيفات لتطابق المجموعات الجديدة)
const SUB_PRODUCTS: Record<string, Product[]> = {
    '1': [
        { id: '1-1', name: 'Invitation Card', nameAr: 'بطاقة الدعوة', price: 150, image: IMAGES.hero1, category: 'Wedding Suite', categoryAr: 'مجموعة الزفاف' },
        { id: '1-2', name: 'RSVP Card', nameAr: 'بطاقة الرد', price: 80, image: IMAGES.insta2, category: 'Wedding Suite', categoryAr: 'مجموعة الزفاف' },
        { id: '1-3', name: 'Save the Date', nameAr: 'احفظ التاريخ', price: 100, image: IMAGES.insta4, category: 'Wedding Suite', categoryAr: 'مجموعة الزفاف' },
        { id: '1-4', name: 'Enclosure Card', nameAr: 'بطاقة ملحقة', price: 120, image: IMAGES.hero3, category: 'Wedding Suite', categoryAr: 'مجموعة الزفاف' },
    ],
    '2': [
        { id: '2-1', name: 'Cotton Envelope', nameAr: 'ظرف قطني', price: 25, image: IMAGES.insta6, category: 'Envelopes', categoryAr: 'ظروف' },
        { id: '2-2', name: 'Lined Envelope', nameAr: 'ظرف مبطن', price: 35, image: IMAGES.hero3, category: 'Envelopes', categoryAr: 'ظروف' },
        { id: '2-3', name: 'Mini Envelope', nameAr: 'ظرف صغير', price: 15, image: IMAGES.insta4, category: 'Envelopes', categoryAr: 'ظروف' },
    ],
    '3': [
        { id: '3-1', name: 'Custom Wax Seal', nameAr: 'ختم شمع مخصص', price: 45, image: IMAGES.insta3, category: 'Seals & Wax', categoryAr: 'أختام وشموع' },
        { id: '3-2', name: 'Sealing Wax Sticks', nameAr: 'أصابع شمع الختم', price: 10, image: IMAGES.hero2, category: 'Seals & Wax', categoryAr: 'أختام وشموع' },
    ],
    '4': [
        { id: '4-1', name: 'Cotton Paper Sheets', nameAr: 'أوراق ورق قطني', price: 20, image: IMAGES.insta5, category: 'Paper & Materials', categoryAr: 'والورق والخامات' },
        { id: '4-2', name: 'Textured Cardstock', nameAr: 'ورق مقوى محبب', price: 25, image: IMAGES.hero3, category: 'Paper & Materials', categoryAr: 'والورق والخامات' },
    ]
};

const Shop: React.FC = () => {
    const { addToCart, sendOrderToWhatsApp, cartTotal, cartItems } = useCart();
    const { t, language } = useLanguage();
    const [view, setView] = useState<'main' | 'detail'>('main');
    const [activeCollection, setActiveCollection] = useState<Product | null>(null);
    const [collectionItems, setCollectionItems] = useState<Product[]>([]);
    // استيراد useEffect من react في الأعلى إذا لم يكن موجوداً
  // (أنت عندك React, { useState }.. ضيف useEffect بجانبهم في أول سطر)
  
 // هذا الكود يشتغل كل ما تتغير المجموعة النشطة
  React.useEffect(() => {
    const fetchProducts = async () => {
      if (!activeCollection) return; // اذا ماكو مجموعة مختارة، لا تسوي شي

      // 👇 1. هذا سطر التحقيق المهم جداً
      console.log("Active Collection ID:", activeCollection.id);

      // 2. نجلب المنتجات اللي تطابق رقم المجموعة
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('category_id', activeCollection.id); // 👈 هذا هو الفلتر

      if (error) {
        console.error("Error fetching:", error);
      } else {
        console.log("Products found:", data);
        setCollectionItems(data || []);
      }
    };

    fetchProducts();
  }, [activeCollection]); // هذا القوس يعني: نفذ الكود بس لما تتغير activeCollection
    
    const isArabic = language === 'ar';

    const enterCollection = (product: Product) => {
        setActiveCollection(product);
        setView('detail');
        window.scrollTo({ top: document.getElementById('shop')?.offsetTop || 0, behavior: 'smooth' });
    };

    const goBack = () => {
        setView('main');
        setActiveCollection(null);
    };

    return (
        <section id="shop" className="py-12 md:py-24 transition-all duration-500 min-h-[600px]">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                
                {/* Header Section */}
                <div className="text-center mb-16 animate-fade-in">
                    {view === 'detail' && (
                        <button 
                            onClick={goBack}
                            className={`flex items-center gap-2 text-stone-400 hover:text-stone-800 dark:hover:text-stone-100 mb-6 transition-all group ${isArabic ? 'flex-row-reverse mx-auto md:mr-0' : 'mx-auto md:ml-0'}`}
                        >
                            <span className={`material-icons-outlined text-sm transition-transform group-hover:scale-125 ${isArabic ? 'rotate-180' : ''}`}>arrow_back</span>
                            <span className={`text-[10px] uppercase tracking-widest font-bold ${isArabic ? 'font-arabic' : ''}`}>
                                {isArabic ? 'الرجوع للمجموعات' : 'Back to Collections'}
                            </span>
                        </button>
                    )}
                    
                    <h2 className={`text-4xl md:text-5xl ${isArabic ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-4 tracking-wide`}>
                        {view === 'main' ? t.shop.title : (isArabic ? activeCollection?.nameAr : activeCollection?.name)}
                    </h2>
                    <div className="h-px w-24 bg-stone-300 dark:bg-stone-700 mx-auto"></div>
                </div>

                {/* Main Collections View */}
                {view === 'main' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 animate-fade-in">
                        {PRODUCTS.map((product) => (
                            <div key={product.id} className="group flex flex-col">
                                <div 
                                    onClick={() => enterCollection(product)}
                                    className="relative overflow-hidden mb-5 aspect-[3/4] bg-stone-100 dark:bg-stone-800 rounded-sm shadow-sm border border-stone-100 dark:border-stone-800 cursor-pointer"
                                >
                                    <img 
                                        src={product.image} 
                                        alt={isArabic ? product.nameAr : product.name}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                            <span className="bg-white/95 dark:bg-stone-900/95 text-stone-800 dark:text-stone-100 px-6 py-3 text-[10px] uppercase tracking-widest font-bold backdrop-blur-sm shadow-xl">
                                                {isArabic ? 'تصفح المجموعة' : 'Enter Collection'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-start gap-2">
                                    <div className="flex-1">
                                        <h4 
                                            onClick={() => enterCollection(product)}
                                            className={`text-lg cursor-pointer hover:text-stone-500 transition-colors ${isArabic ? 'font-arabic font-medium' : 'font-display'} text-stone-800 dark:text-stone-100`}
                                        >
                                            {isArabic ? product.nameAr : product.name}
                                        </h4>
                                        <p className={`text-[10px] text-stone-400 mt-1 uppercase tracking-widest ${isArabic ? 'font-arabic' : ''}`}>
                                            {isArabic ? product.categoryAr : product.category}
                                        </p>
                                    </div>
                                    <span className="text-stone-700 dark:text-stone-200 font-sans text-sm font-medium">{t.shop.currency}{product.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Collection Items Detail Grid View */}
                {view === 'detail' && activeCollection && (
                    <div className="animate-fade-in-up">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                            {collectionItems.map((item) => (
                                <div key={item.id} className="group bg-white dark:bg-stone-900/40 p-4 border border-stone-100 dark:border-stone-800 hover:shadow-xl transition-all duration-500 flex flex-col">
                                    <div className="aspect-square overflow-hidden mb-6 bg-stone-50 dark:bg-stone-800">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className={`text-xl ${isArabic ? 'font-arabic font-medium' : 'font-display'} text-stone-800 dark:text-stone-100`}>
                                                {isArabic ? item.name_ar : item.name}
                                            </h4>
                                            <span className="text-stone-600 dark:text-stone-300 font-sans">{t.shop.currency}{item.price}</span>
                                        </div>
                                        <p className={`text-xs text-stone-400 mb-6 ${isArabic ? 'font-arabic' : 'font-light'}`}>
                                            {isArabic ? item.description_ar : item.description}
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => addToCart(item)}
                                        className={`w-full py-3 border border-stone-800 dark:border-stone-200 text-stone-800 dark:text-stone-200 text-[10px] uppercase tracking-widest font-bold hover:bg-stone-800 hover:text-white dark:hover:bg-stone-100 dark:hover:text-stone-900 transition-all ${isArabic ? 'font-arabic tracking-normal' : ''}`}
                                    >
                                        {t.shop.addToCart}
                                    </button>
                                </div>
                            ))}

                            {(!SUB_PRODUCTS[activeCollection.id] || SUB_PRODUCTS[activeCollection.id].length === 0) && (
                                <div className="col-span-full py-20 text-center opacity-40">
                                    <span className="material-icons-outlined text-4xl mb-4">inventory_2</span>
                                    <p className={isArabic ? 'font-arabic' : ''}>
                                        {isArabic ? 'قريباً: سيتم إضافة عناصر هذه المجموعة' : 'Coming Soon: Items for this collection are being added'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
            
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.6s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </section>
    );
};

export default Shop;
