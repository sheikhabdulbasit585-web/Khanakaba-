import React, { useState } from 'react';
import { SURAHS_LIST, RECITERS } from '../data/mockData';
import { Surah, Reciter } from '../types';
import { Play, Pause, Search, Sparkles, Volume2, Shield, Download, Check } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

interface QuranTilawatPortalProps {
  onPlayAudio: (surah: Surah, reciter: Reciter) => void;
}

export const QuranTilawatPortal: React.FC<QuranTilawatPortalProps> = ({ onPlayAudio }) => {
  const [selectedReciter, setSelectedReciter] = useState<Reciter>(RECITERS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [playingSurahNumber, setPlayingSurahNumber] = useState<number | null>(null);
  const [downloadedSurahs, setDownloadedSurahs] = useState<number[]>([]);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const filteredSurahs = SURAHS_LIST.filter(surah =>
    surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.englishNameTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.number.toString().includes(searchQuery)
  );

  const handlePlay = (surah: Surah) => {
    setPlayingSurahNumber(surah.number);
    onPlayAudio(surah, selectedReciter);
  };

  const handleDownload = (surah: Surah) => {
    if (!downloadedSurahs.includes(surah.number)) {
      setDownloadedSurahs(prev => [...prev, surah.number]);
    }
    
    // Simulate offline MP3 download dispatch
    const audioUrl = `https://server11.mp3quran.net/sds/${String(surah.number).padStart(3, '0')}.mp3`;
    const a = document.createElement('a');
    a.href = audioUrl;
    a.download = `Surah_${surah.englishName}_${selectedReciter.name}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    sendEmailNotification({
      subject: 'Surah Audio Downloaded for Offline Listening',
      message: `User downloaded Surah ${surah.number} (${surah.englishName}) recited by ${selectedReciter.name} for offline listening.`
    });

    setDownloadToast(`Successfully downloaded Surah ${surah.englishName} (${selectedReciter.name}) for offline listening!`);
    setTimeout(() => setDownloadToast(null), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative">
      
      {/* Toast */}
      {downloadToast && (
        <div className="fixed bottom-8 right-8 z-50 bg-slate-900 border border-amber-500 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-bold animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{downloadToast}</span>
        </div>
      )}
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-950/80 border border-amber-800/80 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Imam Haram Audio Tilawat & Offline Downloads</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Quran Tilawat by Imams of Haram</h1>
        <p className="text-sm text-slate-300">
          Listen online or download your favorite Surah recitations by the honorable Imams of Masjid al-Haram for offline listening.
        </p>
      </div>

      {/* Reciter Selector Bar (Imam Haram Focus) */}
      <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
          <Shield className="w-4 h-4" />
          <span>Select Imam of Haram / Reciter</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {RECITERS.map((reciter) => (
            <button
              key={reciter.id}
              onClick={() => setSelectedReciter(reciter)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedReciter.id === reciter.id
                  ? 'bg-emerald-900/85 border-amber-500 text-white shadow-xl shadow-emerald-950'
                  : 'bg-slate-950 border-emerald-950 text-slate-300 hover:bg-slate-900'
              }`}
            >
              <p className="text-xs font-extrabold text-white">{reciter.name}</p>
              <p className="text-[10px] text-amber-400 font-arabic mt-1">{reciter.arabicName}</p>
              <p className="text-[9px] text-slate-400 mt-1 line-clamp-1">{reciter.title}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Surah by name or number..."
            className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-emerald-900/80 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
          />
        </div>
        <div className="text-xs text-slate-400 font-medium bg-slate-900 px-4 py-2.5 rounded-xl border border-emerald-900/60">
          Selected Reciter: <span className="text-amber-400 font-bold">{selectedReciter.name}</span>
        </div>
      </div>

      {/* Surahs Tilawat List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSurahs.map((surah) => {
          const isDownloaded = downloadedSurahs.includes(surah.number);
          return (
            <div
              key={surah.number}
              className="bg-slate-900 border border-emerald-950 hover:border-emerald-700 p-5 rounded-2xl shadow-xl flex items-center justify-between group transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-800/60 flex items-center justify-center text-amber-400 font-bold text-sm">
                  {surah.number}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                    {surah.englishName}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {surah.englishNameTranslation} • {surah.numberOfAyahs} Ayahs
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleDownload(surah)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    isDownloaded 
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-700' 
                      : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-amber-300'
                  }`}
                  title={isDownloaded ? 'Downloaded for offline listening' : 'Download MP3 for offline listening'}
                >
                  {isDownloaded ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => handlePlay(surah)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg ${
                    playingSurahNumber === surah.number
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-amber-500/30'
                      : 'bg-emerald-700 hover:bg-emerald-600 text-white shadow-emerald-700/30'
                  }`}
                  title="Play Tilawat"
                >
                  {playingSurahNumber === surah.number ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
