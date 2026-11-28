import React, { useState } from 'react';
import { PortalId, DownloadItem } from '../types';
import { DownloadModal } from '../components/DownloadModal';
import { 
  Building2, MapPin, BookOpen, Sparkles, Download, Search, Bookmark, 
  Share2, ArrowRight, Video, Image, Calendar, Clock, ShieldCheck, Heart, Radio 
} from 'lucide-react';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { logUserActivity } from '../utils/emailService';
import { InteractiveMadinahMap } from '../components/InteractiveMadinahMap';

interface MadinahHubPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

interface MadinahSubPortal {
  id: string;
  name: string;
  urduName: string;
  category: string;
  arabicTitle: string;
  description: string;
  urduDesc: string;
  significance: string;
  facilities?: string[];
  gates?: string[];
  pdfDownloadId?: string;
}

const MADINAH_25_PORTALS: MadinahSubPortal[] = [
  {
    id: 'p1',
    name: 'Masjid Nabawi Portal',
    urduName: 'مسجد نبوی ﷺ پورٹل',
    category: 'Ziyarat & Sacred Sites',
    arabicTitle: 'المسجد النبوي الشريف',
    description: 'The Prophet’s Mosque is the second holiest site in Islam, established by Prophet Muhammad ﷺ in Madinah.',
    urduDesc: 'مسجد نبوی ﷺ اسلام کا دوسرا مقدس ترین مقام ہے جسے نبی کریم ﷺ نے ہجرت کے بعد خود تعمیر فرمایا۔ یہاں ایک نماز کا ثواب ایک ہزار نمازوں کے برابر ہے۔',
    significance: 'Spiritual heart of Madinah Munawwarah with Riyad-ul-Jannah.',
    facilities: ['Ablution Wudu areas', 'Zzamzam water stations', 'Medical clinics', 'Escalators & underground parking', 'Disabled accessibility'],
    gates: ['Bab-us-Salam (Gate No. 1)', 'Bab Jibreel (Gate No. 9)', 'Bab al-Baqi (Gate No. 5)', 'King Fahd Gate (Gate No. 17)'],
    pdfDownloadId: 'madinah_nabawi_guide'
  },
  {
    id: 'p2',
    name: 'Roza-e-Rasool ﷺ Portal',
    urduName: 'روضہ رسول ﷺ پورٹل',
    category: 'Ziyarat & Sacred Sites',
    arabicTitle: 'الروضة الشريفة ومواجهة الرسول ﷺ',
    description: 'The blessed resting place of Prophet Muhammad ﷺ, Abu Bakr (RA), and Umar (RA).',
    urduDesc: 'نبی کریم ﷺ، سیدنا ابو بکر صدیق رضی اللہ عنہ اور سیدنا عمر فاروق رضی اللہ عنہ کا مبارک روضہ۔ یہاں سلام پیش کرنا ایمان کاعظیم سرمایہ ہے۔',
    significance: 'Most revered sacred chamber in the Islamic world.',
    pdfDownloadId: 'roza_rasool_book'
  },
  {
    id: 'p3',
    name: 'Al-Rawdah Al-Sharifah Portal',
    urduName: 'روضہ جنت الحضور (الروضة الشريفة)',
    category: 'Ziyarat & Sacred Sites',
    arabicTitle: 'الروضة الشريفة من الجنة',
    description: 'The garden between the Prophet’s grave and his pulpit, described as a garden from the gardens of Paradise.',
    urduDesc: 'نبی کریم ﷺ کا ارشاد مبارک ہے کہ میرے گھر اور منبر کے درمیان کا حصہ جنت کے باغوں میں سے ایک باغ ہے۔',
    significance: 'A garden from Paradise where supplications are answered.',
    pdfDownloadId: 'rawdah_sharifah_guide'
  },
  {
    id: 'p4',
    name: 'Jannat ul Baqi Portal',
    urduName: 'جنت البقیع پورٹل',
    category: 'Ziyarat & Sacred Sites',
    arabicTitle: 'مقبرة البقيع الطاهرة',
    description: 'The historic cemetery of Madinah where thousands of Sahabah, Ahlul-Bayt, and family of the Prophet ﷺ are buried.',
    urduDesc: 'مدینۃ المنورہ کا تاریخی قبرستان جہاں ہزاروں صحابہ کرام، ازواج مطہرات اور اہل بیت عظام مدفون ہیں۔',
    significance: 'Final resting place of the noble companions and family of the Prophet ﷺ.'
  },
  {
    id: 'p5',
    name: 'Masjid Quba Portal',
    urduName: 'مسجد قباء پورٹل',
    category: 'Historical Mosques',
    arabicTitle: 'مسجد قباء أول مسجد بني في الإسلام',
    description: 'The first mosque built in Islamic history by Prophet Muhammad ﷺ upon his arrival in Madinah.',
    urduDesc: 'اسلام کی پہلی مسجد جس کی بنیاد نبی کریم ﷺ نے ہجرت مدینہ کے دوران رکھی۔ اس میں نوافل ادا کرنے کا ثواب عمرے کے برابر ہے۔',
    significance: 'First mosque in Islam with immense spiritual reward.'
  },
  {
    id: 'p6',
    name: 'Masjid Qiblatain Portal',
    urduName: 'مسجد قبلتین پورٹل',
    category: 'Historical Mosques',
    arabicTitle: 'مسجد القبلتين تاريخ تحويل القبلة',
    description: 'The historic mosque where the Qiblah was commanded to change from Jerusalem to the Holy Kaaba in Makkah.',
    urduDesc: 'وہ تاریخی مسجد جہاں نماز کے دوران قبلہ بیت المقدس سے کعبہ مشرفہ کی طرف تبدیل کرنے کا حکم نازل ہوا۔',
    significance: 'Site where the direction of prayer was shifted towards Makkah.'
  },
  {
    id: 'p7',
    name: 'Mount Uhud Portal',
    urduName: 'کوہِ احد پورٹل',
    category: 'Historical Sites',
    arabicTitle: 'جبل أحد الذي يحبنا ونحبه',
    description: 'The majestic mountain of Uhud regarding which the Prophet ﷺ said: "Uhud is a mountain that loves us and we love it."',
    urduDesc: 'احد پہاڑ کے بارے میں نبی کریم ﷺ نے فرمایا: "احد وہ پہاڑ ہے جو ہم سے محبت کرتا ہے اور ہم اس سے محبت کرتے ہیں۔"',
    significance: 'Sacred landmark of the Battle of Uhud.'
  },
  {
    id: 'p8',
    name: 'Uhud Martyrs Portal',
    urduName: 'شہداءِ احد پورٹل',
    category: 'Historical Sites',
    arabicTitle: 'شهداء غزوة أحد الأبرار',
    description: 'The resting place of 70 Sahabah who attained martyrdom in the Battle of Uhud, including Hamza ibn Abdul-Muttalib (RA).',
    urduDesc: 'غزوہ احد کے 70 شہداء کرام کا مدفن، جن میں سید الشہداء حضرت حمزہ بن عبد المطلب رضی اللہ عنہ بھی شامل ہیں۔',
    significance: 'Honoring the supreme sacrifice of the early Muslim martyrs.'
  },
  {
    id: 'p9',
    name: 'Islamic History Portal',
    urduName: 'تاریخِ اسلام پورٹل',
    category: 'Knowledge & History',
    arabicTitle: 'التاريخ الإسلامي وعصر النبوة',
    description: 'Comprehensive historical accounts of the Madinan period, the Charter of Madinah, and early Islamic civilization.',
    urduDesc: 'مدنی دور کی تاریخی روایات، میثاقِ مدینہ اور اسلامی معاشرے کے قیام کی مفصل داستان۔',
    significance: 'Preserving the heritage of the prophetic era.'
  },
  {
    id: 'p10',
    name: 'Seerah-un-Nabi ﷺ Portal',
    urduName: 'سیرت النبی ﷺ پورٹل',
    category: 'Knowledge & History',
    arabicTitle: 'السيرة النبوية الشريفة',
    description: 'The noble biography and character of Prophet Muhammad ﷺ in Madinah Munawwarah.',
    urduDesc: 'نبی کریم ﷺ کی مدنی زندگی، اخلاق حسنہ اور دعوتِ دین کے اسوہ حسنہ کا تذکرہ۔',
    significance: 'The perfect blueprint for human character.'
  },
  {
    id: 'p11',
    name: 'Quran Majeed Portal',
    urduName: 'قرآن مجید پورٹل',
    category: 'Quran & Hadith',
    arabicTitle: 'القرآن الكريم تلاوة وتفسيراً',
    description: 'Complete Madani Surahs with Uthmani script, translation, and recitation.',
    urduDesc: 'مدنی سورتیں، ترجمہ، تفسیر اور قاری حضرات کی آواز میں تلاوت۔',
    significance: 'Divine guidance revealed to mankind.'
  },
  {
    id: 'p12',
    name: 'Hadith Portal',
    urduName: 'مجموعہ احادیث پورٹل',
    category: 'Quran & Hadith',
    arabicTitle: 'الكتب الستة والأحاديث النبوية',
    description: 'Verified Hadiths compiled from Sahih Al-Bukhari, Sahih Muslim, and other canonical books.',
    urduDesc: 'صحیح بخاری، صحیح مسلم اور دیگر کتبِ حدیث سے مستند احادیث کا ذخیرہ۔',
    significance: 'Prophetic tradition and Sunnah.'
  },
  {
    id: 'p13',
    name: 'Islamic Books Library',
    urduName: 'اسلامی کتب لائبریری',
    category: 'Library & Downloads',
    arabicTitle: 'المكتبة الإسلامية الرقمية',
    description: 'Digital library containing verified Islamic books, Ziyarat guides, and academic notes in PDF.',
    urduDesc: 'مستند اسلامی کتابیں، زیارات گائیڈز اور پی ڈی ایف مطالعہ کا مواد۔',
    significance: 'Accessible digital Islamic literature.'
  },
  {
    id: 'p14',
    name: 'Durood & Salam Portal',
    urduName: 'درود و سلام پورٹل',
    category: 'Duas & Azkar',
    arabicTitle: 'الصلاة والسلام على النبي ﷺ',
    description: 'Authentic invocations of Durood and Salam upon Prophet Muhammad ﷺ.',
    urduDesc: 'نبی کریم ﷺ پر کثرت سے درود و سلام بھیجنے کے مسنون کلمات اور ان کی برکات۔',
    significance: 'Spiritual closeness to the Prophet ﷺ.'
  },
  {
    id: 'p15',
    name: 'Daily Duas Portal',
    urduName: 'روزمرہ دعائیں پورٹل',
    category: 'Duas & Azkar',
    arabicTitle: 'الأدعية اليومية والأذكار المباركة',
    description: 'Essential daily supplications for protection, gratitude, and ease.',
    urduDesc: 'حفاظت، شکرگزاری اور آسانی کے لیے روزمرہ کی مسنون دعائیں۔',
    significance: 'Daily spiritual fortification.'
  },
  {
    id: 'p16',
    name: '99 Names of Allah Portal',
    urduName: 'اسماء الحسنیٰ پورٹل',
    category: 'Duas & Azkar',
    arabicTitle: 'أسماء الله الحسنى ومعانيها',
    description: 'The 99 beautiful names of Allah with their deep meanings and virtues.',
    urduDesc: 'اللہ تعالیٰ کے 99 مبارک نام، ان کے معنی اور روحانی فضائل۔',
    significance: 'Knowing the Creator through His divine attributes.'
  },
  {
    id: 'p17',
    name: 'Islamic Audio Portal',
    urduName: 'اسلامی آڈیو پورٹل',
    category: 'Audio & Video',
    arabicTitle: 'التلاوات الصوتية والدروس الدينية',
    description: 'Authorized Quranic audio recitations and Madinah lectures.',
    urduDesc: 'قرآنی تلاوتیں، نعتیں اور مدینہ منورہ کے اسباق پر مشتمل آڈیو کلپس۔',
    significance: 'Melodious audio recitations.'
  },
  {
    id: 'p18',
    name: 'Islamic Video Portal',
    urduName: 'اسلامی ویڈیو پورٹل',
    category: 'Audio & Video',
    arabicTitle: 'الفيديوهات الوثائقية والمرئيات الإسلامية',
    description: 'Documentaries on Masjid Nabawi, Madinah Ziyarat, and historical lectures.',
    urduDesc: 'مسجد نبوی، زیاراتِ مدینہ اور تاریخی مقامات پر دستاویزی ویڈیوز۔',
    significance: 'Visual tours of sacred Madinah landmarks.'
  },
  {
    id: 'p19',
    name: 'Madinah Photo Gallery',
    urduName: 'مدینہ فوٹو گیلری',
    category: 'Gallery & Wallpapers',
    arabicTitle: 'معرض صور المدينة المنورة عالية الدقة',
    description: 'High-definition 4K wallpapers and photographs of Masjid Nabawi and Madinah.',
    urduDesc: 'مسجد نبوی اور مدینہ منورو کی خوبصورت ایچ ڈی اور فور کے تصاویر اور وال پیپرز۔',
    significance: 'Visual beauty of the illuminated city.'
  },
  {
    id: 'p20',
    name: 'Madinah Ziyarat Guide',
    urduName: 'زیاراتِ مدینہ گائیڈ',
    category: 'Ziyarat & Guides',
    arabicTitle: 'دليل زيارة المعالم التاريخية في المدينة',
    description: 'Step-by-step guidebook for visiting all historical Ziyarat locations in Madinah.',
    urduDesc: 'مدینہ منورہ کے تمام تاریخی مقامات اور زیارات کی ادائیگی کا جامع طریقہ۔',
    significance: 'Complete traveler and pilgrim handbook.'
  },
  {
    id: 'p21',
    name: 'Islamic Calendar',
    urduName: 'اسلامی ہجری کیلنڈر',
    category: 'Utilities & Prayer',
    arabicTitle: 'التقويم الهجري والمناسبات الإسلامية',
    description: 'Accurate Hijri calendar tracking sacred months, events, and Islamic milestones.',
    urduDesc: 'قمری ہجری کیلنڈر اور اہم اسلامی تہواروں کی تاریخیں۔',
    significance: 'Accurate Islamic chronology.'
  },
  {
    id: 'p22',
    name: 'Prayer Times',
    urduName: 'اوقاتِ نماز مدینہ',
    category: 'Utilities & Prayer',
    arabicTitle: 'مواقيت الصلاة في المدينة المنورة',
    description: 'Precise prayer schedules for Madinah Munawwarah with alarm notifications.',
    urduDesc: 'مدینہ منورہ کے لیے نماز کے درست اوقات اور اذان کے نوٹیفیکیشنز۔',
    significance: 'Timely congregational prayers.'
  },
  {
    id: 'p23',
    name: 'Hajj & Umrah Guide',
    urduName: 'حج و عمرہ گائیڈ',
    category: 'Ziyarat & Guides',
    arabicTitle: 'دليل مناسك الحج والعمرة والزيارة',
    description: 'Comprehensive step-by-step instructions for performing Umrah and visiting Madinah.',
    urduDesc: 'عمرہ کی ادائیگی اور مدینہ منورہ حاضری کے آداب پر مشتمل مکمل گائیڈ۔',
    significance: 'Essential pilgrim manual.'
  },
  {
    id: 'p24',
    name: 'Islamic Articles Portal',
    urduName: 'اسلامی مضامین پورٹل',
    category: 'Articles & News',
    arabicTitle: 'المقالات الدينية والبحوث الفكرية',
    description: 'Thought-provoking scholarly articles on Islamic spirituality, ethics, and contemporary topics.',
    urduDesc: 'اسلامی روحانیت، اخلاقیات اور فکری موضوعات پر علمی مضامین۔',
    significance: 'Intellectual enrichment.'
  },
  {
    id: 'p25',
    name: 'Islamic News Portal',
    urduName: 'اسلامی خبریں پورٹل',
    category: 'Articles & News',
    arabicTitle: 'أخبار الحرمين الشريفين والعالم الإسلامي',
    description: 'Latest official announcements regarding Haramain Sharifain, Hajj, Umrah, and global Islamic updates.',
    urduDesc: 'حرمین شریفین، حج و عمرہ اور عالمِ اسلام کی تازہ ترین خبریں اور اعلانات۔',
    significance: 'Global Islamic community updates.'
  }
];

