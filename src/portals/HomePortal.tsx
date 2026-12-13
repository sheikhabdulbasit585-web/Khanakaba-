import React, { useState } from 'react';
import { PortalId, Language } from '../types';
import { 
  Sparkles, ArrowRight, Radio, BookOpen, Clock, Disc, Video, Calculator, 
  Trophy, Search, ShieldCheck, Bot, Building2, Globe, Compass, 
  Heart, Sun, Star, CheckCircle2, Smartphone, Quote, Download, Mic,
  Image as ImageIcon, History, Newspaper, User, Mail, Info, Shield, HelpCircle,
  ExternalLink, Layers, PlayCircle, X, Check, Activity, Book
} from 'lucide-react';
import { TRANSLATIONS } from '../utils/translations';
import { GeminiChatWidget } from '../components/GeminiChatWidget';
import { HomeBottomNavBar } from '../components/HomeBottomNavBar';
import { BottomThreeLinesMenu } from '../components/BottomThreeLinesMenu';

interface HomePortalProps {
  setCurrentPortal: (portal: PortalId) => void;
  language?: Language;
}

interface SubFeature {
  label: string;
  portalId?: PortalId;
  isExternal?: boolean;
  link?: string;
  badge?: string;
}

interface PortalSectionItem {
  id: PortalId;
  title: string;
  desc: string;
  icon: React.ReactNode;
  badge?: string;
  runningFeatures: SubFeature[];
}

export const HomePortal: React.FC<HomePortalProps> = ({ setCurrentPortal, language = 'en' }) => {
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [showAllRunningFeaturesModal, setShowAllRunningFeaturesModal] = useState(false);
  const [modalCategoryFilter, setModalCategoryFilter] = useState<string>('all');
  const [modalSearchQuery, setModalSearchQuery] = useState<string>('');
  const [showThreeLinesMenu, setShowThreeLinesMenu] = useState<boolean>(false);
  const [showGeminiChat, setShowGeminiChat] = useState<boolean>(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceNotice('Voice search not supported in this browser. Please try typing in the search box.');
      setTimeout(() => setVoiceNotice(null), 3500);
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

  // Complete master list of all 42 running features in the platform
  const masterRunningFeaturesList: {
    id: PortalId;
    title: string;
    category: 'sanctuary' | 'quran' | 'hadith' | 'worship' | 'quiz' | 'ai' | 'media' | 'legal';
    desc: string;
    icon: React.ReactNode;
    badge: string;
  }[] = [
    { id: 'live-kaaba', title: '𝑳𝑰𝑽𝑬 𝑲𝑯𝑨𝑵𝑨 𝑲𝑨𝑩𝑨 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'sanctuary', desc: 'Uninterrupted 24/7 HD satellite stream from Makkah Al-Mukarramah', icon: <Radio className="w-4 h-4 text-emerald-400" />, badge: 'Live 24/7' },
    { id: 'live-madinah', title: '𝑳𝑰𝑽𝑬 𝑴𝑨𝑫𝑬𝑬𝑵𝑨 𝑴𝑶𝑵𝑬𝑽𝑹𝑨 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'sanctuary', desc: 'Serene live broadcast from Masjid an-Nabawi in Madinah Munawwarah', icon: <Video className="w-4 h-4 text-emerald-400" />, badge: 'Live 24/7' },
    { id: 'three-kaaba', title: '3D Interactive Kaaba', category: 'sanctuary', desc: 'Interactive 3D WebGL Kaaba sanctuary with Maqam Ibrahim and Tawaf', icon: <Building2 className="w-4 h-4 text-amber-400" />, badge: '3D WebGL' },
    { id: 'ziyarat', title: 'Sacred Ziyarat Video Vault (4K)', category: 'sanctuary', desc: 'Ultra-high-definition 4K footage of holy places in Makkah and Madinah', icon: <Video className="w-4 h-4 text-blue-400" />, badge: '4K Vault' },
    { id: 'madinah-munawwarah-hub', title: 'Madinah 25 Ziyarat Hub', category: 'sanctuary', desc: 'Detailed photographic and video guide of 25 holy Ziyarat landmarks', icon: <Compass className="w-4 h-4 text-emerald-400" />, badge: '25 Landmarks' },
    { id: 'hajj-umrah-guide', title: 'Hajj & Umrah Pilgrimage Guide', category: 'sanctuary', desc: 'Step-by-step interactive ritual guidance from Ihram to Farewell Tawaf', icon: <Compass className="w-4 h-4 text-amber-400" />, badge: 'Full Guide' },
    { id: 'makkah', title: 'Makkah History & Sanctuary', category: 'sanctuary', desc: 'Historical chronicle and sacred landmarks of Makkah Al-Mukarramah', icon: <History className="w-4 h-4 text-slate-300" />, badge: 'History' },
    { id: 'madinah', title: 'Madinah History Archive', category: 'sanctuary', desc: 'Historical timeline and significance of Al-Madinah Al-Munawwarah', icon: <History className="w-4 h-4 text-slate-300" />, badge: 'History' },
    { id: 'makkah-madinah-hub', title: 'Dual Sanctuaries Hub', category: 'sanctuary', desc: 'Comprehensive central gateway connecting both sacred harams', icon: <Building2 className="w-4 h-4 text-emerald-400" />, badge: 'Central Hub' },
    
    { id: 'quran', title: '𝑩𝑬𝑺𝑻 𝑰𝑴𝑨𝑴𝑺 𝑰𝑵 𝑯𝑶𝑳𝒀 𝑸𝑼𝑹𝑨𝑵', category: 'quran', desc: '114 Surahs with Uthmani script, Urdu Tarjuma, English & AI Tafsir', icon: <BookOpen className="w-4 h-4 text-amber-400" />, badge: '114 Surahs' },
    { id: 'tilawat', title: '𝑯𝑶𝑳𝒀 𝑸𝑼𝑹𝑨𝑵 𝑾𝑰𝑻𝑯 𝑨𝑼𝑫𝑰𝑶', category: 'quran', desc: 'Studio recitations by Sudais, Shuraim, Al-Afasy, and world famous Qaris', icon: <Disc className="w-4 h-4 text-emerald-400" />, badge: 'HQ Audio' },
    { id: 'eid', title: 'Eid Takbeerat & Sudais Vault', category: 'quran', desc: 'Special Eid Takbeerat audio archives and historic Taraweeh recitations', icon: <Disc className="w-4 h-4 text-amber-400" />, badge: 'Takbeerat' },
    { id: 'downloads', title: 'Universal Islamic Downloads', category: 'quran', desc: 'Download high-quality Quran Surahs MP3, PDFs, and 2,000 MCQs guides', icon: <Download className="w-4 h-4 text-blue-400" />, badge: 'Downloads' },

    { id: 'hadith', title: '𝑩𝑬𝑺𝑻 𝑯𝑨𝑫𝑰𝑻𝑯 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'hadith', desc: 'Complete search across Sahih Bukhari, Muslim, Tirmidhi, Abu Dawud', icon: <BookOpen className="w-4 h-4 text-amber-400" />, badge: '10k Hadiths' },
    { id: 'daily-hadith', title: 'Daily Hadith (Gemini AI Scholar)', category: 'hadith', desc: 'Daily authentic Hadith reflection with commentary and life lessons', icon: <Bot className="w-4 h-4 text-emerald-400" />, badge: 'Daily Hadith' },
    { id: 'daily-islamic-quote', title: 'Daily Islamic Quote & Wisdom', category: 'hadith', desc: 'Inspirational Islamic quotes and Sahabah wisdom for daily spiritual focus', icon: <Quote className="w-4 h-4 text-rose-400" />, badge: 'Daily Quote' },
    { id: 'history', title: '1400+ Years Islamic History', category: 'hadith', desc: 'Chronological timeline of Islamic civilization, battles, and Golden Age', icon: <History className="w-4 h-4 text-slate-300" />, badge: '1400+ Years' },

    { id: 'hisnul-muslim', title: '𝑯𝑰𝑺𝑵𝑼𝑳 𝑴𝑼𝑺𝑳𝑰𝑴 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'worship', desc: 'Authentic daily supplications, morning & evening azkar with audio', icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />, badge: 'Azkar & Duas' },
    { id: 'tasbeeh', title: '𝑫𝑰𝑮𝑰𝑻𝑨𝑳 𝑻𝑨𝑺𝑩𝑬𝑬𝑯 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'worship', desc: 'Interactive Dhikr counter with haptic feedback, custom zikr, and streaks', icon: <Disc className="w-4 h-4 text-amber-400" />, badge: 'Dhikr Counter' },
    { id: 'prayer-times', title: 'Prayer Times & GPS Qibla', category: 'worship', desc: 'Accurate global prayer times, real-time visual GPS Qibla compass & Azan', icon: <Clock className="w-4 h-4 text-blue-400" />, badge: 'GPS Times' },
    { id: 'zakat', title: 'Annual Zakat Calculator', category: 'worship', desc: 'Instant calculation on gold, silver, cash, savings, and investments', icon: <Calculator className="w-4 h-4 text-emerald-400" />, badge: 'Zakat Tool' },

    { id: 'quiz', title: '𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑸𝑼𝑰𝒁 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'quiz', desc: '2,000 verified MCQs in authentic Urdu and English with study reading notes', icon: <Trophy className="w-4 h-4 text-amber-400" />, badge: '2,000 MCQs' },
    { id: 'islamic-mcq-portal', title: '10,000+ Islamic MCQs Bank', category: 'quiz', desc: 'Expansive assessment library for Islamic studies exams and competitions', icon: <Trophy className="w-4 h-4 text-emerald-400" />, badge: '10k Library' },
    { id: 'qa-mcq-hub', title: '100+ Q&A Knowledge Bank', category: 'quiz', desc: 'Bilingual Islamic questions and answers with verified Quran & Hadith citations', icon: <HelpCircle className="w-4 h-4 text-blue-400" />, badge: 'Q&A Hub' },

    { id: 'ai-dream', title: '𝑨𝑰 𝑫𝑹𝑬𝑨𝑴 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'ai', desc: 'Islamic dream symbol analysis grounded in classical scholarship', icon: <Sparkles className="w-4 h-4 text-amber-400" />, badge: 'Dream AI' },
    { id: 'ai-chat', title: 'Gemini AI Islamic Scholar Chat', category: 'ai', desc: 'Ask complex religious questions and receive cited, balanced responses', icon: <Bot className="w-4 h-4 text-emerald-400" />, badge: 'AI Scholar' },
    { id: 'islamic-100-features', title: '100+ Islamic Encyclopedia Features', category: 'ai', desc: 'Comprehensive interactive compendium of Islamic terminology and concepts', icon: <Sparkles className="w-4 h-4 text-rose-400" />, badge: '100+ Features' },
    { id: 'ai-content', title: 'AI Islamic Content Generator', category: 'ai', desc: 'Generate Friday Khutbah outlines, Islamic articles, and social reflections', icon: <Sparkles className="w-4 h-4 text-purple-400" />, badge: 'Content AI' },
    { id: 'islamic-content-studio', title: '𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑪𝑶𝑵𝑻𝑬𝑵𝑻 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'ai', desc: 'Create custom social media banners, Ayah posters, and graphic cards', icon: <Sparkles className="w-4 h-4 text-amber-400" />, badge: 'Poster Maker' },

    { id: 'islamic-apps-content', title: '𝑩𝑬𝑺𝑻 𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑨𝑷𝑷 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', category: 'media', desc: 'Curated directory of top-rated mobile apps for Quran, Hadith, and Salah', icon: <Smartphone className="w-4 h-4 text-emerald-400" />, badge: 'Mobile Apps' },
    { id: 'gallery', title: 'Islamic HD Wallpapers & Gallery', category: 'media', desc: 'High-resolution photography and calligraphy from Makkah and Madinah', icon: <ImageIcon className="w-4 h-4 text-blue-400" />, badge: 'HD Gallery' },
    { id: 'news', title: 'Global Islamic News & Makkah Updates', category: 'media', desc: 'Live news reports on Haramain developments, Ramadan, and global Muslim affairs', icon: <Newspaper className="w-4 h-4 text-slate-300" />, badge: 'News Feed' },
    { id: 'all-portals-live', title: 'All Portals Live Directory (42+)', category: 'media', desc: 'Direct index of every single sanctuary and educational portal in one place', icon: <Layers className="w-4 h-4 text-amber-400" />, badge: 'Full Index' },

    { id: 'support', title: '𝑺𝑼𝑷𝑷𝑶𝑹𝑻 𝑨𝑮𝑬𝑵𝑪𝒀 𝑭𝑶𝑹 𝑨𝑫𝑴𝑰𝑵', category: 'legal', desc: 'Support continuous server hosting, streaming bandwidth, and educational tools', icon: <Heart className="w-4 h-4 text-rose-400" />, badge: 'Sadaqah' },
    { id: 'contact', title: 'Contact Us & WhatsApp Admin', category: 'legal', desc: 'Direct contact form and WhatsApp message line (03036954232)', icon: <Mail className="w-4 h-4 text-emerald-400" />, badge: 'WhatsApp Admin' },
    { id: 'profile', title: 'User Spiritual Profile & Cloud Sync', category: 'legal', desc: 'Track your personal Quran bookmarks, goals, and sync to Firestore', icon: <User className="w-4 h-4 text-amber-400" />, badge: 'Firestore' },
    { id: 'about', title: 'About PROJECT TAGDEED', category: 'legal', desc: 'Learn about our mission to unite the Ummah through authentic knowledge', icon: <Info className="w-4 h-4 text-slate-300" />, badge: 'About' },
    { id: 'privacy', title: 'Privacy Policy & Data Encryption', category: 'legal', desc: 'GDPR and Islamic ethics compliant security policy with PDF export', icon: <Shield className="w-4 h-4 text-emerald-400" />, badge: 'Privacy' },
    { id: 'terms', title: 'Terms of Service & Guidelines', category: 'legal', desc: 'Terms governing respectful usage and verified content moderation', icon: <ShieldCheck className="w-4 h-4 text-slate-300" />, badge: 'Terms' },
    { id: 'admin', title: 'Admin Panel & Latency Suite', category: 'legal', desc: 'Administrator dashboard with real-time latency graphs and message triage', icon: <Shield className="w-4 h-4 text-rose-400" />, badge: 'Admin Portal' }
  ];

  // Exactly the 12 upgraded portals in order with complete running features
  const exact12Portals: PortalSectionItem[] = [
    { 
      id: 'live-kaaba', 
      title: '𝑳𝑰𝑽𝑬 𝑲𝑯𝑨𝑵𝑨 𝑲𝑨𝑩𝑨 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Uninterrupted 24/7 HD satellite broadcast from the Holy Kaaba in Makkah with live Tawaf, Azan, and sacred sanctuary models.', 
      icon: <Radio className="w-6 h-6 text-white animate-pulse" />, 
      badge: 'Portal #01 • Live 24/7',
      runningFeatures: [
        { label: 'Live Tawaf HD 24/7', portalId: 'live-kaaba', badge: 'HD Stream' },
        { label: '3D Interactive Kaaba', portalId: 'three-kaaba', badge: '3D WebGL' },
        { label: 'Hajj & Umrah Pilgrimage Guide', portalId: 'hajj-umrah-guide', badge: 'Guide' },
        { label: 'Makkah History & Sanctuary', portalId: 'makkah', badge: 'History' },
        { label: 'Dual Sanctuaries Hub', portalId: 'makkah-madinah-hub', badge: 'Hub' },
        { label: 'All Portals Live Directory', portalId: 'all-portals-live', badge: '40+ Portals' }
      ]
    },
    { 
      id: 'live-madinah', 
      title: '𝑳𝑰𝑽𝑬 𝑴𝑨𝑫𝑬𝑬𝑵𝑨 𝑴𝑶𝑵𝑬𝑽𝑹𝑨 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Continuous serene satellite live stream of the Prophet’s Mosque, Green Dome, prayers, and 25 Ziyarat portals.', 
      icon: <Video className="w-6 h-6 text-white animate-pulse" />, 
      badge: 'Portal #02 • Live 24/7',
      runningFeatures: [
        { label: 'Live Masjid Nabawi 24/7', portalId: 'live-madinah', badge: 'Live Stream' },
        { label: 'Madinah 25 Ziyarat Hub', portalId: 'madinah-munawwarah-hub', badge: '25 Portals' },
        { label: 'Sacred Ziyarat Video Vault (4K)', portalId: 'ziyarat', badge: '4K Vault' },
        { label: 'Madinah History Archive', portalId: 'madinah', badge: 'Archive' },
        { label: 'Rawdah & Green Dome Tour', portalId: 'live-madinah', badge: 'Rawdah' }
      ]
    },
    { 
      id: 'quran', 
      title: '𝑩𝑬𝑺𝑻 𝑰𝑴𝑨𝑴𝑺 𝑰𝑵 𝑯𝑶𝑳𝒀 𝑸𝑼𝑹𝑨𝑵', 
      desc: 'Complete 114 Surahs with Uthmani script, authentic Urdu Tarjuma (ترجمہ قرآن), English translation, Hifz Memorization Mode, and Gemini AI Tafsir.', 
      icon: <BookOpen className="w-6 h-6 text-white" />, 
      badge: 'Portal #03 • 114 Surahs',
      runningFeatures: [
        { label: 'Tarjuma Quran (ترجمہ قرآن)', portalId: 'quran', badge: 'ترجمہ' },
        { label: '114 Surahs Full Recitation', portalId: 'quran', badge: 'Full Quran' },
        { label: 'Hifz Memorization Mode', portalId: 'quran', badge: 'Hifz Tool' },
        { label: 'Gemini AI Verse Tafsir', portalId: 'quran', badge: 'AI Tafsir' },
        { label: 'Daily Ayah Spotlight', portalId: 'quran', badge: 'Daily' },
        { label: 'Download Quran PDFs & Audio', portalId: 'downloads', badge: 'Downloads' }
      ]
    },
    { 
      id: 'tilawat', 
      title: '𝑯𝑶𝑳𝒀 𝑸𝑼𝑹𝑨𝑵 𝑾𝑰𝑻𝑯 𝑨𝑼𝑫𝑰𝑶', 
      desc: 'Studio-quality Tilawat audio archives by Sudais, Shuraim, Al-Afasy, Al-Ghamdi, and Sheikh Al-Sudais historic audio vault.', 
      icon: <Disc className="w-6 h-6 text-white" />, 
      badge: 'Portal #04 • Audio Vault',
      runningFeatures: [
        { label: 'Sudais, Shuraim & Afasy Audio', portalId: 'tilawat', badge: 'Imams' },
        { label: 'Eid Takbeerat & Sudais Vault', portalId: 'eid', badge: 'Takbeerat' },
        { label: 'Audio Reciter Selection (20+ Imams)', portalId: 'tilawat', badge: 'HQ Audio' },
        { label: 'Download Tilawat Audio MP3', portalId: 'downloads', badge: 'MP3 Vault' }
      ]
    },
    { 
      id: 'hadith', 
      title: '𝑩𝑬𝑺𝑻 𝑯𝑨𝑫𝑰𝑻𝑯 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Search through 10,000 verified Hadiths across Sahih Bukhari, Muslim, Tirmidhi, with Daily Hadith AI and Daily Quotes.', 
      icon: <BookOpen className="w-6 h-6 text-white" />, 
      badge: 'Portal #05 • 10k Hadiths',
      runningFeatures: [
        { label: '10,000 Verified Hadith Search', portalId: 'hadith', badge: '10k Hadiths' },
        { label: 'Daily Hadith (Gemini AI Scholar)', portalId: 'daily-hadith', badge: 'Daily Hadith' },
        { label: 'Daily Islamic Quote (Gemini AI)', portalId: 'daily-islamic-quote', badge: 'Daily Quote' },
        { label: '1400+ Years Islamic History', portalId: 'history', badge: 'History Archive' }
      ]
    },
    { 
      id: 'hisnul-muslim', 
      title: '𝑯𝑰𝑺𝑵𝑼𝑳 𝑴𝑼𝑺𝑳𝑰𝑴 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Complete authentic daily supplications, morning & evening azkar, and protection prayers by Sheikh Saeed Al-Qahtani.', 
      icon: <ShieldCheck className="w-6 h-6 text-white" />, 
      badge: 'Portal #06 • Duas',
      runningFeatures: [
        { label: 'Morning & Evening Azkar', portalId: 'hisnul-muslim', badge: 'Daily Azkar' },
        { label: 'Fortress Protection Prayers', portalId: 'hisnul-muslim', badge: 'Fortress' },
        { label: 'Supplications Search & Copy', portalId: 'hisnul-muslim', badge: 'Search Duas' },
        { label: 'Spiritual Duas Bookmarking', portalId: 'profile', badge: 'Save Duas' }
      ]
    },
    { 
      id: 'tasbeeh', 
      title: '𝑫𝑰𝑮𝑰𝑻𝑨𝑳 𝑻𝑨𝑺𝑩𝑬𝑬𝑯 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Interactive Dhikr counter with bead haptics and Zen mode, plus live visual GPS Qibla compass alignment and Zakat calculator.', 
      icon: <Disc className="w-6 h-6 text-white" />, 
      badge: 'Portal #07 • Tasbeeh & Qibla',
      runningFeatures: [
        { label: 'Digital Tasbeeh & Dhikr Counter', portalId: 'tasbeeh', badge: 'Counter' },
        { label: 'Visual GPS Qibla Compass', portalId: 'tasbeeh', badge: 'GPS Compass' },
        { label: 'Custom Zikr & Streaks Tracker', portalId: 'tasbeeh', badge: 'New' },
        { label: 'Prayer Times & GPS Qibla', portalId: 'prayer-times', badge: 'Prayer Times' },
        { label: 'Annual Zakat Calculator', portalId: 'zakat', badge: 'Zakat' }
      ]
    },
    { 
      id: 'islamic-content-studio', 
      title: '𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑪𝑶𝑵𝑻𝑬𝑵𝑻 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Create beautiful Islamic posts, Quranic verse graphic banners, Hadith reminders, and social media quotes.', 
      icon: <Sparkles className="w-6 h-6 text-white" />, 
      badge: 'Portal #08 • Studio',
      runningFeatures: [
        { label: 'Ayah Graphic Poster Creator', portalId: 'islamic-content-studio', badge: 'Poster' },
        { label: 'Hadith Social Card Maker', portalId: 'islamic-content-studio', badge: 'Social' },
        { label: 'Islamic Quote Designer', portalId: 'islamic-content-studio', badge: 'Studio' },
        { label: 'AI Islamic Content Generator', portalId: 'ai-content', badge: 'AI Generator' },
        { label: 'Islamic HD Wallpapers & Gallery', portalId: 'gallery', badge: 'HD Gallery' }
      ]
    },
    { 
      id: 'quiz', 
      title: '𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑸𝑼𝑰𝒁 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Test your Islamic general knowledge with interactive quizzes (2,000 MCQs in Urdu & English), study guide notes, and Q&A knowledge hub.', 
      icon: <Trophy className="w-6 h-6 text-white" />, 
      badge: 'Portal #09 • Quiz Hub',
      runningFeatures: [
        { label: 'Interactive Quiz Challenge (Urdu/English)', portalId: 'quiz', badge: '2,000 MCQs' },
        { label: 'Test Prep & Islamic Reading Notes', portalId: 'quiz', badge: 'Study Guide' },
        { label: '10,000+ Islamic MCQs Hub', portalId: 'islamic-mcq-portal', badge: '10k MCQs' },
        { label: '100+ Q&A Knowledge Bank', portalId: 'qa-mcq-hub', badge: 'Q&A' },
        { label: 'Download 2,000 MCQs PDF', portalId: 'downloads', badge: 'PDF' }
      ]
    },
    { 
      id: 'islamic-knowledge-hub', 
      title: '𝑲𝑵𝑶𝑾𝑳𝑬𝑫𝑮𝑬 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵 𝑭𝑶𝑹 𝑰𝑺𝑳𝑨𝑴', 
      desc: 'Comprehensive Islamic education portal featuring infinite scrolling articles, AI learning assistant, study plans, and personal library.', 
      icon: <Book className="w-6 h-6 text-white" />, 
      badge: 'Portal #10 • Knowledge Hub',
      runningFeatures: [
        { label: 'Infinite Scroll Articles & Pagination', portalId: 'islamic-knowledge-hub', badge: 'Infinite Scroll' },
        { label: 'AI Learning Assistant & Study Plans', portalId: 'islamic-knowledge-hub', badge: 'AI Learning' },
        { label: 'Quran Studies, Hadith & Seerah', portalId: 'islamic-knowledge-hub', badge: 'Studies' },
        { label: 'Personal Library & Notes', portalId: 'islamic-knowledge-hub', badge: 'Library' },
        { label: 'CMS Content Authoring', portalId: 'islamic-knowledge-hub', badge: 'CMS' }
      ]
    },
    { 
      id: 'ai-dream', 
      title: '𝑨𝑰 𝑫𝑹𝑬𝑨𝑴 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Classical dream interpretation by Ibn Sirin principles, Gemini AI Islamic Scholar chat, global Islamic news, and 100+ Islamic encyclopedia features.', 
      icon: <Sparkles className="w-6 h-6 text-white" />, 
      badge: 'Portal #11 • AI Feature',
      runningFeatures: [
        { label: 'Islamic Dream Interpretation', portalId: 'ai-dream', badge: 'Dream AI' },
        { label: 'Gemini AI Islamic Scholar Chat', portalId: 'ai-chat', badge: 'AI Scholar' },
        { label: '100+ Islamic Encyclopedia Features', portalId: 'islamic-100-features', badge: '100+ Features' },
        { label: 'Global Islamic News & Makkah Feed', portalId: 'news', badge: 'News Feed' }
      ]
    },
    { 
      id: 'islamic-apps-content', 
      title: '𝑩𝑬𝑺𝑻 𝑰𝑺𝑳𝑨𝑴𝑰𝑪 𝑨𝑷𝑷 𝑪𝑶𝑳𝑳𝑬𝑪𝑻𝑰𝑶𝑵', 
      desc: 'Explore verified Islamic apps from Google Play Store, download the official standalone Android APK, and access all 42+ portals.', 
      icon: <Smartphone className="w-6 h-6 text-white" />, 
      badge: 'Portal #12 • Official APK',
      runningFeatures: [
        { label: 'Verified Islamic Play Store Apps', portalId: 'islamic-apps-content', badge: 'Apps' },
        { label: 'Download Standalone Android APK', isExternal: true, link: 'https://median.co/share/yeqoork#apk', badge: 'APK' },
        { label: 'All Portals Live Directory (42+)', portalId: 'all-portals-live', badge: 'Directory' },
        { label: 'Universal Islamic Downloads System', portalId: 'downloads', badge: 'Downloads' }
      ]
    },
    { 
      id: 'support', 
      title: '𝑺𝑼𝑷𝑷𝑶𝑹𝑻 𝑨𝑮𝑬𝑵𝑪𝒀 𝑭𝑶𝑹 𝑨𝑫𝑴𝑰𝑵', 
      desc: 'Support platform operations (Sadaqah Jariyah), send direct messages, WhatsApp admin, user profiles, privacy policy, and terms.', 
      icon: <Mail className="w-6 h-6 text-white" />, 
      badge: 'Portal #13 • Support & Legal',
      runningFeatures: [
        { label: 'Sadaqah Jariyah Support Us', portalId: 'support', badge: 'Sadaqah' },
        { label: 'Direct Contact & WhatsApp Admin', portalId: 'contact', badge: 'WhatsApp' },
        { label: 'User Spiritual Profile & Cloud Sync', portalId: 'profile', badge: 'Firestore' },
        { label: 'About PROJECT TAGDEED', portalId: 'about', badge: 'About' },
        { label: 'Privacy Policy & Data Encryption', portalId: 'privacy', badge: 'Privacy' },
        { label: 'Terms of Service & Compliance', portalId: 'terms', badge: 'Terms' },
        { label: 'Admin Security Dashboard', portalId: 'admin', badge: 'Admin Portal' }
      ]
    }
  ];

  const filteredPortals = exact12Portals.filter(p => {
    if (!globalSearchQuery.trim()) return true;
    const q = globalSearchQuery.toLowerCase();
    const matchesTitleOrDesc = p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    const matchesFeature = p.runningFeatures.some(f => f.label.toLowerCase().includes(q));
    return matchesTitleOrDesc || matchesFeature;
  });

  const handleLaunchFeature = (feat: SubFeature, e: React.MouseEvent) => {
    e.stopPropagation();
    if (feat.isExternal && feat.link) {
      window.open(feat.link, '_blank');
    } else if (feat.portalId) {
      setCurrentPortal(feat.portalId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredModalFeatures = masterRunningFeaturesList.filter(item => {
    const matchCat = modalCategoryFilter === 'all' || item.category === modalCategoryFilter;
    const matchSearch = !modalSearchQuery.trim() || 
      item.title.toLowerCase().includes(modalSearchQuery.toLowerCase()) || 
      item.desc.toLowerCase().includes(modalSearchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-black text-white space-y-8 sm:space-y-12 pb-32 animate-fadeIn font-sans">
      
      {/* Home Page: Portal Section Header with Voice Search & All Running Features Launcher */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <div className="bg-[#0d0d0d] border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                  ALL 42+ RUNNING FEATURES ACTIVE & VERIFIED
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wider">
                Official Portal Section (12 Core Portals)
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
                All 12 primary verified portals arranged in order. All 42+ remaining features, tools, and services are actively running under their respective portal sections below.
              </p>
            </div>

            {/* Quick Action Button to Open All Running Features Directory */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <button
                onClick={() => setShowAllRunningFeaturesModal(true)}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                <Activity className="w-4 h-4 text-slate-950 animate-pulse" />
                <span>🚀 View All 42 Running Features</span>
              </button>

              <button
                onClick={() => { setCurrentPortal('admin'); window.scrollTo(0, 0); }}
                className="px-5 py-3.5 rounded-xl bg-[#161616] hover:bg-neutral-800 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Admin Panel</span>
              </button>
            </div>
          </div>

          {/* Voice Search Bar & Quick Running Features Shortcuts */}
          <div className="space-y-4 pt-4 border-t border-neutral-800/80">
            <div className="relative flex items-center max-w-2xl">
              <Search className="absolute left-3.5 w-4 h-4 text-neutral-400 pointer-events-none" />
              <input
                type="text"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder={isListening ? "LISTENING... SPEAK NOW..." : "SEARCH ANY RUNNING FEATURE OR PORTAL (E.G. TAWAF, URDU QUIZ, DOWNLOADS)..."}
                className={`w-full pl-10 pr-24 py-3 bg-[#161616] border ${isListening ? 'border-white ring-2 ring-white/30 animate-pulse' : 'border-neutral-700'} rounded-xl text-white text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-white shadow-inner transition-all placeholder-neutral-500`}
              />
              <div className="absolute right-2.5 flex items-center space-x-1">
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center space-x-1 ${
                    isListening
                      ? 'bg-white text-black animate-bounce'
                      : 'bg-neutral-800 hover:bg-white hover:text-black text-neutral-200 border border-neutral-700'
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

            {voiceNotice && (
              <p className="text-[10px] text-amber-400 font-bold tracking-wide mt-1 animate-fadeIn">
                ⚠️ {voiceNotice}
              </p>
            )}

            {/* Quick Runner Pills: Most Popular Running Features */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
              <span className="text-[10px] font-black text-neutral-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Quick Launch:
              </span>
              {[
                { label: '🔴 Live Kaaba', id: 'live-kaaba' as PortalId },
                { label: '🟢 Live Madina', id: 'live-madinah' as PortalId },
                { label: '📖 Holy Quran 114', id: 'quran' as PortalId },
                { label: '🎧 Tilawat Audio', id: 'tilawat' as PortalId },
                { label: '📜 10K Hadiths', id: 'hadith' as PortalId },
                { label: '🛡️ Hisnul Muslim', id: 'hisnul-muslim' as PortalId },
                { label: '📿 Digital Tasbeeh', id: 'tasbeeh' as PortalId },
                { label: '🏆 Urdu Quiz (2,000)', id: 'quiz' as PortalId },
                { label: '🤖 AI Scholar', id: 'ai-chat' as PortalId },
                { label: '📥 Universal Downloads', id: 'downloads' as PortalId },
                { label: '🖼️ Islamic Gallery', id: 'gallery' as PortalId },
                { label: '📰 Islamic News', id: 'news' as PortalId },
                { label: '💬 WhatsApp Admin', id: 'contact' as PortalId }
              ].map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => { setCurrentPortal(pill.id); window.scrollTo(0, 0); }}
                  className="px-3 py-1 rounded-full bg-[#161616] hover:bg-white hover:text-black text-neutral-300 border border-neutral-800 text-[11px] font-bold shrink-0 transition-all cursor-pointer shadow-xs"
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portal Section Grid in Black and White Structure */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortals.map((portal) => (
            <div
              key={portal.id}
              onClick={() => { setCurrentPortal(portal.id); window.scrollTo(0, 0); }}
              className="border border-neutral-800 hover:border-emerald-500 rounded-2xl p-6 bg-[#0d0d0d] shadow-lg hover:shadow-2xl hover:shadow-emerald-500/20 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 flex items-center justify-center border border-neutral-800 text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all shadow-sm">
                    {portal.icon}
                  </div>
                  {portal.badge && (
                    <span className="text-[10px] font-black uppercase tracking-widest text-neutral-200 bg-neutral-900 px-2.5 py-1 rounded-full border border-neutral-700">
                      {portal.badge}
                    </span>
                  )}
                </div>
                
                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-neutral-200 transition-colors uppercase tracking-wide leading-snug">
                    {portal.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-normal mt-1.5">
                    {portal.desc}
                  </p>
                </div>

                {/* All Data & Running Features inside this Portal Section */}
                <div className="pt-2 border-t border-neutral-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-neutral-500 block">
                      Running Features in this Portal ({portal.runningFeatures.length}):
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Running" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {portal.runningFeatures.map((feat, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => handleLaunchFeature(feat, e)}
                        className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#161616] text-neutral-300 hover:bg-white hover:text-black transition-all border border-neutral-800 shadow-xs cursor-pointer group/btn"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover/btn:bg-black" />
                        <span>{feat.label}</span>
                        {feat.isExternal && <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs font-bold">
                <span className="text-neutral-300 group-hover:text-white flex items-center space-x-1.5 uppercase tracking-wider text-[11px] font-black">
                  <span>OPEN COMPLETE PORTAL</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredPortals.length === 0 && (
          <div className="py-16 text-center text-xs text-neutral-500 uppercase tracking-widest bg-[#0d0d0d] rounded-2xl border border-neutral-800 p-8">
            No matching portal or feature found for "{globalSearchQuery}".
          </div>
        )}
      </section>

      {/* Admin Panel & WhatsApp Contact Section at Home Page End */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-gradient-to-r from-emerald-950/60 via-[#0c1410] to-amber-950/40 border border-emerald-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-widest">
                Official Administration & Support
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-wide">
                Connect with Website Admin
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Have questions, support requests, or feedback? Contact the administrator instantly via WhatsApp or access the secure Developer Admin Dashboard below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://wa.me/923036954232"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <span>💬 WhatsApp Admin: 03036954232</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => { setCurrentPortal('admin'); window.scrollTo(0, 0); }}
                className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-amber-500/30 transition-all cursor-pointer"
              >
                <span>🔒 Open Admin Panel</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal: All 42 Running Features Directory & Direct Launcher */}
      {showAllRunningFeaturesModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
          <div className="bg-[#0e0e0e] border border-neutral-700 rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-neutral-800 flex items-center justify-between gap-4 bg-[#141414]">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                    MASTER RUNNING FEATURES HUB
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide mt-1">
                  All 42+ Running Features & Active Portals
                </h3>
              </div>

              <button
                onClick={() => setShowAllRunningFeaturesModal(false)}
                className="w-10 h-10 rounded-xl bg-neutral-800 hover:bg-white hover:text-black text-neutral-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Filters & Search */}
            <div className="p-6 border-b border-neutral-800/80 space-y-4 bg-[#111111]">
              <div className="relative">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={modalSearchQuery}
                  onChange={(e) => setModalSearchQuery(e.target.value)}
                  placeholder="FILTER RUNNING FEATURES BY NAME OR DESCRIPTION..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#181818] border border-neutral-700 rounded-xl text-white text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-white shadow-inner"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
                {[
                  { id: 'all', label: 'All (42)' },
                  { id: 'sanctuary', label: 'Sanctuaries (9)' },
                  { id: 'quran', label: 'Quran & Tilawat (4)' },
                  { id: 'hadith', label: 'Hadith & History (4)' },
                  { id: 'worship', label: 'Worship & Qibla (4)' },
                  { id: 'quiz', label: 'Quizzes & MCQs (3)' },
                  { id: 'ai', label: 'AI Intelligence (5)' },
                  { id: 'media', label: 'Media & Apps (4)' },
                  { id: 'legal', label: 'Legal & Admin (7)' },
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setModalCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      modalCategoryFilter === cat.id
                        ? 'bg-white text-black font-black shadow-md'
                        : 'bg-[#181818] text-neutral-400 hover:text-white border border-neutral-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Feature Cards Grid */}
            <div className="p-6 overflow-y-auto space-y-4 max-h-[60vh]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredModalFeatures.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setCurrentPortal(item.id);
                      setShowAllRunningFeaturesModal(false);
                      window.scrollTo(0, 0);
                    }}
                    className="p-4 rounded-2xl bg-[#141414] border border-neutral-800 hover:border-neutral-500 transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center">
                          {item.icon}
                        </div>
                        <span className="inline-flex items-center space-x-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>RUNNING</span>
                        </span>
                      </div>
                      
                      <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors uppercase">
                        {item.title}
                      </h4>
                      <p className="text-xs text-neutral-400 leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[11px] font-bold text-neutral-400 group-hover:text-white">
                      <span>Launch Feature</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>

              {filteredModalFeatures.length === 0 && (
                <div className="text-center py-12 text-xs text-neutral-500 uppercase tracking-widest">
                  No running feature matched your search criteria.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-neutral-800 bg-[#141414] flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono">
                Showing {filteredModalFeatures.length} of {masterRunningFeaturesList.length} verified running features
              </span>
              <button
                onClick={() => setShowAllRunningFeaturesModal(false)}
                className="px-5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold uppercase text-[11px]"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Three Lines Menu Drawer */}
      <BottomThreeLinesMenu 
        setCurrentPortal={setCurrentPortal} 
        pageName="Home"
        externalIsOpen={showThreeLinesMenu}
        onExternalClose={() => setShowThreeLinesMenu(false)}
      />

      {/* Floating Gemini Chatbot Bot in Bottom Left Side */}
      <GeminiChatWidget />

      {/* Home Bottom Navigation Bar */}
      <HomeBottomNavBar 
        setCurrentPortal={setCurrentPortal}
        onOpenThreeLinesMenu={() => setShowThreeLinesMenu(true)}
        onOpenGeminiChat={() => {
          const btn = document.querySelector('button[title*="TAGDEED AI CHAT"]') as HTMLButtonElement;
          if (btn) btn.click();
        }}
      />

    </div>
  );
};
