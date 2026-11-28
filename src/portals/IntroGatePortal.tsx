import React from 'react';
import { PortalId, Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { Sparkles, ArrowRight, Globe, CheckCircle2, BookOpen, ShieldCheck, Radio, Download, Smartphone } from 'lucide-react';

interface IntroGatePortalProps {
  setCurrentPortal: (portal: PortalId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const IntroGatePortal: React.FC<IntroGatePortalProps> = ({ 
  setCurrentPortal, 
  language, 
  setLanguage 
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleEnterHome = () => {
    setCurrentPortal('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-red-50/50 to-stone-50 dark:from-[#0f0203] dark:via-[#1a0507] dark:to-[#0f0203] text-slate-900 dark:text-red-50 flex flex-col justify-between selection:bg-red-600 selection:text-white animate-fadeIn relative overflow-hidden">
      
      {/* Immersive Spiritual Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=2400" 
          alt="Kaaba Sanctuary Backdrop" 
          className="w-full h-full object-cover object-center filter brightness-110 contrast-125 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-red-50/70 to-white dark:from-[#0f0203]/95 dark:via-[#1a0507]/85 dark:to-[#0f0203]"></div>
      </div>

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-red-500/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Entrance Bar with Language Selector */}
      <header className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-white/90 dark:bg-[#180507]/90 border border-red-200 dark:border-red-900/80 rounded-2xl p-4 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4 shadow-xl shadow-red-500/5">
          
          {/* Logo badge */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 via-red-700 to-red-800 p-0.5 shadow-lg shadow-red-600/30 flex items-center justify-center">
              <div className="w-full h-full bg-white dark:bg-[#1a0507] rounded-[10px] flex items-center justify-center">
                <span className="text-red-600 dark:text-red-400 font-bold text-xs font-arabic tracking-tighter">ميزات</span>
              </div>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white tracking-wider">{t.brandTitle}</p>
              <p className="text-[9px] text-red-600 dark:text-red-400 font-medium tracking-widest uppercase">{t.brandSubtitle}</p>
            </div>
          </div>

          {/* Prominent Language Switcher right on the Gate */}
          <div className="flex items-center space-x-1 sm:space-x-2 bg-stone-50 dark:bg-[#120305] p-1.5 rounded-xl border border-red-200 dark:border-red-900/60 shadow-inner">
            <div className="hidden sm:flex items-center space-x-1 px-2 text-xs font-bold text-red-700 dark:text-red-400">
              <Globe className="w-3.5 h-3.5" />
              <span>{t.languageSelectLabel}:</span>
            </div>

            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                language === 'en'
                  ? 'bg-red-600 text-white shadow-md font-extrabold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-red-600 hover:bg-white dark:hover:bg-[#1a0507]'
              }`}
            >
              <span>🇬🇧 English</span>
            </button>

            <button
              onClick={() => setLanguage('ur')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                language === 'ur'
                  ? 'bg-red-600 text-white shadow-md font-extrabold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-red-600 hover:bg-white dark:hover:bg-[#1a0507]'
              }`}
            >
              <span className="font-arabic">🇵🇰 اردو</span>
            </button>

            <button
              onClick={() => setLanguage('ar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                language === 'ar'
                  ? 'bg-red-600 text-white shadow-md font-extrabold'
                  : 'text-slate-700 dark:text-slate-300 hover:text-red-600 hover:bg-white dark:hover:bg-[#1a0507]'
              }`}
            >
              <span className="font-arabic">🇸🇦 العربية</span>
            </button>
          </div>

          {/* Direct Home Link */}
          <button
            onClick={handleEnterHome}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 text-white text-xs font-bold transition-all shadow-md shadow-red-600/30"
          >
            <span>{t.enterPortal}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Introduction Gate Body (White & Red Royal Portal Design) */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center space-y-8">
        
        {/* Sacred Bismillah Badge */}
        <div className="inline-flex items-center space-x-3 bg-white/95 dark:bg-[#180507]/95 border-2 border-red-500/70 px-8 py-3 rounded-full text-red-600 dark:text-red-400 shadow-xl shadow-red-500/10 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
          <span className="font-arabic text-xl sm:text-2xl font-bold tracking-widest">{t.bismillah}</span>
          <span className="bg-red-600/10 text-red-700 dark:text-red-300 border border-red-500/30 px-3 py-0.5 rounded-full text-[10px] uppercase font-black tracking-widest hidden sm:inline">
            OFFICIAL GATEWAY
          </span>
        </div>

        {/* Portal Name & Calligraphic Titles */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-red-700 via-red-600 to-red-800 bg-clip-text text-transparent dark:from-red-400 dark:via-red-300 dark:to-white tracking-widest font-sans drop-shadow-sm">
            {t.brandTitle}
          </h1>
          <p className="text-2xl sm:text-3xl font-extrabold font-arabic text-red-600 dark:text-red-400 tracking-wide drop-shadow-sm">
            {t.introGateSubtitle}
          </p>
        </div>

        {/* Royal Overview Card */}
        <div className="max-w-2xl mx-auto bg-white/95 dark:bg-[#180507]/95 border-2 border-red-200 dark:border-red-900/60 rounded-3xl p-8 sm:p-10 backdrop-blur-xl shadow-2xl shadow-red-500/5 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-light relative z-10">
            {t.introGateDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-red-700 dark:text-red-300 relative z-10">
            <div className="bg-red-50/60 dark:bg-[#120305] border border-red-200/80 dark:border-red-900/60 p-3 rounded-2xl flex items-center space-x-2.5 text-left">
              <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
              <span className="text-slate-800 dark:text-slate-200">24/7 Live Makkah & Madinah Streams</span>
            </div>
            <div className="bg-red-50/60 dark:bg-[#120305] border border-red-200/80 dark:border-red-900/60 p-3 rounded-2xl flex items-center space-x-2.5 text-left">
              <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
              <span className="text-slate-800 dark:text-slate-200">Holy Quran with World Imams</span>
            </div>
            <div className="bg-red-50/60 dark:bg-[#120305] border border-red-200/80 dark:border-red-900/60 p-3 rounded-2xl flex items-center space-x-2.5 text-left">
              <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
              <span className="text-slate-800 dark:text-slate-200">Hisnul Muslim Authentic Duas</span>
            </div>
            <div className="bg-red-50/60 dark:bg-[#120305] border border-red-200/80 dark:border-red-900/60 p-3 rounded-2xl flex items-center space-x-2.5 text-left">
              <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
              <span className="text-slate-800 dark:text-slate-200">Gemini AI Islamic Scholar Assistant</span>
            </div>
          </div>
        </div>

        {/* The Grand "ENTER SANCTUARY & HOME PAGE" Launch CTA + APK Download */}
        <div className="pt-6 flex flex-col items-center space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              onClick={handleEnterHome}
              className="w-full sm:w-auto px-10 sm:px-14 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-black text-sm sm:text-base uppercase tracking-widest shadow-[0_0_40px_rgba(220,38,38,0.35)] transform hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-3.5 border-2 border-red-400 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-white animate-bounce" />
              <span>{t.introGateEnterBtn}</span>
              <ArrowRight className="w-5 h-5 text-white" />
            </button>

            <a
              href="https://median.co/share/zpaqenn#apk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 sm:py-5 rounded-2xl bg-[#141414] hover:bg-[#1f1f1f] border-2 border-red-600 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transform hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
            >
              <Download className="w-4 h-4 text-red-500 animate-pulse" />
              <span>DOWNLOAD APP (APK)</span>
            </a>
          </div>
          
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {language === 'ur' ? 'کلک کریں اور تمام اسلامی پورٹلز کا تجربہ کریں یا اینڈرائیڈ APK ڈاؤن لوڈ کریں' : language === 'ar' ? 'انقر للدخول مباشرة إلى الصفحة الرئيسية واستكشاف البوابات أو تحميل التطبيق' : 'Enter the complete platform or download the official Android APK directly'}
          </p>
        </div>

      </main>

      {/* Footer copyright */}
      <footer className="relative z-10 py-6 border-t border-red-100 dark:border-red-950/60 text-center text-xs text-slate-500">
        <p>© 2026 ISLAMIC CONTENT FEATURES. All rights reserved. Primary Notifications Email: sheikhabdulbasit585@gmail.com</p>
      </footer>

    </div>
  );
};
