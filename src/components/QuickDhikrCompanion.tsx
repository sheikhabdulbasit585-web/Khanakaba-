import React, { useState } from 'react';
import { Disc, RotateCcw, Volume2, Sparkles, Check, ArrowRight } from 'lucide-react';
import { PortalId } from '../types';

interface DhikrPhrase {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  target: number;
}

const DHIKR_PHRASES: DhikrPhrase[] = [
  { id: 'subhanallah', arabic: 'سُبْحَانَ اللَّهِ', transliteration: 'SubhanAllah', translation: 'Glory be to Allah', target: 33 },
  { id: 'alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', transliteration: 'Alhamdulillah', translation: 'All praise is for Allah', target: 33 },
  { id: 'allahuakbar', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', translation: 'Allah is the Greatest', target: 34 },
  { id: 'astaghfirullah', arabic: 'أَسْتَغْفِرُ اللَّهَ', transliteration: 'Astaghfirullah', translation: 'I seek forgiveness from Allah', target: 100 },
  { id: 'lailahaillallah', arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ', transliteration: 'La ilaha illallah', translation: 'None has the right to be worshipped except Allah', target: 100 },
  { id: 'durood', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', transliteration: 'Allahumma Salli Ala Muhammad', translation: 'O Allah, send blessings upon Muhammad ﷺ', target: 100 }
];

interface QuickDhikrCompanionProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const QuickDhikrCompanion: React.FC<QuickDhikrCompanionProps> = ({ setCurrentPortal }) => {
  const [selectedPhrase, setSelectedPhrase] = useState<DhikrPhrase>(DHIKR_PHRASES[0]);
  const [count, setCount] = useState(0);
  const [totalToday, setTotalToday] = useState(0);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    setTotalToday(prev => prev + 1);
    if ('vibrate' in navigator) {
      navigator.vibrate(25);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/40 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-900/60 pb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Disc className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide">Instant Dhikr & Tasbeeh Companion</h3>
              <span className="text-xs text-emerald-400 font-arabic font-medium">ذِكْرُ اللَّهِ</span>
            </div>
            <p className="text-xs text-slate-400">Tap to count daily Azkar with haptic feedback · Total Today: {totalToday}</p>
          </div>
        </div>

        <button
          onClick={() => {
            setCurrentPortal('tasbeeh');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-amber-400 hover:text-amber-300 text-xs font-bold flex items-center space-x-1"
        >
          <span>Open Full Tasbeeh Portal</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Dhikr Selector Tabs */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {DHIKR_PHRASES.map(item => (
          <button
            key={item.id}
            onClick={() => {
              setSelectedPhrase(item);
              setCount(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedPhrase.id === item.id
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'bg-slate-950 border border-emerald-950 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            {item.transliteration}
          </button>
        ))}
      </div>

      {/* Main Interactive Tap Area */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-950/80 border border-emerald-900/60 rounded-2xl p-6 relative z-10">
        <div className="space-y-1 text-center sm:text-left">
          <p className="font-arabic text-2xl sm:text-3xl font-bold text-amber-300 leading-relaxed">
            {selectedPhrase.arabic}
          </p>
          <p className="text-sm font-semibold text-white">{selectedPhrase.transliteration}</p>
          <p className="text-xs text-slate-400">"{selectedPhrase.translation}"</p>
          <p className="text-[11px] text-emerald-400 font-medium">Target: {selectedPhrase.target} repetitions</p>
        </div>

        {/* Counter & Tap Circle */}
        <div className="flex items-center space-x-4">
          <button
            onClick={handleIncrement}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-emerald-600 via-emerald-700 to-amber-600 hover:from-emerald-500 hover:to-amber-500 active:scale-95 transition-all text-white flex flex-col items-center justify-center shadow-2xl border-4 border-slate-900 shadow-emerald-900/50 cursor-pointer group"
          >
            <span className="text-2xl sm:text-3xl font-black text-white group-hover:scale-110 transition-transform">{count}</span>
            <span className="text-[10px] text-amber-200 uppercase tracking-widest font-bold">Tap Dhikr</span>
          </button>

          <button
            onClick={handleReset}
            className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Reset Counter"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
