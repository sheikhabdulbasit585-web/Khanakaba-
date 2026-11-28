import React, { useState } from 'react';
import { PortalId, Language } from '../types';
import { 
  Sparkles, ArrowRight, Radio, BookOpen, Clock, Disc, Video, Calculator, 
  Trophy, Search, ShieldCheck, Bot, Building2, Globe, Compass, 
  Heart, Sun, Star, CheckCircle2, Smartphone, Quote, Download, Mic,
  Image as ImageIcon, History, Newspaper, User, Mail, Info, Shield, HelpCircle
} from 'lucide-react';
import { TRANSLATIONS, PORTAL_TRANSLATIONS } from '../utils/translations';

interface HomePortalProps {
  setCurrentPortal: (portal: PortalId) => void;
  language?: Language;
}

type PortalCategory = 'all' | 'sanctuaries' | 'quran' | 'hadith' | 'ai' | 'tools' | 'more';

export const HomePortal: React.FC<HomePortalProps> = ({ setCurrentPortal, language = 'en' }) => {
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<PortalCategory>('all');
  const [isListening, setIsListening] = useState(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please try Chrome, Edge, or Safari.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setGlobalSearchQuery(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  const portalsList: {
    id: PortalId;
    title: string;
    desc: string;
    icon: React.ReactNode;
    category: PortalCategory;
    tags: string[];
    badge?: string;
  }[] = [
    { 
      id: 'live-kaaba', 
      title: 'Live Kaaba 24/7 (Masjid al-Haram)', 
      desc: 'Uninterrupted 24/7 HD satellite broadcast from the Holy Kaaba in Makkah with live Tawaf and Azan', 
      icon: <Radio className="w-6 h-6 text-red-600 animate-pulse" />, 
      category: 'sanctuaries', 
      tags: ['Live Tawaf', 'Makkah', 'Masjid al-Haram', 'HD 24/7'],
      badge: 'Live 24/7'
    },
    { 
      id: 'live-madinah', 
      title: 'Live Madinah 24/7 (Masjid Nabawi)', 
      desc: 'Continuous serene satellite live stream of the Prophet’s Mosque, Green Dome and prayers in Madinah', 
      icon: <Video className="w-6 h-6 text-red-500 animate-pulse" />, 
      category: 'sanctuaries', 
      tags: ['Masjid Nabawi', 'Green Dome', 'Madinah', 'Live 24/7'],
      badge: 'Live 24/7'
    },
    { 
      id: 'makkah-madinah-hub', 
      title: 'Makkah & Madinah Sanctuaries Hub', 
      desc: 'Unified dual-sanctuary portal for Masjid al-Haram, Masjid Nabawi, and holy pilgrimage destinations', 
      icon: <Building2 className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['Dual Sanctuaries', 'Sacred Sites', 'Pilgrimage'],
      badge: 'Dual Hub'
    },
    { 
      id: 'madinah-munawwarah-hub', 
      title: 'Madinah Munawwarah Hub (25 Portals)', 
      desc: 'Comprehensive gateway containing 25 dedicated Ziyarat portals for historical landmarks of Madinah', 
      icon: <Building2 className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['25 Ziyarat', 'Uhud', 'Quba', 'Baqi'],
      badge: '25 Portals'
    },
    { 
      id: 'three-kaaba', 
      title: '3D Interactive Kaaba Studio', 
      desc: 'Interactive 3D procedural WebGL lighting model of the Holy Kaaba with dynamic camera and lighting controls', 
      icon: <Sparkles className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['3D WebGL', 'Lighting', 'Interactive Studio'],
      badge: '3D WebGL'
    },
    { 
      id: 'hajj-umrah-guide', 
      title: 'Hajj & Umrah Step-by-Step Guide', 
      desc: 'Comprehensive interactive guide detailing every sacred ritual from Ihram, Tawaf, Sa\'i, to Arafat & Muzdalifah', 
      icon: <Compass className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['Ihram', 'Tawaf', 'Sa\'i', 'Arafat', 'Rituals'],
      badge: 'Complete Guide'
    },
    { 
      id: 'ziyarat', 
      title: 'Sacred Ziyarat Video Vault', 
      desc: 'Curated 4K educational video walk-throughs of holy Islamic monuments in Makkah, Madinah & Jerusalem', 
      icon: <Video className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['4K Video', 'Historic Sites', 'Virtual Tour']
    },
    { 
      id: 'makkah', 
      title: 'Makkah al-Mukarramah Info & History', 
      desc: 'In-depth historical archive of Makkah, the Holy Kaaba reconstruction milestones, and sacred valleys', 
      icon: <Building2 className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['History', 'Holy Kaaba', 'Sacred Valley']
    },
    { 
      id: 'madinah', 
      title: 'Madinah al-Munawwarah Historical Archive', 
      desc: 'Sacred heritage, historical maps, and spiritual virtues of Madinah al-Munawwarah', 
      icon: <Building2 className="w-6 h-6 text-red-600" />, 
      category: 'sanctuaries', 
      tags: ['History', 'Prophetic City', 'Heritage']
    },

    // QURAN & AUDIO
    { 
      id: 'quran', 
      title: 'Holy Quran (114 Surahs)', 
      desc: 'Complete 114 Surahs with Uthmani script, Urdu & English translations, Hifz Memorization Mode & Gemini AI Tafsir', 
      icon: <BookOpen className="w-6 h-6 text-red-600" />, 
      category: 'quran', 
      tags: ['114 Surahs', 'AI Tafsir', 'Hifz Mode', 'Audio'],
      badge: '114 Surahs'
    },
    { 
      id: 'tilawat', 
      title: 'Imam Tilawat Audio Vault', 
      desc: 'Studio-quality Tilawat audio archives by Sudais, Shuraim, Al-Afasy, Al-Ghamdi, and Abdul Basit', 
      icon: <Disc className="w-6 h-6 text-red-600" />, 
      category: 'quran', 
      tags: ['World Reciters', 'High-Res Audio', 'Continuous Play'],
      badge: 'World Imams'
    },
    { 
      id: 'eid', 
      title: 'Eid & Al-Sudais Takbeerat Portal', 
      desc: 'Celebration Takbeerat, Eid Khutbah archives, and Sheikh Abdul Rahman Al-Sudais historic audio vault', 
      icon: <Sparkles className="w-6 h-6 text-red-600" />, 
      category: 'quran', 
      tags: ['Takbeerat', 'Sudais Vault', 'Eid Specials']
    },

    // HADITH & DUAS
    { 
      id: 'hadith', 
      title: '10,000 Verified Hadith Compendium', 
      desc: 'Search through 10,000 verified Hadiths across Sahih Bukhari, Muslim, Tirmidhi, Abu Dawud, and Ibn Majah', 
      icon: <BookOpen className="w-6 h-6 text-red-600" />, 
      category: 'hadith', 
      tags: ['Sahih Bukhari', 'Sahih Muslim', '10k Hadith', 'Search'],
      badge: '10k Hadith'
    },
    { 
      id: 'daily-hadith', 
      title: 'Daily Hadith (Gemini AI Scholar)', 
      desc: 'Authentic daily prophetic traditions with scholar commentary, Sanad authentication, and life action steps', 
      icon: <Sparkles className="w-6 h-6 text-red-600" />, 
      category: 'hadith', 
      tags: ['Daily Hadith', 'AI Scholar', 'Action Items']
    },
    { 
      id: 'daily-islamic-quote', 
      title: 'Daily Islamic Quote (Gemini AI)', 
      desc: 'Daily Quranic Ayah & Sahih Hadith with actionable spiritual reflection powered by Google Gemini AI', 
      icon: <Quote className="w-6 h-6 text-red-600" />, 
      category: 'hadith', 
      tags: ['Daily Wisdom', 'Gemini AI', 'Ayah & Hadith'],
      badge: 'Gemini AI Quote'
    },
    { 
      id: 'hisnul-muslim', 
      title: 'Hisnul Muslim (حصن المسلم)', 
      desc: 'Complete authentic daily supplications, morning & evening azkar, and protection prayers by Sheikh Al-Qahtani', 
      icon: <ShieldCheck className="w-6 h-6 text-red-600" />, 
      category: 'hadith', 
      tags: ['Morning Azkar', 'Evening Azkar', 'Fortress of Muslim'],
      badge: '100+ Duas'
    },

    // TOOLS & WORSHIP
    { 
      id: 'prayer-times', 
      title: 'Prayer Times & Qibla Compass', 
      desc: 'Accurate prayer timetables for worldwide cities with Fajr-Isha countdowns and real-time GPS Qibla compass alignment', 
      icon: <Clock className="w-6 h-6 text-red-600" />, 
      category: 'tools', 
      tags: ['Salah Timetable', 'GPS Qibla', 'Athan Alerts']
    },
    { 
      id: 'tasbeeh', 
      title: 'Digital Tasbeeh Counter', 
      desc: 'Interactive Dhikr counter with haptic feedback, custom targets, sound effects, and 30-day analytics history', 
      icon: <Disc className="w-6 h-6 text-red-600" />, 
      category: 'tools', 
      tags: ['Dhikr Counter', 'Haptics', 'History Stats']
    },
    { 
      id: 'zakat', 
      title: 'Zakat Calculator & Masarif Rules', 
      desc: 'Accurate annual Zakat calculator for gold, silver, cash, investments, and 8 Quranic Masarif distribution rules', 
      icon: <Calculator className="w-6 h-6 text-red-600" />, 
      category: 'tools', 
      tags: ['Nisab Gold/Silver', '8 Masarif', 'Asset Audit']
    },
    { 
      id: 'islamic-content-studio', 
      title: 'Islamic Content Studio', 
      desc: 'Create beautiful Islamic posts, Quranic verse graphic banners, Hadith reminders, and social media quotes', 
      icon: <Sparkles className="w-6 h-6 text-red-600" />, 
      category: 'tools', 
      tags: ['Social Cards', 'Poster Maker', 'Ayah Designs']
    },

    // AI & KNOWLEDGE
    { 
      id: 'ai-chat', 
      title: 'Gemini AI Islamic Scholar Chat', 
      desc: 'Intelligent scholarly assistant powered by Gemini 2.5 Flash for authenticated Fiqh, Seerah & Islamic history', 
      icon: <Bot className="w-6 h-6 text-red-600" />, 
      category: 'ai', 
      tags: ['Gemini AI', 'Authenticated Fiqh', 'Conversational'],
      badge: 'AI Scholar'
    },
    { 
      id: 'islamic-100-features', 
      title: '100+ Islamic Content Features', 
      desc: 'Explore 100+ authenticated Islamic encyclopedia topics including Aqeedah, Quranic sciences, and Seerat-un-Nabi ﷺ', 
      icon: <Sparkles className="w-6 h-6 text-red-600" />, 
      category: 'ai', 
      tags: ['Encyclopedia', 'Aqeedah', 'Fiqh', 'Seerah'],
      badge: '100+ Features'
    },
    { 
      id: 'islamic-mcq-portal', 
      title: '10,000+ Islamic MCQs & AI Generator', 
      desc: 'Comprehensive testing hub with 10,000+ verified Islamic MCQs powered by Gemini AI with instant grading', 
      icon: <Trophy className="w-6 h-6 text-red-600" />, 
      category: 'ai', 
      tags: ['10k MCQs', 'AI Generator', 'Test Engine'],
      badge: '10k+ MCQs'
    },
    { 
      id: 'quiz', 
      title: 'Islamic Quiz Challenge', 
      desc: 'Test your Islamic general knowledge with interactive multi-round quizzes, scores, and accuracy tracking', 
      icon: <Trophy className="w-6 h-6 text-red-600" />, 
      category: 'ai', 
      tags: ['Quiz Challenge', 'Islamic GK', 'Leaderboards']
    },
    { 
      id: 'qa-mcq-hub', 
      title: '100+ Q&A & MCQ Knowledge Hub', 
      desc: 'Authenticated Q&A repository with custom question creator, categorized by Quran, Sunnah, and Islamic History', 
      icon: <BookOpen className="w-6 h-6 text-red-600" />, 
      category: 'ai', 
      tags: ['Q&A Hub', 'Question Bank', 'Islamic FAQ']
    },
    { 
      id: 'ai-dream', 
      title: 'AI Dream Interpreter', 
      desc: 'Interpret Islamic dreams based on classical scholarly principles of Ibn Sirin and Al-Nabulsi', 
      icon: <Sparkles className="w-6 h-6 text-red-600" />, 
      category: 'ai', 
      tags: ['Ibn Sirin', 'Dream Interpretation', 'Scholarly Principles']
    },

    // COMMUNITY, APPS & MORE
    { 
      id: 'all-portals-live', 
      title: 'All Portals Live on Domain', 
      desc: 'Direct domain deep links, live status, and full interactive directory for all 40+ Islamic portals', 
      icon: <Globe className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Direct Links', 'Live Status', 'Complete Directory'],
      badge: '40+ Portals'
    },
    { 
      id: 'islamic-apps-content', 
      title: 'Islamic App for Islamic Content & APK', 
      desc: 'Explore and install verified Islamic apps from Google Play Store and download the official standalone Android APK', 
      icon: <Smartphone className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Official APK', 'Android App', 'Play Store'],
      badge: 'Official APK'
    },
    { 
      id: 'profile', 
      title: 'User Spiritual Profile & Cloud Sync', 
      desc: 'Personalized dashboard to sync your bookmarked Quran Surahs and favorite Duas directly to Firebase Firestore', 
      icon: <User className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Firestore Sync', 'Bookmarks', 'Saved Duas', 'Spiritual Stats'],
      badge: 'Cloud Sync'
    },
    { 
      id: 'gallery', 
      title: 'Islamic Sacred Visuals Gallery', 
      desc: 'Curated 4K sacred photography of Masjid al-Haram, Masjid Nabawi, and historic Islamic sanctuaries', 
      icon: <ImageIcon className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['4K Wallpapers', 'High-Res Photos', 'Sanctuaries']
    },
    { 
      id: 'history', 
      title: 'Islamic History & Khilafat Chronicle', 
      desc: 'Comprehensive historical timeline covering the Prophetic Era, Khilafat-e-Rashida, and golden Islamic civilizations', 
      icon: <History className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Prophetic Era', 'Rashidun', 'Islamic Golden Age']
    },
    { 
      id: 'news', 
      title: 'Islamic News & Global Updates', 
      desc: 'Verified news and announcements regarding Hajj, Umrah, moon sightings, and global Islamic affairs', 
      icon: <Newspaper className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Hajj News', 'Moon Sighting', 'Global Waqf']
    },
    { 
      id: 'support', 
      title: 'Support Us & Sadaqah Jariyah', 
      desc: 'Support the continuation and server operations of this global free ad-free Islamic platform', 
      icon: <HelpCircle className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Sadaqah Jariyah', 'Server Hosting', 'Support Us']
    },
    { 
      id: 'contact', 
      title: 'Contact Us & Direct Feedback', 
      desc: 'Get in touch with the platform administration team for feedback, feature requests, or queries', 
      icon: <Mail className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Direct Support', 'Feedback', 'Admin Contact']
    },
    { 
      id: 'about', 
      title: 'About Us & Vision', 
      desc: 'Our mission to provide authentic, accessible, and high-quality Islamic knowledge worldwide', 
      icon: <Info className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Our Mission', 'Vision', 'Authenticity']
    },
    { 
      id: 'privacy', 
      title: 'Privacy Policy', 
      desc: 'Strict zero-tracking privacy policy ensuring user security, data integrity, and spiritual discretion', 
      icon: <Shield className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Privacy', 'No Ads', 'Data Security']
    },
    { 
      id: 'terms', 
      title: 'Terms of Service', 
      desc: 'Community guidelines and terms of service for utilizing the KHANA KABA digital sanctuary platform', 
      icon: <ShieldCheck className="w-6 h-6 text-red-600" />, 
      category: 'more', 
      tags: ['Terms', 'Guidelines', 'Disclaimers']
    }
  ];

  const getPortalInfo = (portal: typeof portalsList[0]) => {
    const loc = PORTAL_TRANSLATIONS[portal.id]?.[language];
    return {
      title: loc?.title || portal.title,
      desc: loc?.desc || portal.desc
    };
  };

  const filteredPortals = portalsList.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    if (!matchesCategory) return false;

    if (!globalSearchQuery.trim()) return true;

    const info = getPortalInfo(p);
    const q = globalSearchQuery.toLowerCase();
    return info.title.toLowerCase().includes(q) || 
           info.desc.toLowerCase().includes(q) ||
           p.title.toLowerCase().includes(q) || 
           p.desc.toLowerCase().includes(q) ||
           p.tags.some(tag => tag.toLowerCase().includes(q));
  });

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-100 space-y-8 sm:space-y-12 pb-32 animate-fadeIn font-sans">
      
      {/* Home Page: Portal Section Header with Voice Search & Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <div className="bg-white dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-red-600">
                  KHANA KABA GLOBAL PLATFORM
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white uppercase tracking-wider mt-1">
                Portal Directory & Features Section
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                All authentic Islamic portals, live streams, Holy Quran, Hadiths, Duas, and digital tools are organized inside these portal sections.
              </p>
            </div>

            {/* Voice Search Bar */}
            <div className="w-full md:w-96 relative">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 w-4 h-4 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder={isListening ? "LISTENING... SPEAK NOW..." : "SEARCH PORTALS & CONTENT..."}
                  className={`w-full pl-10 pr-24 py-3 bg-neutral-50 dark:bg-[#1a1a1a] border ${isListening ? 'border-red-600 ring-2 ring-red-500/40 animate-pulse' : 'border-neutral-300 dark:border-neutral-700'} rounded-xl text-neutral-900 dark:text-white text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 shadow-inner transition-all`}
                />
                <div className="absolute right-2.5 flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={handleVoiceSearch}
                    className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center space-x-1 ${
                      isListening
                        ? 'bg-red-600 text-white animate-bounce'
                        : 'bg-red-500/10 hover:bg-red-600 hover:text-white text-red-500 border border-red-500/30'
                    }`}
                    title="Voice Search"
                  >
                    <Mic className={`w-3.5 h-3.5 ${isListening ? 'animate-pulse' : ''}`} />
                    <span className="text-[9px] font-black uppercase hidden sm:inline">{isListening ? 'Listening' : 'Voice'}</span>
                  </button>
                  {globalSearchQuery && (
                    <button
                      onClick={() => setGlobalSearchQuery('')}
                      className="text-[9px] font-bold text-neutral-400 hover:text-white bg-neutral-800 px-2 py-1.5 rounded uppercase"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap gap-1.5 p-1.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-xl text-xs max-w-full">
            {[
              { id: 'all' as PortalCategory, label: 'ALL (36+)' },
              { id: 'sanctuaries' as PortalCategory, label: 'SANCTUARIES' },
              { id: 'quran' as PortalCategory, label: 'QURAN & AUDIO' },
              { id: 'hadith' as PortalCategory, label: 'HADITH & DUAS' },
              { id: 'tools' as PortalCategory, label: 'TOOLS & PRAYER' },
              { id: 'ai' as PortalCategory, label: 'AI & SCHOLAR' },
              { id: 'more' as PortalCategory, label: 'COMMUNITY & MORE' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-red-600 hover:bg-white dark:hover:bg-neutral-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Section Grid (All Data & Features Housed Under Portal Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPortals.map((portal) => {
            const info = getPortalInfo(portal);
            return (
              <div
                key={portal.id}
                onClick={() => { setCurrentPortal(portal.id); window.scrollTo(0, 0); }}
                className="border border-neutral-200 dark:border-neutral-800 hover:border-red-600 rounded-2xl p-6 bg-white dark:bg-[#121212] shadow-sm hover:shadow-xl transition-all duration-200 cursor-pointer group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-neutral-900 flex items-center justify-center border border-red-100 dark:border-neutral-800 text-red-600 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all shadow-sm">
                      {portal.icon}
                    </div>
                    {portal.badge && (
                      <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                        {portal.badge}
                      </span>
                    )}
                  </div>
                  
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-red-600/80 block">
                      {portal.category}
                    </span>
                    <h3 className="text-base font-black text-neutral-900 dark:text-white group-hover:text-red-600 transition-colors uppercase tracking-wide leading-snug mt-0.5">
                      {info.title}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal line-clamp-3">
                    {info.desc}
                  </p>

                  {/* Feature Tags Under Portal */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {portal.tags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-semibold px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-bold">
                  <span className="text-red-600 group-hover:text-red-700 flex items-center space-x-1.5 uppercase tracking-wider text-[11px] font-black">
                    <span>ACCESS PORTAL</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredPortals.length === 0 && (
          <div className="py-16 text-center text-xs text-neutral-500 uppercase tracking-widest bg-white dark:bg-[#121212] rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
            No matching portals found for "{globalSearchQuery}". Try searching "Quran", "Kaaba", "Hadith", or "APK".
          </div>
        )}
      </section>

    </div>
  );
};
