import React from 'react';
import { PortalId } from '../types';
import { Heart, Send, Globe, Mail, Shield, Search, Download, Smartphone, X, ArrowRight, Sparkles } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';
import { BottomSpiritualFeatures } from './BottomSpiritualFeatures';

interface FooterProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPortal }) => {
  const [emailSub, setEmailSub] = React.useState('');
  const [subSuccess, setSubSuccess] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub.trim()) {
      setSubSuccess(true);
      sendEmailNotification({
        subject: 'New Newsletter Subscriber',
        message: `New user subscribed to KHANA KABA updates with email: ${emailSub}`
      });
      setEmailSub('');
      setTimeout(() => setSubSuccess(false), 5000);
    }
  };

  // Website Bottom Search Bar State
  const [bottomSearch, setBottomSearch] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState<string>('all');

  const bottomSearchIndex = [
    { id: 'quran' as PortalId, title: 'Holy Quran (114 Surahs)', desc: 'Arabic Uthmani text, Urdu & English Tarjuma, Famous Reciters, Hifz Memorization & AI Tafsir', category: 'quran' },
    { id: 'tilawat' as PortalId, title: 'Imam Tilawat Audio Vault', desc: 'Audio recitations by Al-Sudais, Al-Shuraim, Al-Afasy, Al-Ghamdi & Al-Husary', category: 'quran' },
    { id: 'live-kaaba' as PortalId, title: 'Live Kaaba 24/7 Makkah Stream', desc: 'Masjid al-Haram continuous live high-definition broadcast directly from Makkah', category: 'sanctuaries' },
    { id: 'live-madinah' as PortalId, title: 'Live Madinah 24/7 Stream', desc: 'Masjid Nabawi continuous live broadcast from Madinah Munawwarah', category: 'sanctuaries' },
    { id: 'makkah-madinah-hub' as PortalId, title: 'Makkah & Madinah Dual Hub', desc: 'Comprehensive exploration of both sacred sanctuaries and historical Ziyarat landmarks', category: 'sanctuaries' },
    { id: 'madinah-munawwarah-hub' as PortalId, title: 'Madinah 25 Portals Hub', desc: '25 specialized portals for Masjid Nabawi, Roza-e-Rasool ﷺ, Jannat ul Baqi & Uhud', category: 'sanctuaries' },
    { id: 'three-kaaba' as PortalId, title: '3D Interactive Kaaba', desc: 'WebGL 3D interactive model of the Holy Kaaba with dynamic lighting controls', category: 'sanctuaries' },
    { id: 'hajj-umrah-guide' as PortalId, title: 'Hajj & Umrah Pilgrimage Guide', desc: 'Detailed step-by-step rituals, Ihram guide, Tawaf and Sa\'i instructions', category: 'sanctuaries' },
    { id: 'daily-islamic-quote' as PortalId, title: 'Daily Islamic Quote (Gemini AI)', desc: 'Fresh daily Quranic Ayah, Sahih Hadith, and deep spiritual reflections by Gemini AI', category: 'hadith' },
    { id: 'hadith' as PortalId, title: '10,000 Verified Hadith Compendium', desc: 'Sahih Bukhari, Sahih Muslim, Sunan Abi Dawood, Jami at-Tirmidhi and Kutub al-Sittah', category: 'hadith' },
    { id: 'daily-hadith' as PortalId, title: 'Daily Hadith Scholar', desc: 'Authentic daily Hadiths with scholar commentary and practical action items', category: 'hadith' },
    { id: 'hisnul-muslim' as PortalId, title: 'Hisnul Muslim (حصن المسلم)', desc: 'Morning & evening Azkar, authentic fortress of the Muslim supplications with audio', category: 'hadith' },
    { id: 'tasbeeh' as PortalId, title: 'Digital Tasbeeh Counter', desc: 'Interactive Dhikr counter with custom targets, sound effects, and haptic feedback', category: 'tools' },
    { id: 'prayer-times' as PortalId, title: 'Prayer Times & Qibla Compass', desc: 'Worldwide accurate prayer timetables, Fajr to Isha countdowns, and GPS Qibla finder', category: 'tools' },
    { id: 'zakat' as PortalId, title: 'Zakat Calculator & Masarif Rules', desc: 'Automated Nisab calculation for gold, silver, cash, investments and 8 Masarif beneficiaries', category: 'tools' },
    { id: 'islamic-apps-content' as PortalId, title: 'Islamic Apps Directory & APK', desc: 'Verified Islamic Android apps and direct high-speed APK download', category: 'apps' },
    { id: 'islamic-mcq-portal' as PortalId, title: '10,000+ MCQs & AI Generator', desc: 'Comprehensive Islamic quiz testing engine and AI MCQ generator for all levels', category: 'ai' },
    { id: 'ai-chat' as PortalId, title: 'Gemini AI Islamic Scholar Chat', desc: 'Ask authenticated questions regarding Islamic history, Quran, and Fiqh', category: 'ai' },
    { id: 'all-portals-live' as PortalId, title: 'All Portals Live Directory (40+)', desc: 'Full interactive directory with direct deep-links to all 40+ Islamic portals', category: 'apps' },
  ];

  const filteredPortals = bottomSearchIndex.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesQuery = !bottomSearch.trim() || 
      item.title.toLowerCase().includes(bottomSearch.toLowerCase()) ||
      item.desc.toLowerCase().includes(bottomSearch.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handlePortalSelect = (id: PortalId) => {
    setCurrentPortal(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a0a0a] border-t-2 border-red-600 pt-16 pb-12 text-neutral-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* ======================================================== */}
        {/* WEBSITE BOTTOM SEARCH OPTION (User Request)             */}
        {/* ======================================================== */}
        <div className="bg-[#121212] border border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-neutral-800">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                  WEBSITE BOTTOM SEARCH // GLOBAL DIRECTORY
                </span>
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">
                SEARCH ALL 40+ ISLAMIC PORTALS & SECTIONS
              </h3>
              <p className="text-xs text-neutral-400">
                Explore the Holy Quran (114 Surahs), live streams, Hadith books, prayer timetables, and download tools from the website bottom.
              </p>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'ALL' },
                { id: 'quran', label: 'QURAN' },
                { id: 'sanctuaries', label: 'SANCTUARIES' },
                { id: 'hadith', label: 'HADITH' },
                { id: 'tools', label: 'TOOLS' },
                { id: 'apps', label: 'APPS & APK' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-500'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-red-500" />
            <input
              type="text"
              value={bottomSearch}
              onChange={(e) => setBottomSearch(e.target.value)}
              placeholder="SEARCH BY SURAH, HADITH, KAABA, PRAYER TIMES, ZAKAT, APP, APK..."
              className="w-full pl-12 pr-12 py-3.5 bg-[#181818] border border-neutral-700 rounded-md text-xs sm:text-sm font-bold uppercase tracking-wider text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors shadow-inner"
            />
            {bottomSearch && (
              <button
                onClick={() => setBottomSearch('')}
                className="absolute right-4 top-3.5 text-neutral-400 hover:text-white p-0.5 rounded cursor-pointer"
                title="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Live Search Portal Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1">
            {filteredPortals.map((item) => (
              <button
                key={item.id}
                onClick={() => handlePortalSelect(item.id)}
                className="w-full text-left p-3.5 rounded-md bg-[#161616] border border-neutral-800 hover:border-red-600 hover:bg-[#1c1c1c] transition-all flex flex-col justify-between space-y-1.5 group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white group-hover:text-red-500 uppercase tracking-wider truncate">
                    {item.title}
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-neutral-800 text-red-400 font-bold uppercase tracking-widest shrink-0 ml-2">
                    {item.category}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
                <div className="pt-1 flex items-center space-x-1 text-[10px] text-red-500 font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  <span>Open Portal</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>

          {filteredPortals.length === 0 && (
            <div className="py-8 text-center text-xs text-neutral-500 uppercase tracking-widest">
              No matching portals found for "{bottomSearch}". Try searching "Quran", "Kaaba", "Hadith", or "APK".
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* OFFICIAL ANDROID APP DOWNLOAD BANNER (User Request)     */}
        {/* Link: https://median.co/share/zpaqenn#apk                 */}
        {/* ======================================================== */}
        <div className="bg-gradient-to-r from-[#141414] via-[#1a1111] to-[#141414] border-2 border-red-600/60 rounded-md p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="w-14 h-14 rounded-md bg-red-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30">
              <Smartphone className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-widest bg-red-600/20 text-red-500 px-2.5 py-0.5 rounded border border-red-600/30">
                  OFFICIAL APK // MEDIAN.CO
                </span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  ● Verified Safe & Fast
                </span>
              </div>
              <h4 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider">
                DOWNLOAD KHANA KABA OFFICIAL ANDROID APP (APK)
              </h4>
              <p className="text-xs text-neutral-400 max-w-2xl">
                Get full standalone Android access to 24/7 Live Kaaba & Madinah broadcasts, Holy Quran 114 Surahs with audio reciters, prayer alerts, and digital Tasbeeh. 100% Free & Ad-Free.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href="https://median.co/share/zpaqenn#apk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-md bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2.5 shadow-lg shadow-red-600/30 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 animate-bounce" />
              <span>DOWNLOAD ANDROID APK</span>
            </a>
            <button
              onClick={() => handlePortalSelect('islamic-apps-content')}
              className="w-full sm:w-auto px-5 py-3.5 rounded-md bg-neutral-900 border border-neutral-700 hover:border-red-600 text-neutral-300 hover:text-white font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-red-500" />
              <span>MORE ISLAMIC APPS</span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* NEW FEATURES IN WEBSITE BOTTOM (User Request)            */}
        {/* Live Makkah Clock, Tilawat Radio, Duas Vault, Tasbeeh & FAQ */}
        {/* ======================================================== */}
        <BottomSpiritualFeatures setCurrentPortal={setCurrentPortal} />

        {/* Newsletter Box (International.com Industrial Precision) */}
        <div className="bg-[#121212] border border-neutral-800 border-l-4 border-l-red-600 rounded-md p-8 sm:p-10 mb-16 shadow-md">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-red-600 block">
              STAY INFORMED // DIRECT NOTIFICATIONS
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
              SUBSCRIBE TO KHANA KABA DISPATCHES
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-normal">
              Receive verified updates regarding live Kaaba satellite streams, prayer timetables, Quranic recitations, and platform enhancements.
            </p>

            {subSuccess ? (
              <div className="bg-neutral-900 border border-red-600 text-white px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider">
                JazakAllah Khair! Subscribed successfully. Notification sent to sheikhabdulbasit585@gmail.com.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <input
                  type="email"
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  placeholder="ENTER YOUR EMAIL ADDRESS..."
                  required
                  className="px-5 py-3 rounded-md bg-[#1a1a1a] border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 flex-1 max-w-md text-xs font-bold uppercase tracking-wider"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-md bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>SUBSCRIBE</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-md bg-red-600 flex items-center justify-center text-white font-black text-lg font-arabic shadow-sm">
                ك
              </div>
              <div>
                <h4 className="text-base font-black text-white uppercase tracking-widest">KHANA KABA</h4>
                <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">GLOBAL ISLAMIC PLATFORM</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400 font-normal">
              A comprehensive digital Islamic platform providing access to the Holy Quran, Ziyarat videos, prayer times, digital Tasbeeh, and authentic daily Azkar.
            </p>
            <div className="border border-neutral-800 bg-[#141414] p-3 rounded-md text-[11px] text-neutral-300 flex items-center space-x-2">
              <Shield className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>All alerts routed to sheikhabdulbasit585@gmail.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-xs font-black text-white mb-4 uppercase tracking-widest border-b border-neutral-800 pb-2">
              MAIN PLATFORMS
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => { setCurrentPortal('all-portals-live'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors font-black text-red-500 flex items-center space-x-1.5 uppercase tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                  <span>ALL PORTALS LIVE (40+)</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('daily-islamic-quote'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors font-bold uppercase tracking-wide text-neutral-300">
                  Daily Islamic Quote (Gemini AI)
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('quran'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Holy Quran (114 Surahs)
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('tilawat'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Quran Tilawat & Reciters
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('prayer-times'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Prayer Times & Calendar
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('hisnul-muslim'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Hisnul Muslim (حصن المسلم)
                </button>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h5 className="text-xs font-black text-white mb-4 uppercase tracking-widest border-b border-neutral-800 pb-2">
              SANCTUARIES & HUBS
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => { setCurrentPortal('live-kaaba'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Live Kaaba Broadcast 24/7
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('live-madinah'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Live Madinah Broadcast 24/7
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('madinah-munawwarah-hub'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Madinah 25 Portals Hub
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('three-kaaba'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  3D Interactive Kaaba
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('islamic-apps-content'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Islamic Apps Directory
                </button>
              </li>
              <li>
                <a 
                  href="https://median.co/share/zpaqenn#apk" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-red-400 text-red-500 transition-colors font-bold uppercase tracking-wide flex items-center space-x-1.5"
                >
                  <Download className="w-3 h-3 text-red-500" />
                  <span>Download App APK</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h5 className="text-xs font-black text-white mb-4 uppercase tracking-widest border-b border-neutral-800 pb-2">
              SYSTEM & POLICIES
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => { setCurrentPortal('islamic-mcq-portal'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  10,000+ MCQs & Quiz Hub
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('support'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Support System & Help
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('contact'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('privacy'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPortal('terms'); window.scrollTo(0,0); }} className="hover:text-red-500 transition-colors uppercase tracking-wide text-neutral-300">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Closing Copyright */}
        <div className="border-t border-neutral-800 pt-8 text-center space-y-3 font-mono text-[11px] text-neutral-500">
          <p className="text-neutral-300 font-arabic text-sm italic">
            "جَعَلَ اللَّهُ الْكَعْبَةَ الْبَيْتَ الْحَرَامَ قِيَامًا لِّلنَّاسِ"
          </p>
          <p className="uppercase tracking-widest">
            © 2026 KHANA KABA. ALL RIGHTS RESERVED. BUILT FOR MUSLIMS WORLDWIDE.
          </p>
        </div>

      </div>
    </footer>
  );
};
