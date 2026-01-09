
import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, setDoc, getDoc, Timestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useLanguage } from '../context/LanguageContext';

type Tab = 'shop' | 'services' | 'about' | 'contact';

const AdminDashboard: React.FC = () => {
    const { language } = useLanguage();
    const [activeTab, setActiveTab] = useState<Tab>('shop');
    const [fetchError, setFetchError] = useState<string | null>(null);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    
    // Global and Local State
    const [name, setName] = useState('');
    const [nameAr, setNameAr] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');
    const [howItWorksEn, setHowItWorksEn] = useState('');
    const [howItWorksAr, setHowItWorksAr] = useState('');
    const [storyEn, setStoryEn] = useState('');
    const [storyAr, setStoryAr] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    
    // Lists
    const [products, setProducts] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [loadingAction, setLoadingAction] = useState(false);

    useEffect(() => {
        setFetchError(null);
        
        // 1. Snapshot for Products
        const unsubProducts = onSnapshot(collection(db, "products"), 
            (snapshot) => {
                setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                if (activeTab === 'shop') setIsInitialLoading(false);
            },
            (error) => setFetchError("Products Error: " + error.message)
        );

        // 2. Snapshot for Orders
        const qOrders = query(collection(db, "orders"), orderBy("createdAt", "desc"));
        const unsubOrders = onSnapshot(qOrders, 
            (snapshot) => {
                setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                setIsInitialLoading(false);
            },
            (error) => {
                console.warn("Orders fetch error (possible missing index):", error);
                // Fallback for missing index: try fetching without ordering
                onSnapshot(collection(db, "orders"), (s) => {
                    setOrders(s.docs.map(d => ({ id: d.id, ...d.data() })));
                    setIsInitialLoading(false);
                });
            }
        );

        // 3. Global Content
        const fetchGlobal = async () => {
            try {
                const docSnap = await getDoc(doc(db, "site_settings", "content"));
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setStoryEn(data.storyEn || '');
                    setStoryAr(data.storyAr || '');
                    setPhoneNumber(data.phoneNumber || '');
                    setHowItWorksEn(data.howItWorksEn || '');
                    setHowItWorksAr(data.howItWorksAr || '');
                }
            } catch (err: any) { setFetchError(err.message); }
        };
        fetchGlobal();
        
        return () => { unsubProducts(); unsubOrders(); };
    }, []);

    const handleSaveGlobal = async () => {
        setLoadingAction(true);
        try {
            await setDoc(doc(db, "site_settings", "content"), {
                storyEn, storyAr, phoneNumber, howItWorksEn, howItWorksAr
            }, { merge: true });
            alert(isArabic ? "تم الحفظ!" : "Saved!");
        } catch (error: any) { alert(error.message); }
        setLoadingAction(false);
    };

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoadingAction(true);
        try {
            await addDoc(collection(db, "products"), {
                name, nameAr, price: Number(price), image, category: "Shop Item", categoryAr: "قطعة متجر",
                createdAt: Timestamp.now()
            });
            setName(''); setNameAr(''); setPrice(''); setImage('');
        } catch (error: any) { alert(error.message); }
        setLoadingAction(false);
    };

    const handleDeleteProduct = async (id: string) => {
        if (window.confirm(isArabic ? "حذف؟" : "Delete?")) {
            await deleteDoc(doc(db, "products", id));
        }
    };

    const isArabic = language === 'ar';
    const fontClass = isArabic ? 'font-arabic' : 'font-sans';

    const formatTS = (ts: any) => {
        if (!ts) return "-";
        try {
            if (ts.toDate) return ts.toDate().toLocaleString(isArabic ? 'ar-EG' : 'en-US');
            if (ts.seconds) return new Date(ts.seconds * 1000).toLocaleString();
            return String(ts);
        } catch (e) { return "..."; }
    };

    return (
        <div className={`min-h-screen bg-stone-50 dark:bg-stone-950 flex flex-col md:flex-row ${isArabic ? 'md:flex-row-reverse' : ''} ${fontClass}`}>
            
            {/* Sidebar */}
            <aside className="w-full md:w-72 bg-stone-900 text-stone-400 p-8 flex flex-col shadow-2xl z-30">
                <div className="mb-12">
                    <h1 className="text-3xl font-bold text-white tracking-[0.2em]">KAGHED</h1>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mt-2">Admin Panel</p>
                </div>

                <nav className="flex-grow space-y-2">
                    {[
                        { id: 'shop', icon: 'storefront', ar: 'المتجر', en: 'Shop' },
                        { id: 'services', icon: 'auto_awesome', ar: 'خدماتنا', en: 'Services' },
                        { id: 'about', icon: 'menu_book', ar: 'من نحن', en: 'About Us' },
                        { id: 'contact', icon: 'call', ar: 'اتصل بنا', en: 'Contact' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => { setActiveTab(tab.id as Tab); setFetchError(null); }}
                            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${activeTab === tab.id ? 'bg-stone-800 text-white shadow-xl' : 'hover:bg-stone-800/40'}`}
                        >
                            <span className="material-icons-outlined text-xl">{tab.icon}</span>
                            <span className="font-medium">{isArabic ? tab.ar : tab.en}</span>
                        </button>
                    ))}
                </nav>

                <div className="mt-auto pt-6 border-t border-stone-800">
                    <button onClick={() => signOut(auth)} className="flex items-center gap-3 px-5 py-3 text-red-400 hover:bg-red-900/10 rounded-xl w-full">
                        <span className="material-icons-outlined">logout</span>
                        <span>{isArabic ? 'خروج' : 'Logout'}</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-6 md:p-12 overflow-y-auto">
                <header className="mb-10 border-b border-stone-200 dark:border-stone-800 pb-6 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100 uppercase tracking-widest">
                        {activeTab}
                    </h2>
                    {fetchError && <span className="text-red-500 text-xs font-sans">Error detected</span>}
                </header>

                {isInitialLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 animate-pulse text-stone-400">
                        <span className="material-icons-outlined text-4xl mb-4 animate-spin">sync</span>
                        <p>{isArabic ? 'جاري التحميل...' : 'Syncing data...'}</p>
                    </div>
                ) : (
                    <div className="animate-fade-in">
                        {/* SHOP TAB */}
                        {activeTab === 'shop' && (
                            <div className="grid lg:grid-cols-3 gap-10">
                                <div className="lg:col-span-1">
                                    <form onSubmit={handleAddProduct} className="bg-white dark:bg-stone-900 p-8 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 sticky top-5">
                                        <h3 className="font-bold mb-6">{isArabic ? 'منتج جديد' : 'New Product'}</h3>
                                        <div className="space-y-4">
                                            <input value={nameAr} onChange={e => setNameAr(e.target.value)} placeholder="الاسم (عربي)" required className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl text-right" />
                                            <input value={name} onChange={e => setName(e.target.value)} placeholder="Name (EN)" required className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl" />
                                            <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="Price $" required className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl" />
                                            <input type="url" value={image} onChange={e => setImage(e.target.value)} placeholder="Image URL" required className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl" />
                                            <button disabled={loadingAction} className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 disabled:opacity-50">
                                                {isArabic ? 'إضافة للمتجر' : 'Add to Shop'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {products.length === 0 ? <p className="text-stone-400 italic">No products found</p> : 
                                     products.map(p => (
                                        <div key={p.id} className="bg-white dark:bg-stone-900 rounded-xl overflow-hidden shadow-sm border border-stone-100 dark:border-stone-800 flex items-center p-3 gap-4">
                                            <img src={p.image} className="w-16 h-16 rounded-lg object-cover" />
                                            <div className="flex-grow">
                                                <p className="font-bold text-sm dark:text-white">{isArabic ? p.nameAr : p.name}</p>
                                                <p className="text-xs text-stone-500">${p.price}</p>
                                            </div>
                                            <button onClick={() => handleDeleteProduct(p.id)} className="text-red-400 p-2 hover:bg-red-50 rounded-full">
                                                <span className="material-icons-outlined">delete</span>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* SERVICES TAB */}
                        {activeTab === 'services' && (
                            <div className="space-y-8">
                                <div className="bg-white dark:bg-stone-900 p-8 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
                                    <h3 className="font-bold mb-6">{isArabic ? 'نص قسم كيف نعمل' : 'How We Work Text'}</h3>
                                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                                        <textarea value={howItWorksAr} onChange={e => setHowItWorksAr(e.target.value)} placeholder="عربي..." rows={4} className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl text-right" />
                                        <textarea value={howItWorksEn} onChange={e => setHowItWorksEn(e.target.value)} placeholder="English..." rows={4} className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl" />
                                    </div>
                                    <button onClick={handleSaveGlobal} disabled={loadingAction} className="px-8 py-3 bg-stone-800 text-white rounded-xl">
                                        {isArabic ? 'تحديث' : 'Update'}
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="font-bold px-2">{isArabic ? 'طلبات الاستشارة' : 'Bookings'}</h3>
                                    {orders.length === 0 ? <p className="text-stone-400 italic px-2">No bookings received yet</p> : 
                                     orders.map(order => (
                                        <div key={order.id} className="bg-white dark:bg-stone-900 p-5 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h4 className="font-bold text-stone-800 dark:text-stone-200">{order.name}</h4>
                                                    <p className="text-xs text-stone-500 font-sans">{order.phone} • {order.governorate}</p>
                                                </div>
                                                <span className="text-[10px] text-stone-400 uppercase font-sans">{formatTS(order.createdAt)}</span>
                                            </div>
                                            <p className="text-xs text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-stone-800/50 p-3 rounded-lg italic">
                                                {order.message || "---"}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ABOUT TAB */}
                        {activeTab === 'about' && (
                            <div className="bg-white dark:bg-stone-900 p-10 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-8">
                                <h3 className="font-bold">{isArabic ? 'تعديل من نحن' : 'Edit About Story'}</h3>
                                <div className="space-y-6">
                                    <textarea value={storyAr} onChange={e => setStoryAr(e.target.value)} rows={6} className="w-full p-5 bg-stone-50 dark:bg-stone-800 border-none rounded-xl text-right" placeholder="عربي..." />
                                    <textarea value={storyEn} onChange={e => setStoryEn(e.target.value)} rows={6} className="w-full p-5 bg-stone-50 dark:bg-stone-800 border-none rounded-xl" placeholder="English..." />
                                </div>
                                <button onClick={handleSaveGlobal} disabled={loadingAction} className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold">
                                    {isArabic ? 'حفظ ونشر' : 'Save & Publish'}
                                </button>
                            </div>
                        )}

                        {/* CONTACT TAB */}
                        {activeTab === 'contact' && (
                            <div className="bg-white dark:bg-stone-900 p-10 rounded-2xl border border-stone-200 dark:border-stone-800 max-w-xl">
                                <h3 className="font-bold mb-8">{isArabic ? 'رقم الهاتف الرسمي' : 'Official Phone Number'}</h3>
                                <div className="space-y-6">
                                    <input value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="07XXXXXXXX" className="w-full p-4 bg-stone-50 dark:bg-stone-800 border-none rounded-xl font-sans" />
                                    <button onClick={handleSaveGlobal} disabled={loadingAction} className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold">
                                        {isArabic ? 'تحديث الرقم' : 'Update Number'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
