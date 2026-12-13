import React, { useState } from 'react';
import { MCQ_QUESTIONS_100, McqQuestion } from '../data/mcqData';
import { CATEGORY_URDU_MAP, DIFFICULTY_URDU_MAP } from '../data/mcqUrduTranslations';
import { Trophy, CheckCircle2, XCircle, RefreshCw, Award, Sparkles, Filter, BookOpen, ArrowRight, ArrowLeft, Languages } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

export const IslamicMcqQuizPortal: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [language, setLanguage] = useState<'ur' | 'en'>('ur');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [quizStarted, setQuizStarted] = useState<boolean>(false);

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

  const difficulties = ['All', 'Easy', 'Medium', 'Advanced'];

  const filteredQuestions = MCQ_QUESTIONS_100.filter(q => {
    const matchCat = selectedCategory === 'All' || q.category === selectedCategory;
    const matchDiff = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
    return matchCat && matchDiff;
  });

  const handleSelectOption = (questionId: number, option: string) => {
    if (submitted) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < filteredQuestions.length) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    let correctCount = 0;
    const incorrectCategories: string[] = [];
    filteredQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer || userAnswers[q.id] === q.correctAnswerUrdu) {
        correctCount++;
      } else {
        incorrectCategories.push(q.category);
      }
    });
    const scorePct = Math.round((correctCount / filteredQuestions.length) * 100);

    try {
      const existingHistory = JSON.parse(localStorage.getItem('noor_quiz_history') || '[]');
      const newSession = {
        date: new Date().toISOString(),
        category: selectedCategory,
        score: correctCount,
        total: filteredQuestions.length,
        incorrectCategories
      };
      localStorage.setItem('noor_quiz_history', JSON.stringify([newSession, ...existingHistory]));
    } catch (e) {}

    sendEmailNotification({
      subject: 'Islamic MCQ Quiz Completed',
      message: `User completed Islamic Quiz (${selectedCategory}). Score: ${correctCount}/${filteredQuestions.length} (${scorePct}%)`
    });
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setSubmitted(false);
    setCurrentIndex(0);
    setQuizStarted(false);
  };

  if (!quizStarted) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/40 px-5 py-2 rounded-full text-emerald-300 text-xs font-bold shadow-lg">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Official 100 Questions Islamic MCQ Portal</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white font-serif">Islamic Knowledge MCQ Quiz</h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Test and expand your understanding of the Holy Quran, Prophets, Seerat-un-Nabi ﷺ, Islamic History, and Fiqh with our verified 100-question quiz bank.
          </p>
        </div>

        {/* Setup Card */}
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 max-w-2xl mx-auto">
          <div className="space-y-4">
            <label className="block text-xs font-bold text-amber-300 uppercase tracking-widest">Select Quiz Category</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`p-3.5 rounded-2xl text-xs font-bold text-left transition-all ${
                    selectedCategory === cat 
                      ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30' 
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-950'
                  }`}
                >
                  {cat} {cat === 'All' ? `(${MCQ_QUESTIONS_100.length} Qs)` : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold text-amber-300 uppercase tracking-widest">Select Difficulty Level</label>
            <div className="flex gap-3">
              {difficulties.map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                    selectedDifficulty === diff 
                      ? 'bg-emerald-600 text-white shadow-lg' 
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-950'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => { setQuizStarted(true); setCurrentIndex(0); }}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:from-amber-400 transition-all text-sm uppercase tracking-wider shadow-xl shadow-amber-500/30 flex items-center justify-center space-x-2"
          >
            <span>Start Islamic Quiz ({filteredQuestions.length} Questions)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  const currentQ = filteredQuestions[currentIndex];
  if (!currentQ) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="text-2xl font-bold text-white">No questions found for this filter combination.</h2>
        <button onClick={handleResetQuiz} className="px-6 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs">
          Back to Quiz Setup
        </button>
      </div>
    );
  }

  const answeredCount = Object.keys(userAnswers).length;
  const progressPct = Math.round((answeredCount / filteredQuestions.length) * 100);

  if (submitted) {
    let correctCount = 0;
    filteredQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) correctCount++;
    });
    const incorrectCount = filteredQuestions.length - correctCount;
    const scorePct = Math.round((correctCount / filteredQuestions.length) * 100);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-slate-900 border border-amber-500/50 rounded-3xl p-8 sm:p-12 text-center space-y-8 shadow-2xl">
          <div className="w-24 h-24 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 mx-auto shadow-xl">
            <Trophy className="w-12 h-12" />
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Your Islamic Quiz Result</h2>
            <p className="text-sm text-slate-300">Category: <span className="text-amber-400 font-bold">{selectedCategory}</span></p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-900">
              <p className="text-xs text-slate-400">Total Questions</p>
              <p className="text-2xl font-bold text-white mt-1">{filteredQuestions.length}</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-900">
              <p className="text-xs text-slate-400">Correct Answers</p>
              <p className="text-2xl font-bold text-emerald-400 mt-1">{correctCount}</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-900">
              <p className="text-xs text-slate-400">Incorrect Answers</p>
              <p className="text-2xl font-bold text-rose-400 mt-1">{incorrectCount}</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-900">
              <p className="text-xs text-slate-400">Final Score</p>
              <p className="text-2xl font-bold text-amber-400 mt-1">{scorePct}%</p>
            </div>
          </div>

          <div className="bg-emerald-950/60 border border-emerald-500/40 p-5 rounded-2xl max-w-xl mx-auto text-emerald-300 text-xs leading-relaxed">
            "Seeking knowledge is an obligation upon every Muslim." May Allah bless your pursuit of Islamic wisdom and increase you in beneficial knowledge. Ameen.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={handleResetQuiz}
              className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 transition-all flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between bg-slate-900 border border-emerald-900/60 px-6 py-4 rounded-2xl shadow-xl">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{selectedCategory} ({selectedDifficulty})</span>
          <h2 className="text-base font-bold text-white">Question {currentIndex + 1} of {filteredQuestions.length}</h2>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-emerald-400">{progressPct}% Answered</span>
          <div className="w-28 bg-slate-950 rounded-full h-2 mt-1 overflow-hidden border border-emerald-900">
            <div className="bg-amber-500 h-full rounded-full transition-all" style={{ width: `${progressPct}%` }}></div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div 
        className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6"
        dir={language === 'ur' ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center justify-between pb-2 border-b border-emerald-950">
          <span className="text-xs font-bold text-amber-300">
            {language === 'ur' ? (CATEGORY_URDU_MAP[currentQ.category] || currentQ.category) : currentQ.category}
          </span>
          <div className="flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-emerald-900">
            <button
              onClick={() => setLanguage('ur')}
              className={`px-2 py-0.5 rounded text-xs font-bold ${language === 'ur' ? 'bg-amber-500 text-black' : 'text-slate-400'}`}
            >
              اردو
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded text-xs font-bold ${language === 'en' ? 'bg-amber-500 text-black' : 'text-slate-400'}`}
            >
              EN
            </button>
          </div>
        </div>

        <h3 className={`text-xl sm:text-2xl font-bold text-white leading-relaxed ${language === 'ur' ? 'font-arabic text-right' : ''}`}>
          {language === 'ur' ? (currentQ.questionUrdu || currentQ.question) : currentQ.question}
        </h3>

        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            const optDisplay = language === 'ur' && currentQ.optionsUrdu?.[idx] ? currentQ.optionsUrdu[idx] : option;
            const isSelected = userAnswers[currentQ.id] === option || userAnswers[currentQ.id] === optDisplay;
            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(currentQ.id, optDisplay)}
                className={`w-full text-left rtl:text-right p-4 sm:p-5 rounded-2xl border text-sm sm:text-base transition-all flex items-center justify-between ${
                  isSelected 
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-lg' 
                    : 'bg-slate-950 border-emerald-950 text-slate-200 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <span className={`w-7 h-7 rounded-lg bg-slate-900 border border-emerald-900 flex items-center justify-center font-bold text-xs text-amber-400 shrink-0 ${language === 'ur' ? 'font-arabic' : ''}`}>
                    {language === 'ur' ? ['الف', 'ب', 'ج', 'د'][idx] : String.fromCharCode(65 + idx)}
                  </span>
                  <span className={language === 'ur' ? 'font-arabic font-semibold' : ''}>{optDisplay}</span>
                </div>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Explanation Box if answered */}
        {userAnswers[currentQ.id] && (
          <div className="bg-slate-950 border border-emerald-900 p-5 rounded-2xl space-y-2 animate-fadeIn">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                {language === 'ur' ? 'مستند حوالہ اور وضاحت' : 'Explanation'}
              </span>
            </div>
            <p className={`text-xs sm:text-sm text-slate-300 leading-relaxed ${language === 'ur' ? 'font-arabic text-right' : ''}`}>
              {language === 'ur' ? (currentQ.explanationUrdu || currentQ.explanation) : currentQ.explanation}
            </p>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-5 py-2.5 rounded-xl bg-slate-950 border border-emerald-900 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-40 flex items-center space-x-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {currentIndex + 1 < filteredQuestions.length ? (
            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center space-x-1.5"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmitQuiz}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-amber-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/30 flex items-center space-x-1.5"
            >
              <span>Submit Quiz Results</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
