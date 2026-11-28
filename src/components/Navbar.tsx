import React, { useState } from 'react';
import { PortalId, UserProfile, Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { 
  Home, Video, BookOpen, MapPin, Clock, Heart, Disc, Image as ImageIcon, 
  History, HelpCircle, Mail, Info, Shield, Sparkles, LogOut, 
  Lock, Newspaper, Globe, Trophy, Bot, Calculator, Sun, ShieldCheck, 
  DoorOpen, Building2, Search, ChevronDown, Compass, Smartphone, Quote, Menu, X
} from 'lucide-react';

interface NavbarProps {
  currentPortal: PortalId;
  setCurrentPortal: (portal: PortalId) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenGeminiKey: () => void;
  theme?: 'light' | 'dark';
  setTheme?: (theme: 'light' | 'dark') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPortal,
  setCurrentPortal,
  language,
  setLanguage,
  theme = 'light',
  setTheme
}) => {
  const [navSearchQuery, setNavSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Categorical dropdown states
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const t = TRANSLATIONS.en; // Force English

  const allNavItems: { id: PortalId; label: string; icon: React.ReactNode; category: string }[] = [
    { id: 'islamic-apps-content', label: 'Islamic App for Islamic Content', icon: <Smartphone className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'islamic-mcq-portal', label: '10,000+ MCQs & AI Generator', icon: <Trophy className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'intro-gate', label: 'Home Gateway', icon: <DoorOpen className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'main' },
    { id: 'home', label: 'Main Sanctuary', icon: <Home className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'main' },
    { id: 'live-kaaba', label: 'Live Kaaba 24/7', icon: <Video className="w-4 h-4 text-red-600 animate-pulse" />, category: 'sanctuaries' },
    { id: 'live-madinah', label: 'Live Madinah 24/7', icon: <Video className="w-4 h-4 text-red-500 animate-pulse" />, category: 'sanctuaries' },
    { id: 'makkah-madinah-hub', label: 'Makkah & Madinah Hub', icon: <Building2 className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'sanctuaries' },
    { id: 'madinah-munawwarah-hub', label: 'Madinah 25 Portals Hub', icon: <Building2 className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'sanctuaries' },
    { id: 'three-kaaba', label: '3D Interactive Kaaba', icon: <Sparkles className="w-4 h-4 text-red-500" />, category: 'sanctuaries' },
    { id: 'hajj-umrah-guide', label: 'Hajj & Umrah Guide', icon: <Compass className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'sanctuaries' },
    
    { id: 'quran', label: 'Holy Quran', icon: <BookOpen className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'quran' },
    { id: 'tilawat', label: 'Imam Tilawat Audio', icon: <Sparkles className="w-4 h-4 text-red-500" />, category: 'quran' },
    { id: 'eid', label: 'Eid & Al-Sudais Audio', icon: <Sparkles className="w-4 h-4 text-red-600" />, category: 'quran' },
    
    { id: 'hadith', label: 'Hadith Collection (10k)', icon: <BookOpen className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },
    { id: 'daily-islamic-quote', label: 'Daily Islamic Quote (Gemini)', icon: <Quote className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },
    { id: 'daily-hadith', label: 'Daily Hadith (Gemini)', icon: <Sparkles className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },
    { id: 'hisnul-muslim', label: 'Hisnul Muslim Duas', icon: <ShieldCheck className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },
    { id: 'tasbeeh', label: 'Digital Tasbeeh', icon: <Disc className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },
    { id: 'prayer-times', label: 'Prayer Times & Qibla', icon: <Clock className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },
    { id: 'zakat', label: 'Zakat Calculator', icon: <Calculator className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'hadith' },

    { id: 'ai-chat', label: 'Gemini AI Islamic Scholar', icon: <Bot className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'islamic-100-features', label: '100+ Islamic Features', icon: <Sparkles className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'quiz', label: 'Islamic Quiz Challenge', icon: <Trophy className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'qa-mcq-hub', label: '100+ Q&A & MCQ Hub', icon: <BookOpen className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'ai-dream', label: 'AI Dream Interpreter', icon: <Sparkles className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },
    { id: 'islamic-content-studio', label: 'Content Studio', icon: <Sparkles className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'ai' },

    { id: 'history', label: 'Islamic History', icon: <History className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'more' },
    { id: 'gallery', label: 'Islamic Gallery', icon: <ImageIcon className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'more' },
    { id: 'news', label: 'Islamic News', icon: <Newspaper className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'more' },
    { id: 'support', label: 'Support Us', icon: <HelpCircle className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'more' },
    { id: 'contact', label: 'Contact Us', icon: <Mail className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'more' },
    { id: 'about', label: 'About Us', icon: <Info className="w-4 h-4 text-red-600 dark:text-red-400" />, category: 'more' },
  ];

  const searchFilteredPortals = navSearchQuery.trim()
    ? allNavItems.filter(item => 
        item.label.toLowerCase().includes(navSearchQuery.toLowerCase()) || 
        item.id.toLowerCase().includes(navSearchQuery.toLowerCase())
      )
    : [];

  const handleNavClick = (id: PortalId) => {
    setCurrentPortal(id);
    setNavSearchQuery('');
    setIsSearchFocused(false);
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>

      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0d0d0d]/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 shadow-sm">
        {/* International Red Accent Top Hairline */}
        <div className="h-[2px] w-full bg-red-600" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            
            {/* Zone 1: Brand Wordmark (International.com Industrial Precision) */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-3 cursor-pointer group shrink-0"
            >
              <div className="w-10 h-10 bg-red-600 text-white rounded-md flex items-center justify-center font-black text-xl font-arabic shadow-sm group-hover:bg-red-700 transition-colors">
                ك
              </div>
              <div className="whitespace-nowrap">
                <div className="flex items-center space-x-2">
                  <span className="text-base sm:text-lg font-black tracking-widest text-neutral-900 dark:text-white uppercase font-sans">
                    KHANA KABA
                  </span>
                  <span className="h-3 w-[1px] bg-red-600 hidden sm:inline" />
                  <span className="text-[10px] text-red-600 font-extrabold tracking-widest uppercase hidden sm:inline">GLOBAL</span>
                </div>
                <p className="text-[9px] text-neutral-500 dark:text-neutral-400 font-bold tracking-widest uppercase">
                  SANCTUARIES // ISLAMIC DIGITAL PLATFORM
                </p>
              </div>
            </div>

            {/* Zone 2: Navigation Links (Categorical Menu) */}
            <nav className="hidden xl:flex items-center space-x-1 shrink-0">
              
              {/* Home Link */}
              <button
                onClick={() => handleNavClick('home')}
                className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                  currentPortal === 'home'
                    ? 'text-red-600 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-red-600'
                    : 'text-neutral-700 dark:text-neutral-200 hover:text-red-600'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>

              {/* Sanctuaries & Live Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setOpenDropdown('sanctuaries')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick('makkah-madinah-hub')}
                  className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1 relative ${
                    ['live-kaaba', 'live-madinah', 'makkah-madinah-hub', 'madinah-munawwarah-hub', 'three-kaaba', 'hajj-umrah-guide'].includes(currentPortal)
                      ? 'text-red-600 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-red-600'
                      : 'text-neutral-700 dark:text-neutral-200 hover:text-red-600'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Sanctuaries</span>
                  <ChevronDown className="w-3 h-3 text-neutral-400" />
                </button>

                {openDropdown === 'sanctuaries' && (
                  <div className="absolute left-0 mt-1 w-64 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 rounded-md shadow-2xl py-2 z-50">
                    <button
                      onClick={() => handleNavClick('live-kaaba')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Video className="w-4 h-4 text-red-600 animate-pulse" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Live Kaaba 24/7</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Masjid al-Haram, Makkah</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('live-madinah')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Video className="w-4 h-4 text-red-500 animate-pulse" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Live Madinah 24/7</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Masjid Nabawi & Green Dome</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('madinah-munawwarah-hub')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Madinah 25 Portals Hub</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">All historical Ziyarat sites</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('three-kaaba')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">3D Interactive Kaaba</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">WebGL lighting model</p>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* Holy Quran & Tilawat */}
              <button
                onClick={() => handleNavClick('quran')}
                className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                  currentPortal === 'quran' || currentPortal === 'tilawat'
                    ? 'text-red-600 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-red-600'
                    : 'text-neutral-700 dark:text-neutral-200 hover:text-red-600'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Holy Quran</span>
              </button>

              {/* Hadith & Azkar */}
              <div 
                className="relative"
                onMouseEnter={() => setOpenDropdown('hadith')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick('hadith')}
                  className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1 relative ${
                    ['hadith', 'daily-hadith', 'daily-islamic-quote', 'hisnul-muslim', 'tasbeeh', 'prayer-times', 'zakat'].includes(currentPortal)
                      ? 'text-red-600 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-red-600'
                      : 'text-neutral-700 dark:text-neutral-200 hover:text-red-600'
                  }`}
                >
                  <Disc className="w-3.5 h-3.5" />
                  <span>Hadith & Duas</span>
                  <ChevronDown className="w-3 h-3 text-neutral-400" />
                </button>

                {openDropdown === 'hadith' && (
                  <div className="absolute left-0 mt-1 w-64 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 rounded-md shadow-2xl py-2 z-50">
                    <button
                      onClick={() => handleNavClick('daily-islamic-quote')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Quote className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Daily Islamic Quote</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Gemini AI Ayah & Hadith</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('hadith')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">10,000 Verified Hadith</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Kutub al-Sittah collection</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('hisnul-muslim')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Hisnul Muslim</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Daily morning & evening Azkar</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('prayer-times')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Clock className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Prayer Times & Qibla</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">GPS compass & adhan schedules</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('tasbeeh')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Disc className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Digital Tasbeeh</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Daily counter with haptics</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('zakat')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Calculator className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Zakat Calculator</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Gold, silver, cash & business</p>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* AI & 10k MCQs */}
              <div 
                className="relative"
                onMouseEnter={() => setOpenDropdown('ai')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick('islamic-mcq-portal')}
                  className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1 relative ${
                    ['islamic-mcq-portal', 'ai-chat', 'islamic-100-features', 'quiz', 'qa-mcq-hub', 'ai-dream'].includes(currentPortal)
                      ? 'text-red-600 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-red-600'
                      : 'text-neutral-700 dark:text-neutral-200 hover:text-red-600'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>AI & MCQs</span>
                  <ChevronDown className="w-3 h-3 text-neutral-400" />
                </button>

                {openDropdown === 'ai' && (
                  <div className="absolute left-0 mt-1 w-64 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 rounded-md shadow-2xl py-2 z-50">
                    <button
                      onClick={() => handleNavClick('islamic-mcq-portal')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Trophy className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">10,000+ MCQs & AI Generator</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Comprehensive question bank</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('ai-chat')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Bot className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">Gemini AI Islamic Scholar</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Authenticated multi-turn chat</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('islamic-100-features')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">100+ Islamic Features</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Islamic encyclopedia topics</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleNavClick('ai-dream')}
                      className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-red-600 transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-red-600" />
                      <div>
                        <p className="font-bold uppercase tracking-wide">AI Dream Interpreter</p>
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">Classical scholarly principles</p>
                      </div>
                    </button>
                  </div>
                )}
              </div>

            </nav>

            {/* Zone 3: Actions removed as requested */}
            <div className="flex items-center space-x-2 sm:space-x-3"></div>

          </div>
        </div>

      </header>
    </>
  );
};
