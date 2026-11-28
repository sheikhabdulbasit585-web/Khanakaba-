import React, { useState, useMemo } from 'react';
import { PortalId, Language } from '../types';
import { TRANSLATIONS, PORTAL_TRANSLATIONS } from '../utils/translations';
import { 
  Globe, CheckCircle2, Copy, Check, ExternalLink, Search, Sparkles, 
  Share2, Shield, Radio, BookOpen, Clock, Disc, Download, Video, 
  MapPin, Bot, Moon, Calculator, Trophy, Building2, ShieldCheck, Heart, 
  ArrowRight, Filter, Info, Laptop, Smartphone
} from 'lucide-react';

interface AllPortalsLivePortalProps {
  setCurrentPortal: (portal: PortalId) => void;
  language?: Language;
}

interface PortalMetadata {
  id: PortalId;
  nameEn: string;
  nameUr: string;
  nameAr: string;
  category: 'sanctuary' | 'quran' | 'duas' | 'ai-tools' | 'knowledge' | 'media' | 'system';
  categoryLabel: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  isFeatured?: boolean;
}

export const AllPortalsLivePortal: React.FC<AllPortalsLivePortalProps> = ({ 
  setCurrentPortal, 
  language = 'en' 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://khana-kaba.app';

  const portals: PortalMetadata[] = [
    {
      id: 'intro-gate',
      nameEn: 'Website Introduction Gate',
      nameUr: 'ویب سائٹ تعارفی گیٹ',
      nameAr: 'بوابة الدخول الرسمية للموقع',
      category: 'system',
      categoryLabel: 'Sanctuary Entry',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      description: 'The official landing gateway welcoming visitors with sacred visual ambiance and language selection.',
      features: ['Landing Gateway', 'Trilingual Switcher', 'Direct Navigation'],
      isFeatured: true
    },
    {
      id: 'home',
      nameEn: 'Main Islamic Home Portal',
      nameUr: 'مرکزی ہوم پورٹل',
      nameAr: 'الصفحة الرئيسية للبوابات',
      category: 'system',
      categoryLabel: 'Main Directory',
      icon: <Building2 className="w-5 h-5 text-emerald-400" />,
      description: 'Central hub featuring hero sanctuary visuals, live statistics, quick links and full portal directory.',
      features: ['Global Search', 'Live Stats', 'Directory of All Portals'],
      isFeatured: true
    },
    {
      id: 'makkah-madinah-hub',
      nameEn: 'Makkah & Madinah Sanctuaries Hub',
      nameUr: 'مکہ مکرمہ اور مدینہ منورہ زیارات',
      nameAr: 'بوابة الحرمين الشريفين والمعالم المقدسة',
      category: 'sanctuary',
      categoryLabel: 'Holy Sanctuaries',
      icon: <Building2 className="w-5 h-5 text-amber-400" />,
      description: 'Unified dual-sanctuary portal detailing Masjid al-Haram, Masjid Nabawi, Cave of Hira, and Mount Uhud.',
      features: ['Dual Sanctuary', 'Ziyarat Directory', 'Verified History'],
      isFeatured: true
    },
    {
      id: 'madinah-munawwarah-hub',
      nameEn: 'Madinah Munawwarah Hub (25 Portals)',
      nameUr: 'مدینہ منورہ ہب (25 پورٹلز)',
      nameAr: 'مركز المدينة المنورة (25 بوابة تاريخية)',
      category: 'sanctuary',
      categoryLabel: 'Holy Sanctuaries',
      icon: <Building2 className="w-5 h-5 text-emerald-400" />,
      description: 'Complete 25-portal Madinah expansion covering Roza-e-Rasool ﷺ, Riyad-ul-Jannah, Baqi, and Interactive Map.',
      features: ['25 Subportals', 'Interactive Madinah Map', 'Gate & Facility Guides'],
      isFeatured: true
    },
    {
      id: 'live-kaaba',
      nameEn: 'Live Kaaba 24/7 HD Stream',
      nameUr: 'لائیو خانہ کعبہ نشریات 24/7',
      nameAr: 'بث مباشر الكعبة المشرفة 24/7',
      category: 'sanctuary',
      categoryLabel: 'Live Streams',
      icon: <Radio className="w-5 h-5 text-rose-500 animate-pulse" />,
      description: '24/7 uninterrupted high-definition live broadcast directly from Masjid al-Haram in Makkah.',
      features: ['24/7 HD Broadcast', 'Tawaf Live Stream', 'Makkah Azan Live'],
      isFeatured: true
    },
    {
      id: 'live-madinah',
      nameEn: 'Live Madinah 24/7 HD Stream',
      nameUr: 'لائیو مسجد نبوی شریف 24/7',
      nameAr: 'بث مباشر المسجد النبوي الشريف 24/7',
      category: 'sanctuary',
      categoryLabel: 'Live Streams',
      icon: <Video className="w-5 h-5 text-emerald-400 animate-pulse" />,
      description: '24/7 live transmission of prayers, azan, and the serene courtyard of Masjid an-Nabawi in Madinah.',
      features: ['24/7 HD Stream', 'Madinah Azan', 'Prophet Mosque View'],
      isFeatured: true
    },
    {
      id: 'quran',
      nameEn: 'Holy Quran (114 Surahs)',
      nameUr: 'قرآن مجید (114 سورتیں)',
      nameAr: 'القرآن الكريم كاملاً (114 سورة)',
      category: 'quran',
      categoryLabel: 'Holy Quran',
      icon: <BookOpen className="w-5 h-5 text-amber-400" />,
      description: 'Complete Quran text in Uthmani script with English & Urdu translations and verified tafseer commentary.',
      features: ['114 Surahs', 'Uthmani Script', 'Urdu & English Translation', 'Surah Search'],
      isFeatured: true
    },
    {
      id: 'tilawat',
      nameEn: 'Imam Tilawat & Audio Recitations',
      nameUr: 'ائمہ حرمین تلاوت و آڈیو لائبریری',
      nameAr: 'تلاوات أئمة الحرمين الشريفين',
      category: 'quran',
      categoryLabel: 'Holy Quran',
      icon: <Sparkles className="w-5 h-5 text-amber-300" />,
      description: 'High-quality audio recitations by world-renowned Imams including Sheikh Al-Sudais, Al-Shuraim, Al-Ghamdi, and more.',
      features: ['Imams Audio Library', 'Background Player', 'MP3 Download'],
    },
    {
      id: 'hadith',
      nameEn: 'Hadith Collection (10,000+)',
      nameUr: 'مجموعہ کتبِ احادیث (10,000+)',
      nameAr: 'موسوعة الأحاديث النبوية الشريفة',
      category: 'quran',
      categoryLabel: 'Hadith Sciences',
      icon: <BookOpen className="w-5 h-5 text-amber-400" />,
      description: 'Search through 10,000 authenticated Hadiths from Sahih Al-Bukhari, Sahih Muslim, and classical Sunan collections.',
      features: ['10,000+ Sahih Hadiths', 'Arabic + Urdu + English', 'Narrator Search'],
    },
    {
      id: 'daily-hadith',
      nameEn: 'Daily Hadith & Scholar Reflections',
      nameUr: 'روزانہ کی حدیث مبارکہ',
      nameAr: 'حديث اليوم المبارك وتأملات شرعية',
      category: 'quran',
      categoryLabel: 'Hadith Sciences',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      description: 'Daily rotating prophetic wisdom paired with authentic scholar reflections and Gemini AI Islamic insights.',
      features: ['Daily Rotating Hadith', 'AI Reflections', 'Shareable Cards'],
    },
    {
      id: 'hisnul-muslim',
      nameEn: 'Hisnul Muslim (حصن المسلم)',
      nameUr: 'حصن المسلم (مستند مسنون دعائیں)',
      nameAr: 'حصن المسلم من أذكار الكتاب والسنة',
      category: 'duas',
      categoryLabel: 'Supplications',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      description: 'Complete authentic fortress of the Muslim supplications by Sheikh Saeed bin Ali Al-Qahtani with audio and counter.',
      features: ['Authentic Duas', 'Morning & Evening Azkar', 'Repetition Counter'],
      isFeatured: true
    },
    {
      id: 'tasbeeh',
      nameEn: 'Digital Tasbeeh Counter',
      nameUr: 'ڈیجیٹل تسبیح کاؤنٹر',
      nameAr: 'المسبحة الإلكترونية الذكية',
      category: 'duas',
      categoryLabel: 'Supplications',
      icon: <Disc className="w-5 h-5 text-emerald-300" />,
      description: 'Interactive digital counter with vibration feedback, preset zikr lists, and daily history saving.',
      features: ['Haptic Feedback', 'Custom Azkar', 'Daily Dhikr History'],
    },
    {
      id: 'ai-chat',
      nameEn: 'Gemini AI Islamic Scholar Chat',
      nameUr: 'جیمنی اے آئی اسلامی اسکالر چیٹ',
      nameAr: 'المساعد الإسلامي الذكي (جيميني)',
      category: 'ai-tools',
      categoryLabel: 'AI & Tools',
      icon: <Bot className="w-5 h-5 text-amber-400" />,
      description: 'Intelligent multi-turn Islamic chatbot referencing the Quran and verified Sunnah for everyday guidance.',
      features: ['Gemini 4 Powered', 'Quran References', 'Scholarly Context'],
      isFeatured: true
    },
    {
      id: 'islamic-content-studio',
      nameEn: 'Islamic Content Studio',
      nameUr: 'اسلامک کنٹینٹ سٹوڈیو',
      nameAr: 'استوديو المحتوى والتصاميم الإسلامية',
      category: 'ai-tools',
      categoryLabel: 'AI & Tools',
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      description: 'Design beautiful Quranic ayah cards, social media quote posts, Hadith banners, and YouTube scripts.',
      features: ['Card Generator', 'Ayah Typography', 'HD Image Export'],
    },
    {
      id: 'ai-dream',
      nameEn: 'AI Dream Interpreter',
      nameUr: 'اسلامی تعبیرِ خواب (اے آئی)',
      nameAr: 'تفسير الرؤى والأحلام الشرعي',
      category: 'ai-tools',
      categoryLabel: 'AI & Tools',
      icon: <Moon className="w-5 h-5 text-violet-400" />,
      description: 'Interpret dreams according to classical Sunni scholar principles, Quranic metaphors, and Ibn Sirin references.',
      features: ['Ibn Sirin Principles', 'Islamic Metaphors', 'Spiritual Guidance'],
    },
    {
      id: 'zakat',
      nameEn: 'Zakat Calculator',
      nameUr: 'زکوٰۃ کیلکولیٹر',
      nameAr: 'حاسبة الزكاة الشرعية المعتمدة',
      category: 'ai-tools',
      categoryLabel: 'AI & Tools',
      icon: <Calculator className="w-5 h-5 text-emerald-400" />,
      description: 'Accurate calculation of obligatory Zakat on gold, silver, cash, bank deposits, and business merchandise.',
      features: ['Gold & Silver Nisab', 'Multi-currency Support', 'Instant Calculation'],
    },
    {
      id: 'prayer-times',
      nameEn: 'Prayer Times & GPS Qibla Compass',
      nameUr: 'اوقاتِ نماز اور قبلہ نما',
      nameAr: 'مواقيت الصلاة واتجاه القبلة الذكية',
      category: 'ai-tools',
      categoryLabel: 'AI & Tools',
      icon: <Clock className="w-5 h-5 text-cyan-400" />,
      description: 'Precise global prayer schedules based on astronomical calculation and interactive GPS Qibla pointer.',
      features: ['5 Daily Prayers', 'GPS Qibla Compass', 'Global Azan Timetable'],
    },
    {
      id: 'three-kaaba',
      nameEn: '3D Interactive Kaaba Explorer',
      nameUr: 'تھری ڈی انٹرایکٹو خانہ کعبہ',
      nameAr: 'مجسم الكعبة المشرفة ثلاثي الأبعاد',
      category: 'ai-tools',
      categoryLabel: 'AI & Tools',
      icon: <Sparkles className="w-5 h-5 text-amber-300" />,
      description: 'Interactive 3D model of the Kaaba with Kiswah details, Maqam Ibrahim, and spatial orientation.',
      features: ['Three.js 3D Engine', '360 Orbit Controls', 'Architectural Hotspots'],
    },
    {
      id: 'islamic-100-features',
      nameEn: '100+ Islamic Content Features',
      nameUr: '100+ اسلامی مضامین و انسائیکلوپیڈیا',
      nameAr: '100+ ميزة وموسوعة إسلامية موثقة',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      description: 'Extensive encyclopedia spanning Aqeedah, Quranic sciences, Fiqh rulings, Seerah, and verified PDF reports.',
      features: ['100+ Authenticated Articles', 'PDF Document Export', 'Multi-language'],
      isFeatured: true
    },
    {
      id: 'qa-mcq-hub',
      nameEn: '100+ Q&A & MCQ Testing Hub',
      nameUr: '100+ سوال و جواب اور ایم سی کیوز',
      nameAr: 'مركز الأسئلة والأجوبة والمسابقات',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <BookOpen className="w-5 h-5 text-emerald-400" />,
      description: 'Curated 100+ Islamic questions & answers encyclopedia plus interactive MCQ test module.',
      features: ['100 Q&A Encyclopedia', 'Interactive MCQs', 'Question Creator'],
    },
    {
      id: 'quiz',
      nameEn: 'Islamic Quiz & Knowledge Challenge',
      nameUr: 'اسلامک کوئز پورٹل',
      nameAr: 'مسابقات المعرفة والثقافة الإسلامية',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      description: 'Engaging interactive trivia quizzes with scoring, instant explanations, and leaderboard rewards.',
      features: ['Timed Quizzes', 'Score Tracking', 'Answer Explanations'],
    },
    {
      id: 'hajj-umrah-guide',
      nameEn: 'Hajj & Umrah Step-by-Step Guide',
      nameUr: 'حج و عمرہ رہنمائی گائیڈ',
      nameAr: 'دليل مناسك الحج والعمرة خطوة بخطوة',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <MapPin className="w-5 h-5 text-amber-400" />,
      description: 'Comprehensive pilgrimage companion detailing Ihram, Tawaf, Sa’i, Rami al-Jamarat, and essential rulings.',
      features: ['Step-by-Step Rites', 'Duas for Pilgrimage', 'Downloadable Checklist'],
    },
    {
      id: 'eid',
      nameEn: 'Eid & Sheikh Al-Sudais Portal',
      nameUr: 'عید پورٹل اور شیخ السدیس تلاوت',
      nameAr: 'بوابة العيد وتلاوات الشيخ السديس',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      description: 'Celebrations, Takbeerat, and Islamic rulings for Eid al-Fitr & Eid al-Adha with exclusive Al-Sudais audio.',
      features: ['Eid Rulings', 'Eid Takbeerat Audio', 'Al-Sudais Special Recitations'],
    },
    {
      id: 'history',
      nameEn: 'Islamic History & Seerah Articles',
      nameUr: 'اسلامی تاریخ اور مضامین',
      nameAr: 'التاريخ الإسلامي والسيرة النبوية',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <BookOpen className="w-5 h-5 text-amber-500" />,
      description: 'Chronicles of the Golden Age of Islam, early Caliphs, holy battles, and architectural evolution.',
      features: ['Chronological History', 'Authentic References', 'Illustrated Timelines'],
    },
    {
      id: 'news',
      nameEn: 'Islamic World News & Haramain Updates',
      nameUr: 'اسلامی خبریں اور حرمین اپ ڈیٹس',
      nameAr: 'أخبار العالم الإسلامي والحرمين الشريفين',
      category: 'knowledge',
      categoryLabel: 'Knowledge & Edu',
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      description: 'Verified updates on Makkah, Madinah, seasonal Hajj preparations, and global Islamic heritage news.',
      features: ['Haramain Updates', 'Verified Sources', 'Event Announcements'],
    },
    {
      id: 'downloads',
      nameEn: 'Portal Downloads (19 Categories)',
      nameUr: 'پورٹل ڈاؤن لوڈز سینٹر (19 شعبہ جات)',
      nameAr: 'مركز التحميل الشامل (19 فئة معتمدة)',
      category: 'media',
      categoryLabel: 'Downloads & Media',
      icon: <Download className="w-5 h-5 text-amber-400" />,
      description: 'Authorized download center providing verified PDF books, MP3 recitations, video guides, and 4K wallpapers.',
      features: ['19 Verified Categories', 'Direct PDF Downloads', 'High-res Wallpapers'],
      isFeatured: true
    },
    {
      id: 'ziyarat',
      nameEn: 'YouTube Ziyarat Channels & Videos',
      nameUr: 'یوٹیوب زیارات چینلز اور ویڈیوز',
      nameAr: 'قنوات ومقاطع الزيارات المرئية',
      category: 'media',
      categoryLabel: 'Downloads & Media',
      icon: <Video className="w-5 h-5 text-rose-400" />,
      description: 'Curated official video channels showcasing sacred sites in Makkah, Madinah, and spiritual documentaries.',
      features: ['Video Directory', 'Documentaries', 'High-res Playback'],
    },
    {
      id: 'gallery',
      nameEn: 'Islamic Photo Gallery & 4K Wallpapers',
      nameUr: 'اسلامک فوٹو گیلری و وال پیپرز',
      nameAr: 'معرض الصور والخلفيات الإسلامية بدقة 4K',
      category: 'media',
      categoryLabel: 'Downloads & Media',
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      description: 'High-resolution photography of the Holy Kaaba, Masjid Nabawi domes, minarets, and Islamic calligraphy.',
      features: ['4K Wallpapers', 'Categorized Photos', 'Free Downloads'],
    },
    {
      id: 'profile',
      nameEn: 'User Spiritual Dashboard',
      nameUr: 'صارف کا روحانی ڈیش بورڈ',
      nameAr: 'لوحة التحكم الروحية للمستخدم',
      category: 'system',
      categoryLabel: 'Platform Services',
      icon: <Shield className="w-5 h-5 text-amber-400" />,
      description: 'Personalized dashboard to manage bookmarks, Quran reading progress, Tasbeeh history, and favorites.',
      features: ['Quran Progress Tracker', 'Saved Bookmarks', 'Tasbeeh Log'],
    },
    {
      id: 'admin',
      nameEn: 'Admin Portal & Content Manager',
      nameUr: 'ایڈمن کنٹرول پینل',
      nameAr: 'لوحة إدارة المحتوى والأنظمة',
      category: 'system',
      categoryLabel: 'Platform Services',
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
      description: 'Management console for support inquiries, newsletter subscribers, and platform monitoring.',
      features: ['Support Inquiries', 'Subscriber Management', 'Security Audit'],
    },
    {
      id: 'support',
      nameEn: 'Support Us & Help System',
      nameUr: 'سپورٹ سسٹم اور مدد',
      nameAr: 'مركز الدعم الفني والمساعدة',
      category: 'system',
      categoryLabel: 'Platform Services',
      icon: <Heart className="w-5 h-5 text-rose-400" />,
      description: 'Direct communication portal for user queries, feature requests, and feedback.',
      features: ['Inquiry Submission', 'Email Notification Dispatch', 'Community Support'],
    },
    {
      id: 'contact',
      nameEn: 'Contact Us',
      nameUr: 'ہم سے رابطہ کریں',
      nameAr: 'اتصل بنا',
      category: 'system',
      categoryLabel: 'Platform Services',
      icon: <Globe className="w-5 h-5 text-teal-400" />,
      description: 'Direct contact coordinates, email communication, and official channels.',
      features: ['Contact Coordinates', 'Official Channels', 'Direct Form'],
    },
    {
      id: 'about',
      nameEn: 'About KHANA KABA Platform',
      nameUr: 'خانہ کعبہ پلیٹ فارم کے بارے میں',
      nameAr: 'عن منصة الكعبة المشرفة',
      category: 'system',
      categoryLabel: 'Platform Services',
      icon: <Info className="w-5 h-5 text-indigo-400" />,
      description: 'Mission statement, Islamic authenticity standards, technology stack, and editorial guidelines.',
      features: ['Mission & Vision', 'Scholarly Standards', 'Platform Overview'],
    },
    {
      id: 'privacy',
      nameEn: 'Privacy Policy',
      nameUr: 'رازداری کی پالیسی',
      nameAr: 'سياسة الخصوصية وحماية البيانات',
      category: 'system',
      categoryLabel: 'Legal & Policies',
      icon: <Shield className="w-5 h-5 text-slate-400" />,
      description: 'Commitment to user privacy, data security, zero ads, and non-commercial service.',
      features: ['No Trackers', 'Zero Ad Networks', 'SSL Security'],
    },
    {
      id: 'terms',
      nameEn: 'Terms & Conditions',
      nameUr: 'شرائط و ضوابط',
      nameAr: 'الشروط والأحكام العامة',
      category: 'system',
      categoryLabel: 'Legal & Policies',
      icon: <Shield className="w-5 h-5 text-slate-400" />,
      description: 'Standard respectful usage terms for authentic Islamic content, downloads, and streaming.',
      features: ['Free for Personal Use', 'Authentic Islamic Respect', 'Fair Use Rulings'],
    }
  ];

  const categories = [
    { id: 'all', label: language === 'ur' ? 'تمام پورٹلز' : language === 'ar' ? 'جميع البوابات' : 'All Portals' },
    { id: 'sanctuary', label: language === 'ur' ? 'حرمین شریفین' : language === 'ar' ? 'الحرمان الشريفان' : 'Holy Sanctuaries' },
    { id: 'quran', label: language === 'ur' ? 'قرآن و حدیث' : language === 'ar' ? 'القرآن والحديث' : 'Quran & Hadith' },
    { id: 'duas', label: language === 'ur' ? 'دعائیں و اذکار' : language === 'ar' ? 'الأذكار والدعاء' : 'Duas & Azkar' },
    { id: 'ai-tools', label: language === 'ur' ? 'اے آئی و سمارٹ ٹولز' : language === 'ar' ? 'الذكاء والخدمات' : 'AI & Digital Tools' },
    { id: 'knowledge', label: language === 'ur' ? 'اسلامی علوم' : language === 'ar' ? 'العلوم الإسلامية' : 'Knowledge & Edu' },
    { id: 'media', label: language === 'ur' ? 'ڈاؤن لوڈز و میڈیا' : language === 'ar' ? 'التحميل والمرئيات' : 'Downloads & Media' },
    { id: 'system', label: language === 'ur' ? 'پلیٹ فارم و سروسز' : language === 'ar' ? 'خدمات المنصة' : 'Platform & System' },
  ];

  const filteredPortals = useMemo(() => {
    return portals.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesQuery = 
        p.id.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.nameUr.toLowerCase().includes(q) ||
        p.nameAr.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [portals, activeCategory, searchQuery]);

  const handleCopyLink = (portalId: PortalId) => {
    const fullUrl = `${origin}/#${portalId}`;
    navigator.clipboard.writeText(fullUrl).then(() => {
      setCopiedId(portalId);
      setTimeout(() => setCopiedId(null), 3000);
    });
  };

  const handleCopyAllLinks = () => {
    const allLinksText = portals.map(p => `${p.nameEn} (${p.nameAr}): ${origin}/#${p.id}`).join('\n');
    navigator.clipboard.writeText(allLinksText).then(() => {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 3000);
    });
  };

  const handleShareDomain = () => {
    const shareData = {
      title: 'KHANA KABA & MADINAH MUNAWWARAH Official Portal',
      text: 'Explore 40+ authentic live Islamic portals, 24/7 Live Kaaba and Madinah streams, Holy Quran, Hisnul Muslim, and downloads.',
      url: origin
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard.writeText(origin).then(() => {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 3000);
      });
    }
  };

  const handleNavigate = (portalId: PortalId) => {
    setCurrentPortal(portalId);
    window.location.hash = `#${portalId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 space-y-12 animate-fadeIn selection:bg-amber-500 selection:text-black">
      
      {/* Hero Live Domain Inspection Banner */}
      <section className="max-w-7xl mx-auto bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 border-2 border-amber-500/60 rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(245,158,11,0.2)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6">
          
          {/* Status Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center space-x-2.5 bg-slate-900/95 border border-emerald-500/50 px-4 py-2 rounded-full text-xs font-bold shadow-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-emerald-400 font-extrabold">LIVE ON DOMAIN</span>
              <span className="text-slate-400">•</span>
              <span className="text-amber-300">{portals.length} Official Portals Operational</span>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <button
                onClick={handleShareDomain}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-emerald-800 text-slate-200 hover:text-white hover:bg-slate-800 flex items-center space-x-2 transition-all font-semibold"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Share Domain</span>
              </button>

              <button
                onClick={handleCopyAllLinks}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 font-extrabold flex items-center space-x-2 transition-all shadow-md"
              >
                {copiedAll ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAll ? 'All Links Copied!' : 'Copy All Portal Links'}</span>
              </button>
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-wide">
              {language === 'ur' ? 'ویب سائٹ تمام پورٹلز لائیو ڈائریکٹری' : language === 'ar' ? 'دليل جميع بوابات الموقع المباشرة على النطاق' : 'All Portals Live on Domain Directory'}
            </h1>
            <p className="text-lg sm:text-2xl font-bold font-arabic text-amber-300">
              جميع البوابات تعمل بشكل كامل ومباشر عبر الرابط الرسمي للموقع
            </p>
            <p className="text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
              Every single portal on KHANA KABA & MADINAH MUNAWWARAH is active, deep-linkable, and immediately accessible via direct domain URLs. Click any portal to launch it live or copy its permanent shareable domain link.
            </p>
          </div>

          {/* Live Domain URL Box */}
          <div className="bg-slate-950/90 border border-amber-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-inner">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-700 flex items-center justify-center">
                <Globe className="w-5 h-5 text-emerald-400 animate-spin" style={{ animationDuration: '10s' }} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Domain Base</p>
                <p className="text-sm sm:text-base font-mono font-bold text-amber-300 break-all">{origin}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-xs">
              <div className="px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-800 text-emerald-300 font-medium flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>SSL Secured (HTTPS)</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-medium flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Deep-Link Hash Router Active</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto space-y-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portal name, slug, or category..."
              className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-emerald-900 rounded-2xl text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 shadow-xl"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-[10px] text-slate-400 hover:text-white bg-slate-800 px-2 py-0.5 rounded"
              >
                Clear
              </button>
            )}
          </div>

          {/* Result Count */}
          <div className="text-xs text-slate-400">
            Showing <span className="font-bold text-amber-300">{filteredPortals.length}</span> of {portals.length} Live Portals
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-extrabold'
                  : 'bg-slate-900/90 border border-emerald-900/80 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </section>

      {/* Grid of All Portals Live on Domain */}
      <section className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortals.map((portal) => {
            const portalUrl = `${origin}/#${portal.id}`;
            const isCopied = copiedId === portal.id;
            const localizedTitle = language === 'ur' ? portal.nameUr : language === 'ar' ? portal.nameAr : portal.nameEn;

            return (
              <div
                key={portal.id}
                className={`rounded-3xl border p-6 flex flex-col justify-between space-y-5 transition-all duration-300 shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 ${
                  portal.isFeatured
                    ? 'bg-gradient-to-br from-slate-900 via-emerald-950/70 to-slate-900 border-amber-500/50 ring-1 ring-amber-400/20'
                    : 'bg-slate-900/90 border-emerald-900/80 hover:border-amber-400/60'
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Top Category & Status Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
                      {portal.categoryLabel}
                    </span>

                    <div className="inline-flex items-center space-x-1.5 bg-slate-950 px-2.5 py-1 rounded-full border border-emerald-900 text-[10px] font-bold text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>LIVE</span>
                    </div>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-emerald-900/80 flex items-center justify-center shrink-0 shadow-inner">
                      {portal.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white hover:text-amber-300 transition-colors">
                        {localizedTitle}
                      </h3>
                      {language !== 'en' && (
                        <p className="text-xs text-slate-400 mt-0.5">{portal.nameEn}</p>
                      )}
                      <p className="text-[11px] font-arabic text-amber-300/90 mt-0.5">{portal.nameAr}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {portal.description}
                  </p>

                  {/* Feature Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {portal.features.map((feat, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-950 text-slate-300 px-2 py-0.5 rounded-md border border-slate-800">
                        {feat}
                      </span>
                    ))}
                  </div>

                  {/* Domain Live URL Slug */}
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-amber-300/90 flex items-center justify-between gap-2 break-all">
                    <span className="truncate">#{portal.id}</span>
                    <button
                      onClick={() => handleCopyLink(portal.id)}
                      className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors shrink-0"
                      title="Copy full domain URL"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-emerald-950 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopyLink(portal.id)}
                    className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold flex items-center space-x-1.5 transition-all"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleNavigate(portal.id)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shadow-md shadow-amber-500/20 transition-all transform hover:scale-105"
                  >
                    <span>Launch Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Summary Callout */}
      <section className="max-w-7xl mx-auto bg-slate-900/80 border border-emerald-900 rounded-3xl p-8 text-center space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          Direct Domain Deep-Linking Enabled
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          You can share any portal link directly on WhatsApp, social media, or email. The application instantly loads the requested portal with full authentic Islamic features and language preferences.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => handleNavigate('home')}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider"
          >
            Go to Home Directory
          </button>
          <button
            onClick={() => handleNavigate('intro-gate')}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs uppercase tracking-wider border border-amber-500/30"
          >
            Visit Introduction Gate
          </button>
        </div>
      </section>

    </div>
  );
};
