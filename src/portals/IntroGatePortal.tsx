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
  setLanguage
}) => {
  const [isLoaded, setIsLoaded] = useState(true);
  const apkDownloadUrl = 'https://median.co/share/yeqoork#apk';

  useEffect(() => {
    setLanguage('en');
  }, [setLanguage]);

  const all16PortalNames = [
    '01. Live Khana Kaba Collection',
    '02. Live Madina Monevra Collection',
    '03. Best Imams in Holy Quran',
    '04. Holy Quran with Audio',
    '05. Live Islamic Media Collection',
    '06. Islamic Digital World',
    '07. Best Hadith Collection',
    '08. Hisnul Muslim Collection',
    '09. Digital Tasbeeh Collection',
    '10. Islamic Content Collection',
    '11. Islamic Quiz Collection',
    '12. Knowledge Collection for Islam',
    '13. AI Dream Collection',
    '14. Best Islamic App Collection',
    '15. Support Agency for Admin',
    '16. Tajdeed AI – Central Intelligence'
  ];

  return (
    <div className={`min-h-screen bg-black text-white flex flex-col items-center justify-between relative overflow-hidden px-4 py-8 sm:py-12 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'} dir-ltr`}>
      
      {/* Background Radiance & Glowing Particle Effect Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/45 via-black to-black pointer-events-none" />
      <div className="absolute top-0 w-full h-[600px] bg-gradient-to-b from-amber-500/20 via-amber-600/5 to-transparent blur-3xl pointer-events-none animate-pulse" />

      {/* Floating Glowing Particle Orbs */}
      <div className="absolute top-1/4 left-1/6 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-ping" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />

      {/* 1. FIRST (TOP): Website App Download Link & Launch Banner */}
      <div className="w-full max-w-4xl mx-auto text-center relative z-10 space-y-6 pt-4">
        
        {/* Official Launch Announcement Banner */}
        <div className="mx-auto max-w-2xl px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-amber-500/20 border-2 border-amber-400/60 text-amber-300 shadow-2xl shadow-amber-500/30 backdrop-blur-xl animate-pulse space-y-1">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-black uppercase tracking-widest text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>🎉 PROJECT TAGDEED – OFFICIALLY LAUNCHED!</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-200">
            Welcome to the New &amp; Upgraded Digital Islamic Experience.
          </p>
        </div>

        {/* Website App Download Link (APK) prominently placed at the very top */}
        <div className="flex justify-center">
          <a
            href={apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-black font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-2xl shadow-amber-500/30 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer relative group"
          >
            <Smartphone className="w-5 h-5 text-black animate-pulse" />
            <span>Download Website Standalone App (APK)</span>
            <ExternalLink className="w-4 h-4 text-black" />
          </a>
        </div>

      </div>

      {/* 2. MIDDLE: Detailed Introduction to Website */}
      <div className="max-w-4xl w-full mx-auto text-center relative z-10 space-y-6 my-auto py-8">
        
        <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-bold uppercase tracking-widest shadow-xl backdrop-blur-md">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Official Sacred Digital Gateway</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 drop-shadow-2xl">
            PROJECT TAGDEED
          </h1>
          <p className="text-lg sm:text-2xl font-bold text-slate-200 tracking-wide max-w-2xl mx-auto">
            The Ultimate Global Islamic Sanctuary &amp; Digital Portal Suite
          </p>
        </div>

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Welcome to PROJECT TAGDEED. Explore 16 comprehensive portals featuring 24/7 live HD sanctuaries from Makkah and Madinah, Holy Quran tilawat with Uthmani script and Urdu/English Tarjuma, 10,000 verified Hadiths, Hisnul Muslim supplications, Digital Tasbeeh, Hajj &amp; Umrah guides, and TAJDEED AI – Central Intelligence with specialized agents and smart home IoT support.
        </p>

        <div className="pt-2">
          <button
            onClick={() => { setCurrentPortal('home'); window.scrollTo(0, 0); }}
            className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500/60 text-emerald-300 font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-2xl transition-all cursor-pointer"
          >
            <span>Enter Complete Website Home Page (All Portals)</span>
          </button>
        </div>

      </div>

      {/* 3. BOTTOM: Portal Names List (Non-interactive names list on Intro Gate as requested) */}
      <div className="w-full max-w-5xl mx-auto relative z-10 space-y-3 pb-8">
        <div className="text-center">
          <h3 className="text-xs font-black uppercase tracking-widest text-amber-400">Featured Platform Portals (16 Official Portal Names)</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          {all16PortalNames.map((pName, idx) => (
            <div
              key={idx}
              className="p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-[10px] font-bold text-slate-300 uppercase tracking-tight flex items-center justify-center space-x-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              <span className="truncate">{pName}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer copyright on intro gate */}
      <div className="w-full text-center text-[9px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-widest space-y-1 relative z-10 pt-4 border-t border-slate-800/80">
        <p>© 2027 PROJECT TAGDEED. ALL RIGHTS RESERVED.</p>
        <p className="text-amber-400 font-bold">2027 ALL RIGHTS RESERVED TO LAUNCH WEBSITE IN (SAB ISLAMIC GROUP OF STATE IN UNIVERSE OF ALL WORLD 🌎)</p>
      </div>

    </div>
  );
};
