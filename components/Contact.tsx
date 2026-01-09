import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
    const { t, language } = useLanguage();
    
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        governorate: '',
        address: '',
        landmark: '',
        message: ''
    });
    
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            // إرسال البيانات مباشرة عبر خدمة Formspree
            const response = await fetch("https://formspree.io/f/xykzqvzl", {
                method: "POST",
                body: JSON.stringify(formData),
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', phone: '', governorate: '', address: '', landmark: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                throw new Error("Failed to send");
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert(language === 'ar' ? "حدث خطأ أثناء الإرسال، يرجى المحاولة لاحقاً" : "Submission failed, please try again.");
            setStatus('idle');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const isArabic = language === 'ar';
    const fontClass = isArabic ? 'font-arabic' : '';
    const dir = isArabic ? 'rtl' : 'ltr';

    return (
        <section id="contact" className="py-16 md:py-28 bg-stone-50 dark:bg-stone-900/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-xs font-bold tracking-[0.3em] text-stone-400 uppercase mb-4 block">
                        {isArabic ? 'تواصل معنا' : 'CONTACT US'}
                    </span>
                    <h2 className={`text-3xl md:text-4xl text-stone-800 dark:text-stone-100 ${fontClass} font-bold`}>
                        {isArabic ? 'نموذج الطلب والاستفسار' : 'Order & Inquiry Form'}
                    </h2>
                </div>

                <div className="bg-white dark:bg-stone-800 p-8 md:p-12 shadow-xl border border-stone-100 dark:border-stone-700 rounded-sm" dir={dir}>
                    {status === 'success' ? (
                        <div className="text-center py-10">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <span className="material-icons-outlined text-3xl">check</span>
                            </div>
                            <h3 className={`text-2xl font-bold text-stone-800 dark:text-stone-100 mb-2 ${fontClass}`}>
                                {isArabic ? 'تم استلام طلبك بنجاح!' : 'Request Received!'}
                            </h3>
                            <p className={`text-stone-600 dark:text-stone-400 ${fontClass}`}>
                                {isArabic ? 'شكراً لك، سيقوم فريق كاغد بالتواصل معك قريباً.' : 'Thank you, Kaghed team will contact you shortly.'}
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className={`block text-xs uppercase tracking-widest text-stone-500 mb-2 ${fontClass}`}>
                                        {isArabic ? 'الاسم الثلاثي' : 'Full Name'}
                                    </label>
                                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className={`w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-4 py-3 focus:border-stone-500 outline-none text-stone-800 dark:text-stone-200 ${fontClass}`} />
                                </div>
                                <div>
                                    <label className={`block text-xs uppercase tracking-widest text-stone-500 mb-2 ${fontClass}`}>
                                        {isArabic ? 'رقم الهاتف' : 'Phone Number'}
                                    </label>
                                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="07XXXXXXXX" className={`w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-4 py-3 focus:border-stone-500 outline-none text-stone-800 dark:text-stone-200 font-sans`} />
                                </div>
                            </div>

                            <div>
                                <label className={`block text-xs uppercase tracking-widest text-stone-500 mb-2 ${fontClass}`}>
                                    {isArabic ? 'المحافظة' : 'Governorate'}
                                </label>
                                <select name="governorate" required value={formData.governorate} onChange={handleChange} className={`w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-4 py-3 focus:border-stone-500 outline-none text-stone-800 dark:text-stone-200 ${fontClass}`}>
                                    <option value="">{isArabic ? 'اختر المحافظة...' : 'Select...'}</option>
                                    {["Baghdad", "Basra", "Najaf", "Karbala", "Erbil", "Mosul", "Kirkuk", "Babylon", "Anbar", "Dhi Qar", "Diyala", "Duhok", "Maysan", "Muthanna", "Qadisiyah", "Saladin", "Sulaymaniyah", "Wasit"].map(gov => (
                                        <option key={gov} value={gov}>{gov}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className={`block text-xs uppercase tracking-widest text-stone-500 mb-2 ${fontClass}`}>
                                    {isArabic ? 'العنوان وتفاصيل إضافية' : 'Full Address & Details'}
                                </label>
                                <textarea name="message" rows={3} value={formData.message} onChange={handleChange} className={`w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 px-4 py-3 focus:border-stone-500 outline-none text-stone-800 dark:text-stone-200 ${fontClass}`} placeholder={isArabic ? 'اكتب تفاصيل طلبك هنا...' : 'Write your request details...'} />
                            </div>

                            <button type="submit" disabled={status === 'submitting'} className={`w-full py-4 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 uppercase tracking-widest hover:bg-stone-700 dark:hover:bg-white transition-all duration-300 disabled:opacity-50 ${fontClass}`}>
                                {status === 'submitting' ? (isArabic ? 'جاري الإرسال...' : 'Sending...') : (isArabic ? 'تأكيد الطلب' : 'Confirm Order')}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;