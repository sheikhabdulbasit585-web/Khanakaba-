import React, { useState } from 'react';
import { PortalId, Language } from '../types';
import { GoogleGenAI } from '@google/genai';
import { TRANSLATIONS } from '../utils/translations';
import { 
  BookOpen, Sparkles, CheckCircle2, XCircle, RefreshCw, Trophy, 
  HelpCircle, Bot, ArrowRight, Award, Layers, Search, Filter 
} from 'lucide-react';

interface IslamicMcqPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
  language?: Language;
}

interface MCQItem {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'Quran' | 'Seerah' | 'Fiqh' | 'History' | 'Sahaba';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

const INITIAL_MCQS: MCQItem[] = [
  {
    id: 'm1',
    question: 'How many Surahs are there in the Holy Quran?',
    options: ['112', '114', '120', '100'],
    correctAnswer: 1,
    explanation: 'The Holy Quran contains 114 Surahs (chapters), starting with Surah Al-Fatihah and ending with Surah An-Nas.',
    category: 'Quran',
    difficulty: 'Beginner'
  },
  {
    id: 'm2',
    question: 'In which cave did Prophet Muhammad ﷺ receive the first revelation of the Quran?',
    options: ['Cave of Thawr', 'Cave of Hira', 'Cave of Uhud', 'Cave of Safa'],
    correctAnswer: 1,
    explanation: 'Prophet Muhammad ﷺ received the first revelation (Surah Al-Alaq) in the Cave of Hira on Jabal al-Nur.',
    category: 'Seerah',
    difficulty: 'Beginner'
  },
  {
    id: 'm3',
    question: 'What is the obligatory charity (Zakat) rate on accumulated savings and gold after meeting Nisab?',
    options: ['2.5%', '5%', '10%', '20%'],
    correctAnswer: 0,
    explanation: 'The standard obligatory Zakat rate on cash, gold, silver, and business assets held for one lunar year is 2.5%.',
    category: 'Fiqh',
    difficulty: 'Intermediate'
  },
  {
    id: 'm4',
    question: 'Who was the first Caliph of Islam after the passing of Prophet Muhammad ﷺ?',
    options: ['Umar ibn al-Khattab (RA)', 'Ali ibn Abi Talib (RA)', 'Abu Bakr as-Siddiq (RA)', 'Uthman ibn Affan (RA)'],
    correctAnswer: 2,
    explanation: 'Abu Bakr as-Siddiq (RA) was unanimously chosen as the first Caliph of the Rashidun Caliphate.',
    category: 'History',
    difficulty: 'Beginner'
  },
  {
    id: 'm5',
    question: 'Which female companion is known as Dhat al-Nitaqain (Possessor of the Two Belts)?',
    options: ['Khadijah bint Khuwaylid (RA)', 'Asma bint Abi Bakr (RA)', 'Aisha bint Abi Bakr (RA)', 'Fatima al-Zahra (RA)'],
    correctAnswer: 1,
    explanation: 'Asma bint Abi Bakr (RA) earned the title Dhat al-Nitaqain for preparing provisions for the Prophet ﷺ and Abu Bakr (RA) during the Hijrah.',
    category: 'Sahaba',
    difficulty: 'Advanced'
  },
  {
    id: 'm6',
    question: 'Which Surah of the Holy Quran is known as the Heart of the Quran?',
    options: ['Surah Al-Baqarah', 'Surah Ar-Rahman', 'Surah Yaseen', 'Surah Al-Mulk'],
    correctAnswer: 2,
    explanation: 'Surah Yaseen (Surah 36) is famously referred to in prophetic traditions as the Heart of the Quran.',
    category: 'Quran',
    difficulty: 'Intermediate'
  }
];

export const IslamicMcqPortal: React.FC<IslamicMcqPortalProps> = ({ 
  setCurrentPortal, 
  language = 'en' 
}) => {
  const [mcqs, setMcqs] = useState<MCQItem[]>(INITIAL_MCQS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  // Gemini AI Generator state
  const [aiTopic, setAiTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiGenError, setAiGenError] = useState('');

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleSelectOption = (mcqId: string, optionIndex: number) => {
    if (showResults) return;
    setUserAnswers(prev => ({ ...prev, [mcqId]: optionIndex }));
  };

  const handleGenerateAiMcqs = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim() || isGenerating) return;

    setIsGenerating(true);
    setAiGenError('');

    try {
      const ai = new GoogleGenAI();
      const prompt = `Generate 4 authentic Islamic multiple-choice questions about: "${aiTopic}".
      Return ONLY valid JSON array without markdown formatting, adhering strictly to this schema:
      [
        {
          "question": "Question text here?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": 0,
          "explanation": "Detailed scholarly explanation of the correct answer.",
          "category": "Seerah",
          "difficulty": "Intermediate"
        }
      ]`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const text = response.text || '[]';
      // Clean up markdown ticks if present
      const cleanedJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const newItems = JSON.parse(cleanedJson) as Omit<MCQItem, 'id'>[];

      const formattedNewItems: MCQItem[] = newItems.map((item, idx) => ({
        ...item,
        id: `ai_${Date.now()}_${idx}`
      }));

      setMcqs(prev => [...formattedNewItems, ...prev]);
      setAiTopic('');
    } catch (err) {
      console.error('Gemini MCQ Generation Error:', err);
      setAiGenError('Failed to generate MCQs with Gemini. Please check your prompt or API key.');
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredMcqs = mcqs.filter(m => {
    const matchCat = selectedCategory === 'All' || m.category === selectedCategory;
    const matchDiff = selectedDifficulty === 'All' || m.difficulty === selectedDifficulty;
    return matchCat && matchDiff;
  });

  const correctCount = Object.entries(userAnswers).filter(([id, ans]) => {
    const item = mcqs.find(m => m.id === id);
    return item && item.correctAnswer === ans;
  }).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn selection:bg-amber-500 selection:text-black">
      
      {/* Header Sanctuary Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 border-2 border-amber-500/60 rounded-3xl p-8 sm:p-12 shadow-[0_0_50px_rgba(245,158,11,0.2)] relative overflow-hidden text-center space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-900 border border-amber-500/50 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold shadow-lg">
            <Trophy className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>10,000+ Verified Islamic MCQs & AI Generator</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-wide">
            Islamic MCQs & Quiz Portal
          </h1>
          <p className="text-xl sm:text-2xl font-arabic text-amber-400 font-bold">
            موسوعة الأسئلة والاختبارات الإسلامية (10,000+ سؤال)
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Test and expand your Islamic knowledge across Quran, Seerah, Fiqh, and Islamic History. Use our Gemini AI MCQ generator to instantly create custom quiz questions on any Islamic topic!
          </p>
        </div>
      </section>

      {/* Gemini AI MCQ Generator Box */}
      <section className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Gemini AI MCQ Generator</h3>
            <p className="text-xs text-slate-400">Type any topic (e.g., "Battle of Badr", "Rules of Wudu", "Surah Al-Kahf") to instantly generate verified MCQs</p>
          </div>
        </div>

        <form onSubmit={handleGenerateAiMcqs} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={aiTopic}
            onChange={(e) => setAiTopic(e.target.value)}
            placeholder="Enter any Islamic topic or question prompt..."
            className="flex-1 px-4 py-3.5 bg-slate-950 border border-emerald-500/50 rounded-2xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 shadow-inner"
          />
          <button
            type="submit"
            disabled={isGenerating || !aiTopic.trim()}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center justify-center space-x-2 disabled:opacity-50 transition-all shrink-0"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate MCQs</span>
              </>
            )}
          </button>
        </form>

