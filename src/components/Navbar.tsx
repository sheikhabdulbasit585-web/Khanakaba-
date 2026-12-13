import React, { useState } from 'react';
import { PortalId, UserProfile, Language } from '../types';
import { TRANSLATIONS } from '../utils/translations';
import { 
  Home, Video, BookOpen, Clock, Disc, Image as ImageIcon, 
  History, HelpCircle, Mail, Info, Shield, Sparkles, 
  Newspaper, Globe, Trophy, Bot, Calculator, ShieldCheck, 
  DoorOpen, Building2, Search, ChevronDown, Compass, Smartphone, Quote, Menu, X, Download, Book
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
  setLanguage
}) => {
  const [navSearchQuery, setNavSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const allNavItems: { id: PortalId; label: string; icon: React.ReactNode; category: string }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4 text-white" />, category: 'main' },
    { id: 'live-kaaba', label: 'Live Kaaba 24/7', icon: <Video className="w-4 h-4 text-white animate-pulse" />, category: 'sanctuaries' },
    { id: 'live-madinah', label: 'Live Madina 24/7', icon: <Video className="w-4 h-4 text-white animate-pulse" />, category: 'sanctuaries' },
    { id: 'quran', label: 'Holy Quran & Imams', icon: <BookOpen className="w-4 h-4 text-white" />, category: 'quran' },
    { id: 'islamic-knowledge-hub', label: 'Islamic Knowledge Hub', icon: <Book className="w-4 h-4 text-white" />, category: 'quran' },
    { id: 'tilawat', label: 'Islamic Tilawat Audio Vault', icon: <Disc className="w-4 h-4 text-white" />, category: 'quran' },
    { id: 'hadith', label: 'Hadith Collection (10K)', icon: <BookOpen className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'hisnul-muslim', label: 'Hisnul Muslim', icon: <ShieldCheck className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'tasbeeh', label: 'Digital Tasbeeh Counter', icon: <Disc className="w-4 h-4 text-white" />, category: 'hadith' },
    { id: 'islamic-content-studio', label: 'Islamic Content Studio', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'quiz', label: 'Islamic Quiz Portal (Urdu/EN)', icon: <Trophy className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'ai-dream', label: 'AI Dream Interpreter', icon: <Sparkles className="w-4 h-4 text-white" />, category: 'ai' },
    { id: 'islamic-apps-content', label: 'Islamic Apps & APK', icon: <Smartphone className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'downloads', label: 'Universal Downloads', icon: <Download className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'gallery', label: 'Islamic HD Gallery', icon: <ImageIcon className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'history', label: '1400+ Years Islamic History', icon: <History className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'news', label: 'Global Islamic News', icon: <Newspaper className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'support', label: 'Support Us (Sadaqah)', icon: <Mail className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'contact', label: 'WhatsApp Admin & Contact', icon: <Mail className="w-4 h-4 text-white" />, category: 'more' },
    { id: 'about', label: 'About & Privacy & Terms', icon: <Shield className="w-4 h-4 text-white" />, category: 'more' },
  ];

  const handleNavClick = (id: PortalId) => {
    setCurrentPortal(id);
    setNavSearchQuery('');
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-neutral-800 shadow-sm text-white">
      {/* Top Hairline */}
      <div className="h-[2px] w-full bg-neutral-700" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Wordmark (Black & White Precision) */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center font-black text-xl font-arabic shadow-sm group-hover:bg-neutral-200 transition-colors">
              ك
            </div>
            <div className="whitespace-nowrap">
              <div className="flex items-center space-x-2">
                <span className="text-base sm:text-lg font-black tracking-widest text-white uppercase font-sans">
                  PROJECT TAGDEED
                </span>
                <span className="h-3 w-[1px] bg-neutral-600 hidden sm:inline" />
                <span className="text-[10px] text-neutral-300 font-extrabold tracking-widest uppercase hidden sm:inline">GLOBAL</span>
              </div>
              <p className="text-[9px] text-neutral-400 font-bold tracking-widest uppercase">
                SANCTUARIES // ISLAMIC DIGITAL PLATFORM
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 shrink-0">
            {/* Home Link */}
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                currentPortal === 'home'
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            {/* Live Kaaba */}
            <button
              onClick={() => handleNavClick('live-kaaba')}
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                currentPortal === 'live-kaaba'
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-white animate-pulse" />
              <span>Live Kaaba</span>
            </button>

            {/* Live Madina */}
            <button
              onClick={() => handleNavClick('live-madinah')}
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                currentPortal === 'live-madinah'
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-white animate-pulse" />
              <span>Live Madina</span>
            </button>

            {/* Holy Quran & Imams */}
            <button
              onClick={() => handleNavClick('quran')}
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                currentPortal === 'quran' || currentPortal === 'tilawat'
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Quran & Imams</span>
            </button>

            {/* Hadith & Hisnul */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('hadith')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('hadith')}
                className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1 relative ${
                  ['hadith', 'hisnul-muslim', 'tasbeeh'].includes(currentPortal)
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Disc className="w-3.5 h-3.5" />
                <span>Hadith & Duas</span>
                <ChevronDown className="w-3 h-3 text-neutral-500" />
              </button>

              {openDropdown === 'hadith' && (
                <div className="absolute left-0 mt-1 w-64 bg-[#0d0d0d] border border-neutral-800 rounded-xl shadow-2xl py-2 z-50">
                  <button
                    onClick={() => handleNavClick('hadith')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Hadith Collection (10K)</p>
                      <p className="text-[10px] text-neutral-400">Kutub al-Sittah & Daily Hadith</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('hisnul-muslim')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Hisnul Muslim</p>
                      <p className="text-[10px] text-neutral-400">Daily Azkar & Fortress Duas</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('tasbeeh')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <Disc className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Digital Tasbeeh Counter</p>
                      <p className="text-[10px] text-neutral-400">Dhikr, Prayer Times & Zakat</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Studio & AI Hub */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('ai')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('quiz')}
                className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1 relative ${
                  ['islamic-content-studio', 'quiz', 'ai-dream'].includes(currentPortal)
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Studio & AI</span>
                <ChevronDown className="w-3 h-3 text-neutral-500" />
              </button>

              {openDropdown === 'ai' && (
                <div className="absolute left-0 mt-1 w-64 bg-[#0d0d0d] border border-neutral-800 rounded-xl shadow-2xl py-2 z-50">
                  <button
                    onClick={() => handleNavClick('islamic-content-studio')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Islamic Content Studio</p>
                      <p className="text-[10px] text-neutral-400">Posters, Quotes & Hadith Banners</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('quiz')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <Trophy className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Islamic Quiz Portal</p>
                      <p className="text-[10px] text-neutral-400">10k MCQs & Q&A Knowledge Bank</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('ai-dream')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <Bot className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">AI Dream Interpreter</p>
                      <p className="text-[10px] text-neutral-400">Dream AI & Islamic Scholar Chat</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Apps */}
            <button
              onClick={() => handleNavClick('islamic-apps-content')}
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1.5 relative ${
                currentPortal === 'islamic-apps-content'
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Islamic Apps</span>
            </button>

            {/* More & Running Features Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('more')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                onClick={() => setOpenDropdown(openDropdown === 'more' ? null : 'more')}
                className={`px-3 py-2 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-1 relative ${
                  ['downloads', 'gallery', 'history', 'news', 'contact'].includes(currentPortal)
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>More Features</span>
                <ChevronDown className="w-3 h-3 text-neutral-500" />
              </button>

              {openDropdown === 'more' && (
                <div className="absolute right-0 mt-1 w-64 bg-[#0d0d0d] border border-neutral-800 rounded-xl shadow-2xl py-2 z-50">
                  <button
                    onClick={() => handleNavClick('downloads')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Universal Downloads</p>
                      <p className="text-[10px] text-neutral-400">Quran, MP3s & MCQs PDF</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('gallery')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <ImageIcon className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Islamic HD Gallery</p>
                      <p className="text-[10px] text-neutral-400">4K Wallpapers & Haramain</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('history')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <History className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">1400+ Years Islamic History</p>
                      <p className="text-[10px] text-neutral-400">Battles & Civilization</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('news')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    <Newspaper className="w-4 h-4 text-white" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">Global Islamic News</p>
                      <p className="text-[10px] text-neutral-400">Live Makkah Feed</p>
                    </div>
                  </button>
                  <div className="my-1 border-t border-neutral-800" />
                  <button
                    onClick={() => handleNavClick('contact')}
                    className="w-full text-left px-4 py-2.5 text-xs flex items-center space-x-2.5 text-emerald-400 hover:bg-neutral-800 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <div>
                      <p className="font-bold uppercase tracking-wide">WhatsApp Contact</p>
                      <p className="text-[10px] text-neutral-400">03036954232 Direct Help</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Right Mobile Menu Trigger */}
          <div className="flex xl:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white hover:text-neutral-300 rounded-lg border border-neutral-800 bg-[#0d0d0d]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-[#0d0d0d] border-b border-neutral-800 px-4 py-4 space-y-2">
          {allNavItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-neutral-300 hover:bg-neutral-800 hover:text-white rounded-lg flex items-center space-x-2.5"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

    </header>
  );
};
