import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const CartDrawer: React.FC = () => {
    const { 
        cartItems, 
        cartTotal, 
        isCartOpen, 
        toggleCart, 
        updateQuantity, 
        removeFromCart,
        sendOrderToEmail 
    } = useCart();
    
    const { t, language } = useLanguage();
    const [view, setView] = useState<'cart' | 'checkout' | 'success'>('cart');
    const [isProcessing, setIsProcessing] = useState(false);

    // إعادة تعيين الواجهة عند فتح/غلق السلة
    useEffect(() => {
        if (!isCartOpen) {
            setView('cart');
            setIsProcessing(false);
        }
    }, [isCartOpen]);

    const [customerData, setCustomerData] = useState({
        name: '',
        phone: '', 
        city: '',
        address: '',
        landmark: '',
        notes: ''
    });

    const isArabic = language === 'ar';
    const fontClass = isArabic ? 'font-arabic' : 'font-sans';

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCustomerData(prev => ({ ...prev, [name]: value }));
    };

   const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            // إرسال الطلب
            await sendOrderToEmail(customerData);
            
            // الانتقال لصفحة النجاح
            setView('success'); 

            // 👇👇 هذا هو الإصلاح: تصفير البيانات بعد النجاح 👇👇
            setCustomerData({
                name: '',
                phone: '',
                city: '',
                address: '',
                landmark: '',
                notes: ''
            });
            // 👆👆 الآن عند العودة، ستكون الحقول فارغة تماماً 👆👆

        } catch (error) {
            console.error("Error sending order:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    if (!isCartOpen) return null;

    return (
        <>
            <div 
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity"
                onClick={toggleCart}
            />
            
            <div className={`fixed inset-y-0 ${isArabic ? 'left-0' : 'right-0'} w-full max-w-md bg-white dark:bg-stone-900 z-[70] shadow-2xl flex flex-col transition-transform duration-500`}>
                {/* الرأس */}
                <div className="p-6 border-b border-stone-100 dark:border-stone-800 flex justify-between items-center">
                    <h3 className={`text-xl font-display text-stone-800 dark:text-stone-100 ${fontClass}`}>
                        {view === 'checkout' ? t.cart.checkoutTitle : view === 'success' ? (isArabic ? 'تم الطلب' : 'Success') : t.cart.title} 
                        {view !== 'success' && ` (${cartItems.length})`}
                    </h3>
                    <button onClick={toggleCart} className="text-stone-400 hover:text-stone-800 dark:hover:text-stone-100 transition-colors">
                        <span className="material-icons-outlined">close</span>
                    </button>
                </div>

                {/* المحتوى */}
                <div className="flex-1 overflow-y-auto p-6">
                    {/* الحالة 1: تم الطلب بنجاح (هذا هو الجزء الجديد الذي سيحل المشكلة) */}
                    {view === 'success' ? (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                            <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-2">
                                <span className="material-icons-outlined text-4xl text-green-600 dark:text-green-400">check_circle</span>
                            </div>
                            <div>
                                <h3 className={`text-xl font-bold text-stone-800 dark:text-stone-100 mb-2 ${fontClass}`}>
                                    {isArabic ? 'تم ارسال طلبك!' : 'Thank you!'}
                                </h3>
                                <p className={`text-stone-500 dark:text-stone-400 text-sm max-w-[250px] mx-auto ${fontClass}`}>
                                    {isArabic 
                                        ? 'سنقوم بالتواصل معك قريباً.' 
                                        : 'You have been redirected to your email app. Our team will contact you soon.'}
                                </p>
                            </div>
                            <button 
                                onClick={toggleCart}
                                className={`px-8 py-3 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm tracking-widest uppercase hover:bg-stone-800 transition-colors ${fontClass}`}
                            >
                                {isArabic ? 'متابعة التسوق' : 'Continue Shopping'}
                            </button>
                        </div>
                    ) : view === 'checkout' ? (
                        /* الحالة 2: فورم الدفع */
                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                            <h4 className={`text-stone-400 text-[10px] uppercase tracking-widest mb-4 ${fontClass}`}>{t.cart.form.shipping}</h4>
                            
                            <input required name="name" placeholder={t.cart.form.fullName} value={customerData.name} onChange={handleInputChange} className="w-full p-3 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-sm focus:outline-none focus:border-stone-500 transition-colors text-sm" />
                            
                            <input required type="tel" name="phone" placeholder={isArabic ? "رقم الهاتف" : "Phone Number"} value={customerData.phone} onChange={handleInputChange} className="w-full p-3 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-sm focus:outline-none focus:border-stone-500 transition-colors text-sm" />

                            <input name="city" placeholder={t.cart.form.city} value={customerData.city} onChange={handleInputChange} className="w-full p-3 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-sm focus:outline-none focus:border-stone-500 transition-colors text-sm" />
                            <input name="address" placeholder={t.cart.form.address} value={customerData.address} onChange={handleInputChange} className="w-full p-3 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-sm focus:outline-none focus:border-stone-500 transition-colors text-sm" />
                            <input name="landmark" placeholder={t.cart.form.landmark} value={customerData.landmark} onChange={handleInputChange} className="w-full p-3 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-sm focus:outline-none focus:border-stone-500 transition-colors text-sm" />
                            <textarea name="notes" placeholder={isArabic ? "ملاحظات إضافية" : "Additional Notes"} value={customerData.notes} onChange={handleInputChange} className="w-full p-3 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-sm focus:outline-none focus:border-stone-500 transition-colors text-sm min-h-[100px]" />
                        </form>
                    ) : (
                        /* الحالة 3: عرض المنتجات */
                        cartItems.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-stone-400">
                                <span className="material-icons-outlined text-4xl mb-2">shopping_bag</span>
                                <p className={fontClass}>{isArabic ? 'سلة المشتريات فارغة' : 'Your cart is empty'}</p>
                            </div>
                        ) : (
                            cartItems.map(item => (
                                <div key={item.id} className="flex gap-4 mb-6 group">
                                    <div className="w-20 h-24 bg-stone-100 dark:bg-stone-800 overflow-hidden rounded-sm">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <h4 className={`text-stone-800 dark:text-stone-100 ${fontClass}`}>{isArabic ? item.nameAr : item.name}</h4>
                                            <button onClick={() => removeFromCart(item.id)} className="text-stone-300 hover:text-red-400 transition-colors">
                                                <span className="material-icons-outlined text-sm">close</span>
                                            </button>
                                        </div>
                                        <p className="text-stone-400 text-xs mb-3">{t.shop.currency}{item.price}</p>
                                        <div className="flex items-center gap-3">
                                            <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">-</button>
                                            <span className="text-sm font-medium">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">+</button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )
                    )}
                </div>

                {/* تذييل السلة - الأزرار (يختفي عند النجاح) */}
                {view !== 'success' && cartItems.length > 0 && (
                    <div className="p-6 border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/50">
                        <div className="flex justify-between items-center mb-4">
                            <span className={`text-stone-600 dark:text-stone-400 uppercase tracking-wider text-sm ${fontClass}`}>{t.cart.subtotal}</span>
                            <span className="font-display text-xl text-stone-800 dark:text-stone-100">{t.shop.currency}{cartTotal}</span>
                        </div>
                        
                        {view === 'cart' ? (
                            <button 
                                onClick={() => setView('checkout')}
                                className={`w-full py-4 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 uppercase tracking-[0.2em] text-sm hover:bg-stone-700 dark:hover:bg-white transition-colors duration-300 shadow-lg ${isArabic ? 'font-arabic tracking-normal' : ''}`}
                            >
                                {t.cart.checkoutTitle}
                            </button>
                        ) : (
                            <button 
                                type="submit"
                                form="checkout-form"
                                disabled={isProcessing}
                                className={`w-full py-4 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 uppercase tracking-[0.2em] text-sm hover:bg-stone-700 dark:hover:bg-white transition-colors duration-300 shadow-lg disabled:opacity-70 disabled:cursor-wait flex justify-center items-center ${isArabic ? 'font-arabic tracking-normal' : ''}`}
                            >
                                {isProcessing ? (
                                    <>
                                        <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></span>
                                        {t.cart.processing}
                                    </>
                                ) : (
                                    isArabic ? 'إرسال الطلب' : 'Send Order'
                                )}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDrawer;