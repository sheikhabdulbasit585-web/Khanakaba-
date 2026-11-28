import React, { useState } from 'react';
import { PortalId, DownloadItem } from '../types';
import { DailyHadithCard } from '../components/DailyHadithCard';
import { 
  BookOpen, Sparkles, Wand2, ShieldCheck, Heart, Share2, 
  Bookmark, Check, Copy, ArrowRight, Quote, Compass, Download 
} from 'lucide-react';
import { logUserActivity } from '../utils/emailService';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';

interface DailyHadithPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const DailyHadithPortal: React.FC<DailyHadithPortalProps> = ({ setCurrentPortal }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedHadithDownload, setSelectedHadithDownload] = useState<DownloadItem | null>(null);

  const canonicalBooks = [
    { name: 'Sahih Al-Bukhari', arabic: 'صحيح البخاري', author: 'Imam Al-Bukhari', hadithCount: '7,563' },
    { name: 'Sahih Muslim', arabic: 'صحيح مسلم', author: 'Imam Muslim', hadithCount: '7,500' },
    { name: 'Jami At-Tirmidhi', arabic: 'جامع الترمذي', author: 'Imam At-Tirmidhi', hadithCount: '3,956' },
    { name: 'Sunan Abu Dawud', arabic: 'سنن أبي داود', author: 'Imam Abu Dawud', hadithCount: '5,274' },
    { name: 'Sunan An-Nasa\'i', arabic: 'سنن النسائي', author: 'Imam An-Nasa\'i', hadithCount: '5,758' },
    { name: 'Sunan Ibn Majah', arabic: 'سنن ابن ماجه', author: 'Imam Ibn Majah', hadithCount: '4,341' }
  ];

  const topics = [
    'Good Character & Akhlaq',
    'Purity of Intention & Ikhlas',
    'Patience & Sabr in Hardship',
    'Charity & Sadaqah',
    'Seeking Sacred Knowledge',
    'Remembrance of Allah & Dhikr',
    'Mercy & Compassion',
    'Kindness to Parents & Family'
  ];

  const handleGoToStudio = (hadithSummary?: string) => {
    logUserActivity('Daily Hadith Portal - Navigate to Studio', 'User opened Islamic Content Studio from Daily Hadith');
    setCurrentPortal('islamic-content-studio');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-slate-100">
      
      {/* Hero Header */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-600/20 via-amber-500/20 to-emerald-600/20 border border-amber-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-xl">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Powered by Google Gemini AI & Canonical Sunnah</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-wide">
          Daily Hadith Al-Sharif
        </h1>
        
        <p className="text-2xl sm:text-3xl font-arabic text-amber-400">
          حَدِيثٌ نَبَوِيٌّ شَرِيفٌ — نُورُ الْهِدَايَةِ وَالْحِكْمَةِ
        </p>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto font-light">
          Experience authentic prophetic wisdom daily. Generate, explore, and reflect upon verified Hadiths from <strong>Kutub al-Sittah</strong> with complete Arabic tashkeel, Urdu translation, English translation, and practical life applications.
        </p>
      </div>

      {/* Main Gemini Daily Hadith Card */}
      <section aria-label="Daily Hadith Generator">
        <DailyHadithCard 
          onUseInStudio={(hadithText) => {
            handleGoToStudio(hadithText);
          }}
        />
      </section>

      {/* Quick Action Banner: Create Islamic Post */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950/40 border border-emerald-500/40 p-8 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <Wand2 className="w-4 h-4" />
            <span>Islamic Content Studio Integration</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Turn Any Hadith into Beautiful Posters & YouTube Scripts
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Use our creative studio to design Hadith social cards, Quranic ayat posters, Jummah reminders, and educational YouTube scripts in Urdu, Arabic, and English.
          </p>
        </div>

        <button
          onClick={() => handleGoToStudio()}
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xl shadow-amber-500/20 shrink-0 transition-all cursor-pointer"
        >
          <span>Open Content Studio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Six Canonical Hadith Collections (Kutub al-Sittah) Reference Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-900/60 pb-3">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>The Six Canonical Hadith Books (الكتب الستة)</span>
            </h3>
            <p className="text-xs text-slate-400">
              Verified sources from which the Gemini AI authenticates daily Hadiths
            </p>
          </div>
          <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            100% Authentic Sunnah Collections
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {canonicalBooks.map((book, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-emerald-900/80 hover:border-amber-500/50 rounded-2xl p-6 shadow-xl space-y-3 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-amber-400 font-bold font-arabic text-lg">{book.arabic}</span>
                <span className="text-[11px] text-slate-400 font-mono">{book.hadithCount} Ahadith</span>
              </div>
              <h4 className="text-base font-bold text-white">{book.name}</h4>
              <p className="text-xs text-slate-400">Compiled by: {book.author}</p>
              <div className="pt-2 border-t border-emerald-950 flex items-center justify-between text-[11px] text-emerald-400">
                <span>Authenticity: High Sahih Grade</span>
                <span>Sunnah Reference</span>
              </div>
              <button
                onClick={() => {
                  const matched = PORTAL_DOWNLOADS_LIST.find(d => 
                    d.title.toLowerCase().includes(book.name.toLowerCase())
                  ) || PORTAL_DOWNLOADS_LIST.find(d => d.id === 'hadith_sahih_bukhari') || PORTAL_DOWNLOADS_LIST[1];
                  setSelectedHadithDownload(matched);
                }}
                className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-black text-amber-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-all border border-amber-500/20 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF Compendium</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Universal Download Modal */}
      <DownloadModal
        item={selectedHadithDownload}
        isOpen={!!selectedHadithDownload}
        onClose={() => setSelectedHadithDownload(null)}
      />

    </div>
  );
};
