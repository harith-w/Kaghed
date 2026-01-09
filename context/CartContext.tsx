import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
    id: string;
    name: string;
    nameAr: string;
    price: number;
    image: string;
    quantity: number;
}

interface CustomerData {
    name: string;
    phone: string;
    city: string;
    address: string;
    landmark: string;
    notes: string;
}

interface CartContextType {
    cartItems: CartItem[];
    isCartOpen: boolean;
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, delta: number) => void;
    toggleCart: () => void;
    cartTotal: number;
    cartCount: number;
    // جعلنا الدالة Promise لكي ينتظر الزر حتى يكتمل الإرسال
    sendOrderToEmail: (customer: CustomerData) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('cart');
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product: CartItem) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => 
                    item.id === product.id 
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id: string) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id: string, delta: number) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQuantity = Math.max(0, item.quantity + delta);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    // ---------------------------------------------------------
    // ✅ دالة الإرسال الصامت (بدون فتح تطبيق الإيميل)
    // ---------------------------------------------------------
    const sendOrderToEmail = async (customer: CustomerData) => {
        
        // 👇👇 ضع إيميلك هنا بدقة 👇👇
        const STORE_EMAIL = "kaghed.07@gmail.com"; 

        // تجهيز قائمة المنتجات كنص مرتب
        const itemsList = cartItems.map(item => 
            `${item.name} (${item.quantity}) - $${item.price}`
        ).join(' | ');

        try {
            // نستخدم خدمة FormSubmit للإرسال المباشر
            const response = await fetch(`https://formsubmit.co/ajax/${STORE_EMAIL}`, {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    // عنوان الرسالة
                    _subject: `طلب جديد من: ${customer.name}`,
                    
                    // البيانات التي ستظهر في الجدول داخل الإيميل
                    "اسم الزبون": customer.name,
                    "رقم الهاتف": customer.phone,
                    "العنوان": `${customer.city} - ${customer.address}`,
                    "نقطة دالة": customer.landmark,
                    "ملاحظات": customer.notes,
                    "المنتجات": itemsList,
                    "المجموع الكلي": `$${cartTotal}`,
                    
                    // إعدادات إضافية لجعل الإيميل مرتب
                    _template: 'table',
                    _captcha: 'false' // إلغاء الكابتشا لتسريع العملية
                })
            });

            if (!response.ok) {
                throw new Error("فشل الإرسال");
            }

            // تفريغ السلة فقط إذا نجح الإرسال
            setCartItems([]);

        } catch (error) {
            console.error("Error sending email:", error);
            alert("حدث خطأ أثناء إرسال الطلب، يرجى المحاولة مرة أخرى.");
            throw error; // نرمي الخطأ ليعرفه الملف الآخر ويوقف عملية النجاح
        }
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            isCartOpen,
            addToCart,
            removeFromCart,
            updateQuantity,
            toggleCart,
            cartTotal,
            cartCount,
            sendOrderToEmail
        }}>
            {children}
        </CartContext.Provider>
    );
};