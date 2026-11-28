import React, { useState } from 'react';
import { Sparkles, Search, BookOpen, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SURAHS_LIST } from '../data/mockData';
import { Surah } from '../types';

interface SmartQuranSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSurah: (surah: Surah) => void;
}

interface ThematicMatch {
  topic: string;
  surahNumber: number;
  surahName: string;
  arabic: string;
  translation: string;
  reference: string;
}

const THEMATIC_QURAN_DATABASE: ThematicMatch[] = [
  {
    topic: 'Patience (Sabr)',
    surahNumber: 2,
    surahName: 'Surah Al-Baqarah',
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translation: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
    reference: 'Surah Al-Baqarah (2:153)'
  },
  {
    topic: 'Mercy (Rahmah)',
    surahNumber: 7,
    surahName: 'Surah Al-A\'raf',
    arabic: 'وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ',
    translation: 'And My mercy encompasses all things.',
    reference: 'Surah Al-A\'raf (7:156)'
  },
  {
    topic: 'Trust in Allah (Tawakkul)',
    surahNumber: 65,
    surahName: 'Surah At-Talaq',
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    translation: 'And whoever relies upon Allah - then He is sufficient for him.',
    reference: 'Surah At-Talaq (65:3)'
  },
  {
    topic: 'Forgiveness (Maghfirah)',
    surahNumber: 3,
    surahName: 'Surah Ali \'Imran',
    arabic: 'وَسَارِعُوا إِلَى مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ',
    translation: 'And hasten to forgiveness from your Lord and a garden as wide as the heavens and earth.',
    reference: 'Surah Ali \'Imran (3:133)'
  },
  {
    topic: 'Gratitude (Shukr)',
    surahNumber: 14,
    surahName: 'Surah Ibrahim',
    arabic: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    translation: 'If you are grateful, I will surely increase you [in favor].',
    reference: 'Surah Ibrahim (14:7)'
  },
  {
    topic: 'Knowledge (Ilm)',
    surahNumber: 20,
    surahName: 'Surah Taha',
    arabic: 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
    translation: 'And say, "My Lord, increase me in knowledge."',
    reference: 'Surah Taha (20:114)'
  },
  {
    topic: 'Hardship & Ease',
    surahNumber: 94,
    surahName: 'Surah Ash-Sharh',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: 'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.',
    reference: 'Surah Ash-Sharh (94:5-6)'
  },
  {
    topic: 'Remembrance of Allah (Dhikr)',
    surahNumber: 13,
    surahName: 'Surah Ar-Ra\'d',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translation: 'Unquestionably, by the remembrance of Allah hearts are assured.',
    reference: 'Surah Ar-Ra\'d (13:28)'
  }
];

export const SmartQuranSearchModal: React.FC<SmartQuranSearchModalProps> = ({ isOpen, onClose, onSelectSurah }) => {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredMatches = THEMATIC_QURAN_DATABASE.filter(item => {
    const q = query.toLowerCase().trim();
    const matchesQuery = !q ||
      item.topic.toLowerCase().includes(q) ||
      item.translation.toLowerCase().includes(q) ||
      item.surahName.toLowerCase().includes(q) ||
      item.arabic.includes(q);

    const matchesTopic = !selectedTopic || item.topic === selectedTopic;
    return matchesQuery && matchesTopic;
  });

  const handleJump = (surahNum: number) => {
    const found = SURAHS_LIST.find(s => s.number === surahNum);
    if (found) {
      onSelectSurah(found);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-emerald-900 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
              <Sparkles className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Smart Quran Semantic & Thematic Search</h2>
              <p className="text-xs text-slate-400">AI-driven indexing across themes, keywords, and Quranic concepts</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-950 text-slate-400 hover:text-white flex items-center justify-center border border-emerald-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-4 w-5 h-5 text-amber-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keywords e.g. patience, mercy, forgiveness, trust..."
            className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-emerald-500/50 rounded-2xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 shadow-xl"
          />
        </div>

        {/* Popular Thematic Pills */}
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Popular Thematic Topics</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTopic(null)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedTopic === null ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-900'
              }`}
            >
              All Topics
            </button>
            {THEMATIC_QURAN_DATABASE.map(t => (
              <button
                key={t.topic}
                onClick={() => setSelectedTopic(t.topic)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedTopic === t.topic ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-900'
                }`}
              >
                {t.topic}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
          {filteredMatches.map((match, idx) => (
            <div
              key={idx}
              onClick={() => handleJump(match.surahNumber)}
              className="bg-slate-950 border border-emerald-900/80 hover:border-amber-500/60 p-5 rounded-2xl cursor-pointer transition-all space-y-3 group shadow-xl"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-950 text-amber-300 font-bold border border-emerald-800">
                  {match.topic}
                </span>
                <span className="text-slate-400 font-semibold">{match.reference}</span>
              </div>

              <p className="text-xl font-arabic font-bold text-amber-300 text-right leading-loose">
                {match.arabic}
              </p>

              <p className="text-xs text-slate-200 italic leading-relaxed">
                "{match.translation}"
              </p>

              <div className="pt-3 border-t border-emerald-950 flex items-center justify-between text-xs font-bold text-amber-400 group-hover:text-amber-300">
                <span>Jump to {match.surahName}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}

          {filteredMatches.length === 0 && (
            <div className="text-center py-12 text-slate-400 text-xs">
              No matching Quranic verses found for your search. Try another keyword.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