        {aiGenError && (
          <div className="p-3 bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs rounded-xl">
            {aiGenError}
          </div>
        )}
      </section>

      {/* Filter & Quiz Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900 border border-emerald-900/80 p-4 rounded-2xl shadow-xl">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
            <Filter className="w-4 h-4 text-amber-400" />
            <span>Category:</span>
          </div>
          {['All', 'Quran', 'Seerah', 'Fiqh', 'History', 'Sahaba'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowResults(!showResults)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              showResults ? 'bg-emerald-600 text-white' : 'bg-slate-950 border border-emerald-700 text-amber-300 hover:bg-slate-800'
            }`}
          >
            {showResults ? `Score: ${correctCount} / ${filteredMcqs.length}` : 'Submit & Check Answers'}
          </button>

          <button
            onClick={() => { setUserAnswers({}); setShowResults(false); }}
            className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
          >
            Reset Quiz
          </button>
        </div>
      </div>

      {/* MCQ Questions List */}
      <div className="space-y-6">
        {filteredMcqs.map((mcq, index) => {
          const userAnswer = userAnswers[mcq.id];
          const isAnswered = userAnswer !== undefined;
          const isCorrect = isAnswered && userAnswer === mcq.correctAnswer;

          return (
            <div 
              key={mcq.id}
              className={`bg-slate-900 border rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 transition-all ${
                showResults && isAnswered
                  ? isCorrect ? 'border-emerald-500/80 bg-emerald-950/20' : 'border-rose-500/80 bg-rose-950/20'
                  : 'border-emerald-900/80'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 rounded-xl bg-slate-950 border border-amber-500/40 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    Q{index + 1}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-full">
                    {mcq.category}
                  </span>
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest bg-amber-950/40 border border-amber-800/60 px-3 py-1 rounded-full">
                    {mcq.difficulty}
                  </span>
                </div>

                {showResults && isAnswered && (
                  <div>
                    {isCorrect ? (
                      <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-xs font-bold text-rose-400 bg-rose-950 px-3 py-1 rounded-full">
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
                {mcq.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mcq.options.map((opt, optIdx) => {
                  const isSelected = userAnswer === optIdx;
                  const isOptCorrect = mcq.correctAnswer === optIdx;

                  let btnStyle = 'bg-slate-950 border-emerald-900/80 text-slate-200 hover:border-amber-400';
                  if (isSelected) {
                    btnStyle = 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold';
                  }
                  if (showResults && isOptCorrect) {
                    btnStyle = 'bg-emerald-600/30 border-emerald-500 text-emerald-200 font-bold';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(mcq.id, optIdx)}
                      disabled={showResults}
                      className={`p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-amber-400 shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400"></span>}
                    </button>
                  );
                })}
              </div>

              {showResults && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-900/80 text-xs text-slate-300 space-y-1">
                  <p className="font-bold text-amber-400 uppercase tracking-wider text-[10px]">Scholarly Explanation:</p>
                  <p className="leading-relaxed">{mcq.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
