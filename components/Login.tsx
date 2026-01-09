
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login: React.FC = () => {
    const { language } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert(language === 'ar' ? "تم تسجيل الدخول بنجاح!" : "Logged in successfully!");
        } catch (err) {
            setError(language === 'ar' ? "عذراً، البريد الإلكتروني أو كلمة المرور غير صحيحة." : "Invalid email or password.");
        }
    };

    const isArabic = language === 'ar';
    const fontClass = isArabic ? 'font-arabic' : 'font-display';

    return (
        <section className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-stone-900 py-20 px-4">
            <div className="max-w-md w-full bg-white dark:bg-stone-800 p-8 shadow-xl border border-stone-100 dark:border-stone-700 rounded-sm">
                
                <h2 className={`text-3xl text-center text-stone-800 dark:text-stone-100 mb-8 ${fontClass}`}>
                    {isArabic ? 'تسجيل دخول المدير' : 'Admin Login'}
                </h2>

                {error && <p className="text-red-500 text-center mb-4 text-sm font-sans">{error}</p>}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className={`block text-xs uppercase tracking-widest text-stone-500 mb-2 ${isArabic ? 'font-arabic' : 'font-sans'}`}>
                            {isArabic ? 'البريد الإلكتروني' : 'Email'}
                        </label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 focus:outline-none focus:border-stone-500 text-stone-800 dark:text-stone-100 font-sans"
                            required
                        />
                    </div>

                    <div>
                        <label className={`block text-xs uppercase tracking-widest text-stone-500 mb-2 ${isArabic ? 'font-arabic' : 'font-sans'}`}>
                            {isArabic ? 'كلمة المرور' : 'Password'}
                        </label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 focus:outline-none focus:border-stone-500 text-stone-800 dark:text-stone-100 font-sans"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className={`w-full py-3 bg-stone-800 dark:bg-stone-100 text-white dark:text-stone-900 uppercase tracking-widest hover:bg-stone-700 dark:hover:bg-white transition ${fontClass}`}
                    >
                        {isArabic ? 'دخول' : 'Login'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Login;
