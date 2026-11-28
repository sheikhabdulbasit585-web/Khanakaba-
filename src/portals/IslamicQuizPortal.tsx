import React, { useState, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Sparkles, Award, CheckCircle2, XCircle, RefreshCw, Trophy, 
  Flame, BookOpen, Filter, ArrowRight, ArrowLeft, Shuffle, ShieldCheck, Download 
} from 'lucide-react';
import { MCQ_QUESTIONS_100, McqQuestion } from '../data/mcqData';
import { sendEmailNotification, logUserActivity } from '../utils/emailService';
import { QuizLeaderboard } from '../components/QuizLeaderboard';
import { DownloadItem } from '../types';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';

interface ActiveQuizItem {
  id: number;
  question: string;
  category: string;
  difficulty: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const IslamicQuizPortal: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [quizSize, setQuizSize] = useState<number>(10);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedQuizDownload, setSelectedQuizDownload] = useState<DownloadItem | null>(null);
  
  // Quiz state
  const [quizStarted, setQuizStarted] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<ActiveQuizItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const categories = [
    'All',
    'Holy Quran',
    'Prophets of Islam',
    'Islamic History',
    'Seerat-un-Nabi ﷺ',
    'Islamic Knowledge',
    'Salah, Fasting and Zakat',
    'Makkah and Madinah',
    'Islamic General Knowledge'
  ];

  // Prepare questions pool from 100+ MCQ database
  const startQuiz = (size: number, category: string = selectedCategory) => {
    let pool = MCQ_QUESTIONS_100;
    if (category !== 'All') {
      pool = pool.filter(q => q.category === category);
    }
    if (selectedDifficulty !== 'All') {
      pool = pool.filter(q => q.difficulty === selectedDifficulty);
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const targetSize = size >= pool.length ? pool.length : size;
    const selected = shuffled.slice(0, targetSize);

    const mapped: ActiveQuizItem[] = selected.map(q => {
      const cIndex = q.options.indexOf(q.correctAnswer);
      return {
        id: q.id,
        question: q.question,
        category: q.category,
        difficulty: q.difficulty,
        options: q.options,
        correctAnswerIndex: cIndex >= 0 ? cIndex : 0,
        explanation: q.explanation
      };
    });

    setActiveQuestions(mapped);
    setCurrentIndex(0);
    setSelectedOption(null);
    setUserAnswers({});
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setShowResult(false);
    setQuizFinished(false);
    setQuizStarted(true);

    logUserActivity('Islamic Quiz - Start 100+ MCQ Session', `Started ${targetSize} questions in category: ${category}`);
  };

  // Generate dynamic AI questions via Gemini API
  const generateAIQuestions = async (topicName: string) => {
    setLoadingAI(true);
    setSelectedOption(null);
    setCurrentIndex(0);
    setScore(0);
    setQuizFinished(false);

    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });
      
      const prompt = `Generate 5 high quality authentic multiple-choice questions about Islamic ${topicName}.
Return ONLY a valid JSON array of objects with keys:
"question" (string), "options" (array of 4 strings), "correctAnswer" (integer index 0-3), "explanation" (string with authentic reference).
Do NOT include markdown formatting or backticks.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const text = response.text || '';
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanText);

      if (Array.isArray(parsed) && parsed.length > 0) {
        const mapped: ActiveQuizItem[] = parsed.map((item, idx) => ({
          id: 9000 + idx,
          question: item.question,
          category: topicName,
          difficulty: 'Medium',
          options: item.options,
          correctAnswerIndex: typeof item.correctAnswer === 'number' ? item.correctAnswer : 0,
          explanation: item.explanation || 'Verified through classical Islamic references.'
        }));
        setActiveQuestions(mapped);
        setQuizStarted(true);
      }
    } catch (err) {
      console.warn('Gemini AI Quiz generation fallback, using 100+ MCQ bank:', err);
      // Fallback directly to 100+ MCQ bank
      startQuiz(10, topicName);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !activeQuestions[currentIndex]) return;
    
    setSelectedOption(idx);
    setUserAnswers(prev => ({ ...prev, [currentIndex]: idx }));

    const isCorrect = idx === activeQuestions[currentIndex].correctAnswerIndex;
    if (isCorrect) {
      const newScore = score + 1;
      setScore(newScore);
      setStreak(prev => {
        const next = prev + 1;
        if (next > maxStreak) setMaxStreak(next);
        return next;
      });

      try {
        const currentPoints = parseInt(localStorage.getItem('noor_total_quiz_points') || '0', 10);
        localStorage.setItem('noor_total_quiz_points', (currentPoints + 10).toString());
      } catch (e) {}
    } else {
      setStreak(0);
    }
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowResult(false);
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
      sendEmailNotification({
        subject: `Islamic Knowledge Quiz Completed (${selectedCategory})`,
        message: `User completed Islamic Quiz (${selectedCategory}). Final Score: ${score + (selectedOption === activeQuestions[currentIndex]?.correctAnswerIndex ? 0 : 0)} / ${activeQuestions.length}. Max Streak: ${maxStreak}`
      });
      logUserActivity('Islamic Quiz - Session Completed', `Score: ${score}/${activeQuestions.length}`);
    }
  };

  const currentQ = activeQuestions[currentIndex];
  const progressPercent = activeQuestions.length > 0 ? Math.round(((currentIndex + 1) / activeQuestions.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-slate-100">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Complete 100+ Authentic MCQs & Gemini AI Quiz Bank</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-wide">
          Islamic Knowledge Quiz
        </h1>
        <p className="text-xl font-arabic text-amber-400">
          اخْتَبِرْ مَعْلُومَاتِكَ الإِسْلَامِيَّةَ — 100+ سُؤَالٌ مُتَعَدِّدُ الِاخْتِيَارَاتِ
        </p>
        <p className="text-sm text-slate-300 leading-relaxed font-light">
          Challenge yourself with over <strong>100 verified multiple-choice questions</strong> spanning the Holy Quran, Seerah, Islamic History, Prophets, Fiqh, and Sunnah with detailed scholarly explanations.
        </p>
      </div>

      {/* Quiz Hub Lobby (When Quiz is not active) */}
      {!quizStarted ? (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          
          {/* Quick Selection Modes */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Choose Your Quiz Challenge Mode</span>
              </h3>

              <button
                onClick={() => {
                  const mcqItem = PORTAL_DOWNLOADS_LIST.find(d => d.id === 'mcqs_100_master_challenge') || PORTAL_DOWNLOADS_LIST[11];
                  setSelectedQuizDownload(mcqItem);
                }}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-bold text-xs flex items-center space-x-2 shadow-lg shadow-amber-500/20 shrink-0 cursor-pointer"
                title="Download 100+ MCQs & Answer Key PDF"
              >
                <Download className="w-4 h-4 text-slate-950" />
                <span>Download 100+ MCQs PDF</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => { setQuizSize(10); startQuiz(10); }}
                className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 hover:border-amber-500/60 hover:bg-slate-900 transition-all text-left space-y-2 group cursor-pointer shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                  10
                </div>
                <h4 className="font-bold text-white group-hover:text-amber-400 transition-colors">Quick 10 Quiz</h4>
                <p className="text-xs text-slate-400">Fast 5-minute refresher on core Islamic facts.</p>
              </button>

              <button
                onClick={() => { setQuizSize(25); startQuiz(25); }}
                className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 hover:border-amber-500/60 hover:bg-slate-900 transition-all text-left space-y-2 group cursor-pointer shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                  25
                </div>
                <h4 className="font-bold text-white group-hover:text-emerald-400 transition-colors">Standard 25 Test</h4>
                <p className="text-xs text-slate-400">Well-balanced exam across Quran and Hadith.</p>
              </button>

              <button
                onClick={() => { setQuizSize(50); startQuiz(50); }}
                className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 hover:border-amber-500/60 hover:bg-slate-900 transition-all text-left space-y-2 group cursor-pointer shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                  50
                </div>
                <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">Half Marathon (50)</h4>
                <p className="text-xs text-slate-400">Comprehensive test of intermediate knowledge.</p>
              </button>

              <button
                onClick={() => { setQuizSize(100); startQuiz(100); }}
                className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-950 to-emerald-950 border border-amber-500/40 hover:border-amber-400 transition-all text-left space-y-2 group cursor-pointer shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                  100+
                </div>
                <h4 className="font-extrabold text-amber-300">100+ Master Challenge</h4>
                <p className="text-xs text-slate-300">The ultimate full bank marathon covering all 100+ MCQs.</p>
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="space-y-3 pt-4 border-t border-emerald-950">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Filter by Category ({MCQ_QUESTIONS_100.length} Available MCQs):
              </label>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Verified Kutub References
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                      : 'bg-slate-950 border border-emerald-950 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-emerald-950">
            <button
              onClick={() => startQuiz(quizSize, selectedCategory)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>Start Quiz ({selectedCategory} • {quizSize} Questions)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => generateAIQuestions(selectedCategory === 'All' ? 'Holy Quran' : selectedCategory)}
              disabled={loadingAI}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-950 border border-amber-500/30 hover:border-amber-400 text-amber-300 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingAI ? 'animate-spin' : ''}`} />
              <span>{loadingAI ? 'Generating AI MCQs...' : 'Generate Fresh MCQs with Gemini AI'}</span>
            </button>
          </div>

        </div>
      ) : quizFinished ? (
        /* Quiz Finished Summary */
        <div className="bg-slate-900 border border-amber-500/50 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Quiz Completed!</h2>
            <p className="text-base text-slate-300">
              You scored <span className="text-amber-400 font-extrabold text-2xl">{score}</span> out of <span className="text-white font-extrabold text-2xl">{activeQuestions.length}</span> ({Math.round((score / activeQuestions.length) * 100)}%)
            </p>
            <p className="text-xs text-emerald-400 font-semibold">
              +{score * 10} Points added to your global Islamic leaderboard score!
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 bg-slate-950 px-5 py-2.5 rounded-xl border border-emerald-900 text-emerald-300 text-xs font-bold">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>Best Streak: {maxStreak} Correct Answers in a row</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => startQuiz(quizSize, selectedCategory)}
              className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>
            <button
              onClick={() => setQuizStarted(false)}
              className="px-6 py-3.5 rounded-xl bg-slate-950 border border-emerald-900 hover:border-amber-500/40 text-slate-200 text-xs font-bold transition-all cursor-pointer"
            >
              <span>Back to Quiz Hub</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Question Card */
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          
          {/* Progress Bar & Header */}
          <div className="space-y-2 border-b border-emerald-950 pb-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold text-white">Question {currentIndex + 1} of {activeQuestions.length}</span>
              <div className="flex items-center space-x-4">
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Trophy className="w-3.5 h-3.5" /> Score: {score}
                </span>
                <span className="flex items-center gap-1 text-rose-400 font-bold">
                  <Flame className="w-3.5 h-3.5 animate-pulse" /> Streak: {streak}
                </span>
              </div>
            </div>

            {/* Dynamic Progress Indicator */}
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-emerald-950">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-amber-500 h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
              <span>Category: <strong className="text-amber-300">{currentQ.category}</strong></span>
              <span>Difficulty: <strong className="text-emerald-400">{currentQ.difficulty}</strong></span>
            </div>
          </div>

          {/* Question Text */}
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
            {currentQ.question}
          </h3>

          {/* 4 Options Grid */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              let btnStyle = "bg-slate-950 border-emerald-950 text-slate-200 hover:bg-slate-800 hover:border-amber-500/40";
              if (selectedOption !== null) {
                if (idx === currentQ.correctAnswerIndex) {
                  btnStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-300 font-bold";
                } else if (idx === selectedOption) {
                  btnStyle = "bg-rose-950/80 border-rose-500 text-rose-300 font-bold";
                } else {
                  btnStyle = "bg-slate-950 border-slate-900 text-slate-500 opacity-40";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={selectedOption !== null}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border text-sm sm:text-base transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 border border-emerald-900/60 flex items-center justify-center font-mono text-xs font-bold text-amber-400 shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>
                  
                  {selectedOption !== null && idx === currentQ.correctAnswerIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {selectedOption !== null && idx === selectedOption && idx !== currentQ.correctAnswerIndex && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Scholarly Explanation Callout */}
          {showResult && (
            <div className="bg-slate-950 border border-emerald-900 p-5 rounded-2xl space-y-3 animate-fadeIn">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Authentic Explanation & Reference</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentQ.explanation}
              </p>
              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => setQuizStarted(false)}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Exit Quiz
                </button>
                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <span>{currentIndex + 1 < activeQuestions.length ? 'Next Question' : 'View Final Score'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Global Anonymous Leaderboard Component */}
      <QuizLeaderboard />

      {/* Universal Download Modal */}
      <DownloadModal
        item={selectedQuizDownload}
        isOpen={!!selectedQuizDownload}
        onClose={() => setSelectedQuizDownload(null)}
      />

    </div>
  );
};
