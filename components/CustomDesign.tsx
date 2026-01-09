
import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const CustomDesign: React.FC = () => {
    const { t, language } = useLanguage();
    const isArabic = language === 'ar';
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        details: '',
    });
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const features = [
        { title: t.customDesign.feature1, desc: t.customDesign.feature1Desc, icon: "brush" },
        { title: t.customDesign.feature2, desc: t.customDesign.feature2Desc, icon: "auto_stories" },
        { title: t.customDesign.feature3, desc: t.customDesign.feature3Desc, icon: "verified" },
    ];

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        
        // محاكاة إرسال الطلب
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', phone: '', details: '' });
            setSelectedImage(null);
            setTimeout(() => setStatus('idle'), 5000);
        }, 2000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const fontClass = isArabic ? 'font-arabic' : '';
    const dir = isArabic ? 'rtl' : 'ltr';

    return (
        <section id="custom-design" className="py-16 md:py-28 bg-white dark:bg-background-dark min-h-[80vh]">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                
                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    
                    {/* الجانب الأيسر: التعليمات والمميزات */}
                    <div className="lg:col-span-5 space-y-12">
                        <div>
                            <span className={`text-[10px] font-bold tracking-[0.3em] text-stone-400 dark:text-stone-500 uppercase mb-4 block ${fontClass}`}>
                                {t.customDesign.super}
                            </span>
                            <h2 className={`text-4xl md:text-5xl ${isArabic ? 'font-arabic font-bold' : 'font-display'} text-stone-800 dark:text-stone-100 mb-8 leading-tight tracking-wide`}>
                                {t.customDesign.title}
                            </h2>
                            <p className={`text-stone-600 dark:text-stone-400 leading-relaxed text-lg mb-10 ${isArabic ? 'font-arabic' : 'font-light'}`}>
                                {t.customDesign.intro}
                            </p>
                            
                            <div className="space-y-10">
                                {features.map((f, i) => (
                                    <div key={i} className={`flex gap-6 ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="w-14 h-14 flex-shrink-0 bg-stone-50 dark:bg-stone-800 rounded-full flex items-center justify-center text-stone-600 dark:text-stone-300 shadow-sm border border-stone-100 dark:border-stone-700">
                                            <span className="material-icons-outlined text-2xl">{f.icon}</span>
                                        </div>
                                        <div>
                                            <h4 className={`text-xl font-bold text-stone-800 dark:text-stone-100 mb-2 ${isArabic ? 'font-arabic' : 'font-display'}`}>{f.title}</h4>
                                            <p className={`text-stone-500 dark:text-stone-400 leading-relaxed ${isArabic ? 'font-arabic text-sm' : 'text-sm'}`}>{f.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* الجانب الأيمن: نموذج الطلب المخصص */}
                    <div className="lg:col-span-7 bg-stone-50/50 dark:bg-stone-900/20 p-8 md:p-12 border border-stone-100 dark:border-stone-800 rounded-sm shadow-sm" dir={dir}>
                        {status === 'success' ? (
                            <div className="text-center py-16 animate-fade-in">
                                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                                    <span className="material-icons-outlined text-4xl">check_circle</span>
                                </div>
                                <h3 className={`text-3xl font-bold text-stone-800 dark:text-stone-100 mb-4 ${fontClass}`}>
                                    {t.customDesign.formSuccess}
                                </h3>
                                <p className={`text-stone-600 dark:text-stone-400 max-w-md mx-auto leading-relaxed ${fontClass}`}>
                                    {t.customDesign.formSuccessText}
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in">
                                <h3 className={`text-2xl font-bold text-stone-800 dark:text-stone-100 mb-6 border-b border-stone-200 dark:border-stone-800 pb-4 ${fontClass}`}>
                                    {t.customDesign.formTitle}
                                </h3>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className={`text-[10px] uppercase tracking-widest text-stone-400 font-bold block ${fontClass}`}>
                                            {t.customDesign.formName}
                                        </label>
                                        <input 
                                            type="text" 
                                            name="name" 
                                            required 
                                            value={formData.name} 
                                            onChange={handleChange} 
                                            placeholder={isArabic ? "أدخل اسمك الكامل" : "Enter your name"}
                                            className={`w-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-5 py-4 focus:ring-1 focus:ring-stone-400 outline-none text-stone-800 dark:text-stone-200 transition-all ${fontClass}`} 
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className={`text-[10px] uppercase tracking-widest text-stone-400 font-bold block ${fontClass}`}>
                                            {t.customDesign.formPhone}
                                        </label>
                                        <input 
                                            type="tel" 
                                            name="phone" 
                                            required 
                                            value={formData.phone} 
                                            onChange={handleChange} 
                                            placeholder="07XXXXXXXX" 
                                            className="w-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-5 py-4 focus:ring-1 focus:ring-stone-400 outline-none text-stone-800 dark:text-stone-200 font-sans" 
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className={`text-[10px] uppercase tracking-widest text-stone-400 font-bold block ${fontClass}`}>
                                        {t.customDesign.formDetails}
                                    </label>
                                    <textarea 
                                        name="details" 
                                        rows={5} 
                                        required
                                        value={formData.details} 
                                        onChange={handleChange} 
                                        placeholder={isArabic ? "اشرح لنا ما يدور في مخيلتك، الخامات، الألوان، وأي تفاصيل أخرى..." : "Describe your vision, materials, colors, and any other details..."}
                                        className={`w-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-5 py-4 focus:ring-1 focus:ring-stone-400 outline-none text-stone-800 dark:text-stone-200 leading-relaxed transition-all ${fontClass}`} 
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className={`text-[10px] uppercase tracking-widest text-stone-400 font-bold block ${fontClass}`}>
                                        {t.customDesign.formUpload}
                                    </label>
                                    
                                    <div 
                                        onClick={() => fileInputRef.current?.click()}
                                        className="relative group border-2 border-dashed border-stone-200 dark:border-stone-700 rounded-sm p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-white dark:hover:bg-stone-800 transition-all overflow-hidden min-h-[200px]"
                                    >
                                        <input 
                                            type="file" 
                                            ref={fileInputRef} 
                                            onChange={handleImageChange} 
                                            accept="image/*" 
                                            className="hidden" 
                                        />
                                        
                                        {selectedImage ? (
                                            <div className="absolute inset-0 z-10 p-2">
                                                <img 
                                                    src={selectedImage} 
                                                    alt="Preview" 
                                                    className="w-full h-full object-contain rounded-sm" 
                                                />
                                                <button 
                                                    onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
                                                    className="absolute top-4 right-4 bg-stone-800/80 text-white p-2 rounded-full hover:bg-stone-900 transition-colors"
                                                >
                                                    <span className="material-icons-outlined text-sm">close</span>
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="text-center space-y-3">
                                                <span className="material-icons-outlined text-4xl text-stone-300 group-hover:text-stone-500 transition-colors">add_photo_alternate</span>
                                                <p className={`text-stone-400 text-xs ${fontClass}`}>
                                                    {t.customDesign.uploadHint}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={status === 'submitting'} 
                                    className={`w-full py-5 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 uppercase tracking-[0.2em] font-bold text-sm hover:bg-stone-700 dark:hover:bg-white transition-all shadow-xl disabled:opacity-50 flex justify-center items-center gap-2 ${isArabic ? 'font-arabic tracking-normal' : ''}`}
                                >
                                    {status === 'submitting' ? (
                                        <>
                                            <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span>
                                            {isArabic ? 'جاري الإرسال...' : 'Sending...'}
                                        </>
                                    ) : (
                                        <>
                                            <span className="material-icons-outlined text-sm">auto_fix_high</span>
                                            {t.customDesign.formSubmit}
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CustomDesign;
