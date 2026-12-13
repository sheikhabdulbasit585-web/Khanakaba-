import React, { useState, useEffect } from 'react';
import { PortalId, Language } from '../types';
import { Sparkles, Globe, Download, Compass, ShieldCheck, BookOpen, Video, Radio, Cpu, ArrowRight, ExternalLink, Smartphone } from 'lucide-react';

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
  const [isLoaded, setIsLoaded] = useState(false);
  const apkDownloadUrl = 'https://median.co/share/yeqoork#apk';

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const content = {
    en: {
      title: 'PROJECT TAGDEED',
      subtitle: 'The Ultimate Global Islamic Sanctuary & Digital Portal Suite',
      description: 'Welcome to PROJECT TAGDEED. Explore live sanctuaries from Makkah and Madinah, Holy Quran tilawat, AI Islamic scholars, daily prayers, Qibla compass, and complete digital download support.',
      enterHome: 'Enter Website Home Page',
      downloadApp: 'Download Website App (APK)',
      selectLang: 'Select Language / زبان منتخب کریں / اختيار اللغة',
      badge: 'Official Sacred Digital Gateway'
    },
    ur: {
      title: 'PROJECT TAGDEED',
      subtitle: 'عالمی اسلامی مرکز اور ڈیجیٹل پورٹل سوٹ',
      description: 'PROJECT TAGDEED میں خوش آمدید۔ مکہ اور مدینہ کی براہ راست نشریات، قرآن پاک تلاوت، اے آئی اسلامی اسکالرز، روزانہ نماز کے اوقات، قبلہ کمپاس، اور مکمل ڈیجیٹل ڈاؤن لوڈ سسٹم سے لطف اندوز ہوں۔',
      enterHome: 'ویب سائٹ ہوم پیج پر جائیں',
      downloadApp: 'ویب سائٹ ایپ ڈاؤن لوڈ کریں (APK)',
      selectLang: 'زبان منتخب کریں',
      badge: 'سرکاری مقدس ڈیجیٹل گیٹ وے'
    },
    ar: {
      title: 'PROJECT TAGDEED',
      subtitle: 'الملاذ الإسلامي العالمي المتكامل وبوابة الخدمات الرقمية',
      description: 'مرحباً بكم في PROJECT TAGDEED. استمتعوا بالبث المباشر من مكة المكرمة والمدينة المنورة، تلاوة القرآن الكريم، العلماء الأذكياء، مواقيت الصلاة، اتجاه القبلة، والتحميل الرقمي المتكامل.',
      enterHome: 'الدخول إلى الصفحة الرئيسية',
      downloadApp: 'تحميل تطبيق الموقع (APK)',
      selectLang: 'اختيار اللغة',
      badge: 'البوابة الرقمية الرسمية المعتمدة'
    }
  };

  const t = content[language] || content.en;

  return (
    <div className={`min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden px-4 py-12 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${language === 'ur' || language === 'ar' ? 'dir-rtl' : 'dir-ltr'}`}>
      
      {/* Background Radiance & Glowing Particle Effect Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/40 via-black to-black pointer-events-none" />
      <div className="absolute top-0 w-full h-[500px] bg-gradient-to-b from-amber-500/15 via-amber-600/5 to-transparent blur-3xl pointer-events-none animate-pulse" />

      {/* Floating Glowing Particle Orbs */}
      <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-ping" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />

      {/* Top Header / Language Switcher Bar */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-3 bg-slate-900/90 border border-amber-500/40 px-4 py-2 rounded-2xl backdrop-blur-md shadow-2xl transition-all duration-700">
        <Globe className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '12s' }} />
        <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{t.selectLang}</span>
        <div className="flex items-center gap-1 pl-2 border-l border-slate-700">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${language === 'en' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105' : 'text-slate-400 hover:text-white'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ur')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${language === 'ur' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105' : 'text-slate-400 hover:text-white'}`}
          >
            اردو
          </button>
          <button
            onClick={() => setLanguage('ar')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${language === 'ar' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105' : 'text-slate-400 hover:text-white'}`}
          >
            عربي
          </button>
        </div>
      </div>

      {/* Main Hero Intro Container */}
      <div className="max-w-4xl w-full mx-auto text-center relative z-10 space-y-8 my-auto">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-bold uppercase tracking-widest shadow-xl shadow-amber-500/20 backdrop-blur-md animate-bounce" style={{ animationDuration: '3s' }}>
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
          {t.badge}
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 drop-shadow-2xl font-arabic">
            {t.title}
          </h1>
          <p className="text-lg sm:text-2xl font-bold text-slate-200 tracking-wide max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t.description}
        </p>

        {/* Action Buttons with Direct Website App Download Link & Enter Home */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <button
            onClick={() => setCurrentPortal('home')}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-2xl shadow-amber-500/30 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <span>{t.enterHome}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-amber-500/60 text-amber-300 font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-2xl shadow-amber-500/20 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer relative group"
          >
            <div className="absolute inset-0 rounded-2xl bg-amber-500/10 blur-md group-hover:bg-amber-500/25 transition-all" />
            <Smartphone className="w-5 h-5 text-amber-400 relative z-10 animate-pulse" />
            <span className="relative z-10">{t.downloadApp}</span>
            <ExternalLink className="w-4 h-4 text-amber-400 relative z-10" />
          </a>
        </div>

      </div>

      {/* Footer copyright on intro gate */}
      <div className="absolute bottom-6 text-center text-[10px] text-neutral-500 font-mono uppercase tracking-widest">
        © 2027 PROJECT TAGDEED. ALL RIGHTS RESERVED.
      </div>

    </div>
  );
};