export const MadinahMunawwarahHubPortal: React.FC<MadinahHubPortalProps> = ({ setCurrentPortal }) => {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSubPortal, setActiveSubPortal] = useState<MadinahSubPortal>(MADINAH_25_PORTALS[0]);
  const [downloadModalItem, setDownloadModalItem] = useState<DownloadItem | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const categories = ['All', 'Ziyarat & Sacred Sites', 'Historical Mosques', 'Historical Sites', 'Knowledge & History', 'Quran & Hadith', 'Library & Downloads', 'Duas & Azkar', 'Audio & Video', 'Gallery & Wallpapers', 'Ziyarat & Guides', 'Utilities & Prayer', 'Articles & News'];

  const filteredPortals = MADINAH_25_PORTALS.filter(p => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.urduName.includes(q) || p.description.toLowerCase().includes(q);
    const matchesCat = selectedCat === 'All' || p.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const handleDownloadPortalPdf = (sub: MadinahSubPortal) => {
    const dl = PORTAL_DOWNLOADS_LIST.find(d => d.category === 'Makkah & Madinah') || PORTAL_DOWNLOADS_LIST[0];
    setDownloadModalItem({
      ...dl,
      title: sub.name,
      urduTitle: sub.urduName,
      description: `${sub.urduDesc}\n\nSignificance: ${sub.significance}`
    });
    logUserActivity('Madinah Portal PDF Download', `User requested download for ${sub.name}`);
  };

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter(i => i !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-32 animate-fadeIn">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 border-b border-emerald-900/80 py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2.5 bg-slate-900/90 border border-amber-500/50 px-6 py-2 rounded-full text-amber-300 text-xs sm:text-sm font-bold shadow-2xl backdrop-blur-md">
            <Building2 className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Madinah Munawwarah Portal (المدينة المنورة) — 25 Ziyarat & Historical Portals</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black text-white tracking-wide font-sans">
            المدينة المنورة — مدينة الرسول ﷺ
          </h1>

          <p className="text-2xl sm:text-4xl font-arabic text-amber-400 font-bold">
            مسجد نبوی، روضہ رسول اور تمام تاریخی زیارات کا جامع پورٹل
          </p>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Explore the illuminated city of Madinah Munawwarah across 25 specialized sub-portals covering Masjid Nabawi facilities, Roza-e-Rasool ﷺ, Al-Rawdah Al-Sharifah, Jannat ul Baqi, Masjid Quba, Mount Uhud, and verified Islamic history.
          </p>
        </div>
      </section>

      {/* Main Content View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Interactive Madinah Map Component */}
        <InteractiveMadinahMap />

        {/* Search & Categories */}
        <div className="space-y-6">
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across 25 Madinah Ziyarat portals, mosques, history..."
              className="w-full pl-12 pr-4 py-4 bg-slate-900 border-2 border-amber-500/50 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400 shadow-2xl backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-4 text-xs text-slate-400 hover:text-white bg-slate-800 px-2 py-1 rounded-lg"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCat === cat
                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 25 Portals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortals.map((sub, index) => {
            const isBookmarked = bookmarkedIds.includes(sub.id);
            return (
              <div
                key={sub.id}
                onClick={() => setActiveSubPortal(sub)}
                className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-6 shadow-2xl hover:border-amber-500/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between space-y-4 hover:-translate-y-1 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-950 text-amber-400 border border-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                    Portal #{index + 1} • {sub.category}
                  </span>

                  <button
                    onClick={(e) => toggleBookmark(sub.id, e)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isBookmarked ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-950 text-slate-400 hover:text-amber-400 border border-emerald-900'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {sub.name}
                  </h3>
                  <p className="text-sm font-arabic font-bold text-amber-400">
                    {sub.urduName}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {sub.urduDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-950 flex items-center justify-between text-xs">
                  <span className="text-emerald-400 font-semibold">{sub.arabicTitle}</span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadPortalPdf(sub);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/40 flex items-center space-x-1 transition-all"
                      title="Download PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold">PDF</span>
                    </button>

                    <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Portal Detailed Showcase */}
        {activeSubPortal && (
          <div className="bg-gradient-to-br from-slate-900 via-emerald-950/80 to-slate-900 border-2 border-amber-500/60 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-emerald-800/80 pb-6 relative z-10">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{activeSubPortal.category}</span>
                <h2 className="text-3xl sm:text-4xl font-black text-white">{activeSubPortal.name}</h2>
                <p className="text-2xl font-arabic font-bold text-amber-300">{activeSubPortal.urduName}</p>
                <p className="text-lg font-arabic text-emerald-300">{activeSubPortal.arabicTitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleDownloadPortalPdf(activeSubPortal)}
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Ziyarat Guide PDF</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-950/90 border border-emerald-900 space-y-2">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Urdu Detail (تفصیلی جائزہ)</h4>
                  <p className="text-sm text-slate-200 leading-relaxed font-light">{activeSubPortal.urduDesc}</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950/90 border border-emerald-900 space-y-2">
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">English Overview</h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">{activeSubPortal.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-950/90 border border-emerald-900 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Significance & Sacred Virtue</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{activeSubPortal.significance}</p>
                </div>

                {activeSubPortal.facilities && (
                  <div className="p-5 rounded-2xl bg-slate-950/90 border border-emerald-900 space-y-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Masjid Nabawi Facilities</h4>
                    <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                      {activeSubPortal.facilities.map((fac, idx) => (
                        <li key={idx}>{fac}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeSubPortal.gates && (
                  <div className="p-5 rounded-2xl bg-slate-950/90 border border-emerald-900 space-y-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Famous Gates</h4>
                    <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                      {activeSubPortal.gates.map((g, idx) => (
                        <li key={idx}>{g}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Download Modal */}
      {downloadModalItem && (
        <DownloadModal
          item={downloadModalItem}
          isOpen={!!downloadModalItem}
          onClose={() => setDownloadModalItem(null)}
        />
      )}

    </div>
  );
};
