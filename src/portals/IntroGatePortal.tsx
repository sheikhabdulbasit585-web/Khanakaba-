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
  const [isLoaded, setIsLoaded] = useState(false);
  const apkDownloadUrl = 'https://median.co/share/yeqoork#apk';

  useEffect(() => {
    // Ensure default language is English upon entering Intro Gate
    setLanguage('en');
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, [setLanguage]);

  return (
    <div className={`min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden px-4 py-12 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'} dir-ltr`}>
      
      {/* Background Radiance & Glowing Particle Effect Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/45 via-black to-black pointer-events-none" />
      <div className="absolute top-0 w-full h-[600px] bg-gradient-to-b from-amber-500/20 via-amber-600/5 to-transparent blur-3xl pointer-events-none animate-pulse" />

      {/* Floating Glowing Particle Orbs */}
      <div className="absolute top-1/4 left-1/6 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-ping" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />

      {/* Main Hero Intro Container */}
      <div className="max-w-4xl w-full mx-auto text-center relative z-10 space-y-8 my-auto">
        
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

        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-bold uppercase tracking-widest shadow-xl shadow-amber-500/20 backdrop-blur-md">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Official Sacred Digital Gateway</span>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 drop-shadow-2xl font-sans">
            PROJECT TAGDEED
          </h1>
          <p className="text-lg sm:text-2xl font-bold text-slate-200 tracking-wide max-w-2xl mx-auto">
            The Ultimate Global Islamic Sanctuary &amp; Digital Portal Suite
          </p>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Welcome to PROJECT TAGDEED. Explore live sanctuaries from Makkah and Madinah, Holy Quran tilawat, AI Islamic scholars, daily prayers, Qibla compass, and complete digital download support.
        </p>

        {/* Action Buttons with Direct Website App Download Link & Enter Home */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <button
            onClick={() => setCurrentPortal('home')}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-2xl shadow-amber-500/30 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <span>Enter Website Home Page</span>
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
            <span className="relative z-10">Download Website App (APK)</span>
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
