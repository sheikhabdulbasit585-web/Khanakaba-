import React, { useState } from 'react';
import { PortalId, DownloadItem } from '../types';
import { DownloadModal } from '../components/DownloadModal';
import { 
  Building2, MapPin, BookOpen, Sparkles, Download, Search, Bookmark, 
  Share2, ArrowRight, Radio, Video, Image, Calendar, Clock, ShieldCheck, Heart 
} from 'lucide-react';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { logUserActivity } from '../utils/emailService';

interface SanctuaryItem {
  id: string;
  city: 'Makkah' | 'Madinah';
  title: string;
  urduTitle: string;
  arabicTitle: string;
  description: string;
  urduDesc: string;
  significance: string;
  liveStreamId?: string;
  pdfDownloadId?: string;
}

const SANCTUARIES_DATA: SanctuaryItem[] = [
  // Makkah Mukarramah
  {
    id: 'm1',
    city: 'Makkah',
    title: 'Masjid al-Haram & The Holy Kaaba',
    urduTitle: 'مسجد الحرام اور خانہ کعبہ المشرفة',
    arabicTitle: 'المسجد الحرام والكعبة المشرفة',
    description: 'The holiest site in Islam, housing the sacred Kaaba, Zamzam well, and Safa & Marwa.',
    urduDesc: 'اسلام کا مقدس ترین مقام جہاں کعبۃ اللہ، چشمہ زمزم اور صفا و مروہ واقع ہیں۔ یہاں ایک نماز کا ثواب ایک لاکھ نمازوں کے برابر ہے۔',
    significance: 'Qibla of the global Muslim Ummah and center of Hajj & Umrah.',
    liveStreamId: 'live-kaaba',
    pdfDownloadId: 'makkah_haram_guide'
  },
  {
    id: 'm2',
    city: 'Makkah',
    title: 'Jabal al-Nur & Cave of Hira',
    urduTitle: 'جبل النور اور غارِ حرا',
    arabicTitle: 'جبل النور وغار حراء',
    description: 'The historic mountain where the first revelation of the Holy Quran was bestowed upon Prophet Muhammad ﷺ.',
    urduDesc: 'وہ تاریخی پہاڑ جہاں غارِ حرا میں نبی کریم ﷺ پر پہلی وحی (سورۃ العلق) نازل ہوئی۔',
    significance: 'Birthplace of Quranic revelation and Islamic enlightenment.'
  },
  {
    id: 'm3',
    city: 'Makkah',
    title: 'Plains of Arafat & Muzdalifah',
    urduTitle: 'میدانِ عرفات اور مزدلفہ',
    arabicTitle: 'جبل الرحمة ومشعر عرفات',
    description: 'The sacred plains where pilgrims gather on the 9th of Dhu al-Hijjah during Hajj.',
    urduDesc: 'حج کا سب سے اہم رکن جہاں نویں ذوالحجہ کو لاکھوں حجاج کرام وقوفِ عرفات کرتے ہیں۔',
    significance: 'Pinnacle of the Hajj pilgrimage where supplications are accepted.'
  },
  {
    id: 'm4',
    city: 'Makkah',
    title: 'Valley of Mina & Jamarat',
    urduTitle: 'وادیِ منیٰ اور جمرات',
    arabicTitle: 'منطقة منى ورمي الجمرات',
    description: 'The tent city of Mina where pilgrims stay during the days of Tashreeq.',
    urduDesc: 'حجاج کرام کا قیام گاہ اور شیطان کو کنکریاں مارنے (رَمي الجمار) کا تاریخی مقام۔',
    significance: 'Key ritual site during the annual Hajj pilgrimage.'
  },

  // Madinah Munawwarah
  {
    id: 'md1',
    city: 'Madinah',
    title: 'Masjid Nabawi & Roza-e-Rasool ﷺ',
    urduTitle: 'مسجد نبوی ﷺ اور روضہ رسول ﷺ',
    arabicTitle: 'المسجد النبوي والروضة الشريفة',
    description: 'The Prophet’s Mosque, Al-Rawdah Al-Sharifah, and the blessed resting place of Prophet Muhammad ﷺ.',
    urduDesc: 'نبی کریم ﷺ کی مسجد، روضہ مبارک اور ریاض الجنہ جو جنت کے باغوں میں سے ایک باغ ہے۔',
    significance: 'Spiritual heart of Madinah Munawwarah.',
    liveStreamId: 'live-madinah',
    pdfDownloadId: 'madinah_nabawi_guide'
  },
  {
    id: 'md2',
    city: 'Madinah',
    title: 'Jannat ul Baqi Cemetery',
    urduTitle: 'جنت البقیع تاریخی قبرستان',
    arabicTitle: 'مقبرة البقيع الطاهرة',
    description: 'The historic cemetery where thousands of Sahabah and Ahlul-Bayt are buried.',
    urduDesc: 'مدینہ منورہ کا تاریخی قبرستان جہاں ہزاروں صحابہ کرام اور اہل بیت مدفون ہیں۔',
    significance: 'Final resting place of the noble companions.'
  },
  {
    id: 'md3',
    city: 'Madinah',
    title: 'Masjid Quba – First Mosque',
    urduTitle: 'مسجد قباء – اسلام کی پہلی مسجد',
    arabicTitle: 'مسجد قباء أول مسجد في الإسلام',
    description: 'The first mosque built in Islamic history by Prophet Muhammad ﷺ.',
    urduDesc: 'اسلام کی پہلی مسجد جس کی بنیاد نبی کریم ﷺ نے ہجرت کے وقت رکھی۔',
    significance: 'Immense reward of prayer equivalent to an Umrah.'
  },
  {
    id: 'md4',
    city: 'Madinah',
    title: 'Mount Uhud & Martyrs',
    urduTitle: 'کوہِ احد اور شہداءِ احد',
    arabicTitle: 'جبل أحد وشهداء غزوة أحد',
    description: 'Sacred battlefield of Uhud and resting place of 70 martyrs including Hamza (RA).',
    urduDesc: 'غزوہ احد کا مقدس میدان اور شہداء احد کا مدفن، جن میں حضرت حمزہ رضی اللہ عنہ شامل ہیں۔',
    significance: 'Sacred landmark loved by the Prophet ﷺ.'
  }
];

interface MakkahMadinahSanctuariesPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const MakkahMadinahSanctuariesPortal: React.FC<MakkahMadinahSanctuariesPortalProps> = ({ setCurrentPortal }) => {
  const [selectedCity, setSelectedCity] = useState<'All' | 'Makkah' | 'Madinah'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadModalItem, setDownloadModalItem] = useState<DownloadItem | null>(null);

  const filteredItems = SANCTUARIES_DATA.filter(item => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || item.title.toLowerCase().includes(q) || item.urduTitle.includes(q) || item.description.toLowerCase().includes(q);
    const matchesCity = selectedCity === 'All' || item.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  const handleDownloadPdf = (item: SanctuaryItem) => {
    const dl = PORTAL_DOWNLOADS_LIST.find(d => d.category === 'Makkah & Madinah') || PORTAL_DOWNLOADS_LIST[0];
    setDownloadModalItem({
      ...dl,
      title: item.title,
      urduTitle: item.urduTitle,
      description: `${item.urduDesc}\n\nSignificance: ${item.significance}`
    });
    logUserActivity('Sanctuaries PDF Download', `Requested download for ${item.title}`);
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
            <span>Makkah Mukarramah & Madinah Munawwarah Dual-Sanctuary Portal</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black text-white tracking-wide font-sans">
            مكة المكرمة والمدينة المنورة — الحرمين الشريفين
          </h1>

          <p className="text-2xl sm:text-4xl font-arabic text-amber-400 font-bold">
            حرمین شریفین کے مقدس مقامات، زیارات اور تاریخی ورثے کا جامع پورٹل
          </p>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Explore both sacred sanctuaries in one unified portal, featuring live 24/7 streams, Ziyarat guides, historical landmarks, and verified PDF downloads.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setSelectedCity('All')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all ${
                selectedCity === 'All' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-900 text-slate-300 border border-emerald-900'
              }`}
            >
              All Sanctuaries
            </button>
            <button
              onClick={() => setSelectedCity('Makkah')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all ${
                selectedCity === 'Makkah' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-900 text-slate-300 border border-emerald-900'
              }`}
            >
              Makkah Mukarramah (مكة المكرمة)
            </button>
            <button
              onClick={() => setSelectedCity('Madinah')}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all ${
                selectedCity === 'Madinah' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-900 text-slate-300 border border-emerald-900'
              }`}
            >
              Madinah Munawwarah (المدينة المنورة)
            </button>
          </div>
        </div>
      </section>

      {/* Main Content View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Search */}
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-4 w-5 h-5 text-amber-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Makkah and Madinah sanctuaries, Kaaba, Masjid Nabawi..."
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-8 shadow-2xl hover:border-amber-500/60 transition-all duration-300 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                    item.city === 'Makkah' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>
                    {item.city} Sanctuary
                  </span>
                  <span className="text-xs font-arabic font-bold text-amber-400">{item.arabicTitle}</span>
                </div>

                <h3 className="text-2xl font-black text-white">{item.title}</h3>
                <p className="text-lg font-arabic font-bold text-amber-300">{item.urduTitle}</p>
                <p className="text-xs text-slate-300 leading-relaxed font-light">{item.urduDesc}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-950 space-y-1 text-xs">
                <span className="text-amber-400 font-bold uppercase text-[10px] block">Spiritual Significance:</span>
                <p className="text-slate-300">{item.significance}</p>
              </div>

              <div className="pt-4 border-t border-emerald-950 flex items-center justify-between text-xs">
                {item.liveStreamId ? (
                  <button
                    onClick={() => { setCurrentPortal(item.liveStreamId as PortalId); window.scrollTo(0, 0); }}
                    className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center space-x-2 shadow-lg"
                  >
                    <Radio className="w-4 h-4 animate-pulse" />
                    <span>Watch Live 24/7</span>
                  </button>
                ) : (
                  <span className="text-slate-400 font-medium">Historical Ziyarat Site</span>
                )}

                <button
                  onClick={() => handleDownloadPdf(item)}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center space-x-2 shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Guide PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>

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
