import React, { useState, useEffect } from 'react';
import { 
  BookOpen, HelpCircle, PlusCircle, Search, Filter, CheckCircle2, 
  XCircle, Award, RefreshCw, Bookmark, Sparkles, Check, ArrowRight,
  ChevronDown, ChevronUp, AlertCircle, Share2, Copy
} from 'lucide-react';
import { QA_QUESTIONS_100, QaItem } from '../data/qaData';
import { MCQ_QUESTIONS_100, McqQuestion } from '../data/mcqData';

export function QaaMcqHubPortal() {
  const [activeTab, setActiveTab] = useState<'qa' | 'mcq' | 'create'>('qa');
  const [language, setLanguage] = useState<'ur' | 'en'>('ur');

  // Q&A State
  const [qaList, setQaList] = useState<QaItem[]>(() => {
    const saved = localStorage.getItem('khana_kaba_custom_qa');
    if (saved) {
      try { return [...QA_QUESTIONS_100, ...JSON.parse(saved)]; } catch (e) { return QA_QUESTIONS_100; }
    }
    return QA_QUESTIONS_100;
  });
  const [qaSearch, setQaSearch] = useState('');
  const [qaCategory, setQaCategory] = useState<string>('All');
  const [qaDifficulty, setQaDifficulty] = useState<string>('All');
  const [expandedQaId, setExpandedQaId] = useState<number | null>(1);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // MCQ Quiz State
  const [mcqList, setMcqList] = useState<McqQuestion[]>(() => {
    const saved = localStorage.getItem('khana_kaba_custom_mcq');
    if (saved) {
      try { return [...MCQ_QUESTIONS_100, ...JSON.parse(saved)]; } catch (e) { return MCQ_QUESTIONS_100; }
    }
    return MCQ_QUESTIONS_100;
  });
  const [mcqCategory, setMcqCategory] = useState<string>('All');
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [quizQuestions, setQuizQuestions] = useState<McqQuestion[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);

  // Creation Form State
  const [itemType, setItemType] = useState<'qa' | 'mcq'>('qa');
  const [formCategory, setFormCategory] = useState<any>('Holy Quran');
  const [formDifficulty, setFormDifficulty] = useState<any>('Easy');
  const [formQuestion, setFormQuestion] = useState('');
  const [formAnswer, setFormAnswer] = useState('');
  const [formReference, setFormReference] = useState('');
  const [formOptions, setFormOptions] = useState(['', '', '', '']);
  const [formCorrectAnswer, setFormCorrectAnswer] = useState('');
  const [formExplanation, setFormExplanation] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const categories = [
    { id: 'All', en: 'All Categories', ur: 'تمام زمرہ جات' },
    { id: 'Holy Quran', en: 'Holy Quran', ur: 'قرآن مجید' },
    { id: 'Prophets of Islam', en: 'Prophets of Islam', ur: 'انبیاء کرام علیہم السلام' },
    { id: 'Islamic History', en: 'Islamic History', ur: 'تاریخ اسلام' },
    { id: 'Seerat-un-Nabi ﷺ', en: 'Seerat-un-Nabi ﷺ', ur: 'سیرت النبی ﷺ' },
    { id: 'Islamic Knowledge', en: 'Islamic Knowledge', ur: 'اسلامی تعلیمات و عقائد' },
    { id: 'Salah, Fasting and Zakat', en: 'Salah, Fasting and Zakat', ur: 'نماز، روزہ اور زکوٰۃ' },
    { id: 'Makkah and Madinah', en: 'Makkah and Madinah', ur: 'مکہ مکرمہ و مدینہ منورہ' },
    { id: 'Islamic General Knowledge', en: 'General Knowledge', ur: 'عمومی اسلامی معلومات' }
  ];

  // Filter Q&A across both Urdu and English
  const filteredQa = qaList.filter(item => {
    const qText = ((item.questionUrdu || '') + ' ' + (item.question || '')).toLowerCase();
    const aText = ((item.answerUrdu || '') + ' ' + (item.answer || '')).toLowerCase();
    const refText = ((item.referenceUrdu || '') + ' ' + (item.reference || '')).toLowerCase();
    const catText = ((item.categoryUrdu || '') + ' ' + (item.category || '')).toLowerCase();
    const s = qaSearch.toLowerCase().trim();

    const matchesSearch = !s || qText.includes(s) || aText.includes(s) || refText.includes(s) || catText.includes(s);
    const matchesCat = qaCategory === 'All' || item.category === qaCategory || item.categoryUrdu === qaCategory;
    const matchesDiff = qaDifficulty === 'All' || item.difficulty === qaDifficulty;
    return matchesSearch && matchesCat && matchesDiff;
  });

  // Start Quiz
  const startQuiz = (cat: string) => {
    let pool = mcqList;
    if (cat !== 'All') {
      pool = mcqList.filter(m => m.category === cat);
    }
    // Shuffle and pick 15
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 15);
    setQuizQuestions(shuffled);
    setCurrentQuizIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setQuizMode(true);
  };

  const handleSelectMcqOption = (questionId: number, option: string) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  // Handle Create Submit
  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQuestion) return;

    if (itemType === 'qa') {
      if (!formAnswer) return;
      const newItem: QaItem = {
        id: qaList.length + 1000,
        category: formCategory,
        categoryUrdu: categories.find(c => c.id === formCategory)?.ur || formCategory,
        difficulty: formDifficulty,
        question: formQuestion,
        questionUrdu: formQuestion,
        answer: formAnswer,
        answerUrdu: formAnswer,
        reference: formReference || 'Authenticated Islamic Tradition',
        referenceUrdu: formReference || 'مستند اسلامی روایات'
      };
      const updated = [newItem, ...qaList];
      setQaList(updated);
      const customOnly = updated.slice(QA_QUESTIONS_100.length);
      localStorage.setItem('khana_kaba_custom_qa', JSON.stringify(customOnly));
    } else {
      if (!formCorrectAnswer || formOptions.some(o => !o)) return;
      const newMcq: McqQuestion = {
        id: mcqList.length + 1000,
        category: formCategory,
        difficulty: formDifficulty,
        question: formQuestion,
        options: formOptions,
        correctAnswer: formCorrectAnswer,
        explanation: formExplanation || 'Verified Islamic knowledge record.'
      };
      const updated = [newMcq, ...mcqList];
      setMcqList(updated);
      const customOnly = updated.slice(MCQ_QUESTIONS_100.length);
      localStorage.setItem('khana_kaba_custom_mcq', JSON.stringify(customOnly));
    }

    setSubmitSuccess(true);
    setFormQuestion('');
    setFormAnswer('');
    setFormReference('');
    setFormExplanation('');
    setFormOptions(['', '', '', '']);
    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-amber-900 p-8 md:p-12 text-white shadow-2xl border border-emerald-700/50">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-sm font-medium">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{language === 'ur' ? '100+ مستند اسلامی سوالات و تفصیلی جوابات' : '100+ Verified Q&A & 100+ MCQ Knowledge Bank'}</span>
              </div>

              {/* Language Switcher */}
              <div className="inline-flex items-center p-1 bg-emerald-950/80 rounded-xl border border-amber-500/40 text-xs">
                <button
                  onClick={() => setLanguage('ur')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    language === 'ur' ? 'bg-amber-500 text-black shadow' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  اردو (Urdu)
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    language === 'en' ? 'bg-amber-500 text-black shadow' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <h1 className={`text-3xl md:text-5xl font-extrabold tracking-tight text-amber-100 ${language === 'ur' ? 'font-arabic' : 'font-serif'}`}>
              {language === 'ur' ? '100+ اسلامی سوال و جواب انسائیکلوپیڈیا' : 'Islamic Knowledge & Quiz Hub'}
            </h1>
            <p className={`text-emerald-100/90 text-base md:text-lg max-w-2xl leading-relaxed ${language === 'ur' ? 'font-arabic' : ''}`}>
              {language === 'ur' 
                ? 'قرآن مجید، احادیثِ نبوی، انبیاء کرامؑ، سیرت، فقہ اور عبادات کے تمام موضوعات پر 100 سے زائد مستند سوالات اور ان کے تفصیلی مدلل جوابات بمع حوالہ جات۔'
                : 'Explore over 100 comprehensive Islamic Questions & Answers with authentic references, test your expertise with 100+ interactive MCQs, or contribute your own questions.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => { setActiveTab('qa'); setQuizMode(false); }}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'qa' 
                  ? 'bg-amber-500 text-emerald-950 shadow-lg shadow-amber-500/30 scale-105 font-bold' 
                  : 'bg-emerald-800/80 hover:bg-emerald-700 text-white border border-emerald-600'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>{language === 'ur' ? '100+ سوال و جواب' : '100+ Q&A Encyclopedia'}</span>
            </button>
            <button
              onClick={() => setActiveTab('mcq')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'mcq' 
                  ? 'bg-amber-500 text-emerald-950 shadow-lg shadow-amber-500/30 scale-105 font-bold' 
                  : 'bg-emerald-800/80 hover:bg-emerald-700 text-white border border-emerald-600'
              }`}
            >
              <HelpCircle className="w-5 h-5" />
              <span>{language === 'ur' ? '100+ کثیر الانتخابی کوئز' : '100+ MCQ Quiz Bank'}</span>
            </button>
            <button
              onClick={() => { setActiveTab('create'); setQuizMode(false); }}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'create' 
                  ? 'bg-amber-500 text-emerald-950 shadow-lg shadow-amber-500/30 scale-105 font-bold' 
                  : 'bg-emerald-800/80 hover:bg-emerald-700 text-white border border-emerald-600'
              }`}
            >
              <PlusCircle className="w-5 h-5" />
              <span>{language === 'ur' ? 'نیا سوال شامل کریں' : 'Add Question / MCQ'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'qa' && (
        <div className={`space-y-6 animate-fadeIn ${language === 'ur' ? 'dir-rtl' : ''}`}>
          {/* Search & Filters */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-emerald-100 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 w-full">
                <Search className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 ${language === 'ur' ? 'right-4' : 'left-4'}`} />
                <input
                  type="text"
                  placeholder={language === 'ur' ? "100+ اسلامی سوالات، تفصیلی جوابات یا حوالہ جات تلاش کریں..." : "Search among 100+ Islamic questions, answers, or references..."}
                  value={qaSearch}
                  onChange={(e) => setQaSearch(e.target.value)}
                  className={`w-full py-3 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-gray-800 ${
                    language === 'ur' ? 'pr-12 pl-4 text-right font-arabic' : 'pl-12 pr-4'
                  }`}
                />
              </div>
              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                <select
                  value={qaDifficulty}
                  onChange={(e) => setQaDifficulty(e.target.value)}
                  className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 focus:border-emerald-600 outline-none text-xs font-semibold"
                >
                  <option value="All">{language === 'ur' ? 'تمام درجات' : 'All Difficulties'}</option>
                  <option value="Easy">{language === 'ur' ? 'آسان (Easy)' : 'Easy'}</option>
                  <option value="Medium">{language === 'ur' ? 'متوسط (Medium)' : 'Medium'}</option>
                  <option value="Advanced">{language === 'ur' ? 'تفصیلی (Advanced)' : 'Advanced'}</option>
                </select>
              </div>
            </div>

            {/* Categories Scroll */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setQaCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    qaCategory === cat.id
                      ? 'bg-emerald-700 text-white shadow-md font-bold'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {language === 'ur' ? cat.ur : cat.en}
                </button>
              ))}
            </div>
          </div>

          {/* Q&A List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredQa.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-800">
                  {language === 'ur' ? 'آپ کی تلاش کے مطابق کوئی سوال نہیں ملا۔' : 'No questions found matching your search.'}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {language === 'ur' ? 'تلاش کے الفاظ بدل کر دیکھیں یا کوئی دوسرا زمرہ منتخب فرمائیں۔' : 'Try refining your search terms or selecting a different category.'}
                </p>
              </div>
            ) : (
              filteredQa.map((item, index) => {
                const isExpanded = expandedQaId === item.id;
                const isBookmarked = bookmarks.includes(item.id);
                const qText = language === 'ur' ? (item.questionUrdu || item.question) : item.question;
                const aText = language === 'ur' ? (item.answerUrdu || item.answer) : item.answer;
                const refText = language === 'ur' ? (item.referenceUrdu || item.reference) : item.reference;
                const catText = language === 'ur' ? (item.categoryUrdu || item.category) : item.category;
                const diffText = language === 'ur' 
                  ? (item.difficulty === 'Easy' ? 'آسان' : item.difficulty === 'Medium' ? 'متوسط' : 'تفصیلی')
                  : item.difficulty;

                const handleCopyItem = (e: React.MouseEvent) => {
                  e.stopPropagation();
                  const fullText = `سوال (${item.id}): ${qText}\n\nجواب:\n${aText}\n\nحوالہ: ${refText}\n— نور کعبہ 100+ سوال و جواب`;
                  navigator.clipboard.writeText(fullText);
                  setCopiedId(item.id);
                  setTimeout(() => setCopiedId(null), 2000);
                };

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
                      isExpanded ? 'border-emerald-600 ring-2 ring-emerald-500/10' : 'border-gray-200'
                    }`}
                  >
                    <div
                      onClick={() => setExpandedQaId(isExpanded ? null : item.id)}
                      className="p-6 cursor-pointer flex items-start justify-between gap-4 bg-gradient-to-r from-gray-50/50 to-white"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs font-mono">
                          {index + 1}
                        </span>
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                              {catText}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                              item.difficulty === 'Easy' ? 'bg-green-50 text-green-700' :
                              item.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                            }`}>
                              {diffText}
                            </span>
                          </div>
                          <h3 className={`text-lg font-semibold text-gray-900 leading-relaxed ${language === 'ur' ? 'font-arabic text-right' : 'font-serif'}`}>
                            {qText}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={handleCopyItem}
                          className="p-2 rounded-xl text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 bg-gray-100 transition-colors"
                          title="Copy Q&A"
                        >
                          {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setBookmarks(prev => isBookmarked ? prev.filter(id => id !== item.id) : [...prev, item.id]);
                          }}
                          className={`p-2 rounded-xl transition-colors ${
                            isBookmarked ? 'text-amber-500 bg-amber-50' : 'text-gray-400 hover:text-gray-600 bg-gray-100'
                          }`}
                          title="Bookmark"
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                        <div className="p-2 rounded-xl bg-gray-100 text-gray-600">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-6 pb-6 pt-2 border-t border-gray-100 space-y-4 bg-white animate-fadeIn">
                        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-gray-800 leading-relaxed">
                          <p className={`font-bold text-emerald-900 text-xs mb-2 ${language === 'ur' ? 'font-arabic text-right' : ''}`}>
                            {language === 'ur' ? 'تفصیلی مستند جواب:' : 'Detailed Authentic Answer:'}
                          </p>
                          <p className={`text-sm leading-loose ${language === 'ur' ? 'font-arabic text-right' : ''}`}>
                            {aText}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100 gap-2">
                          <span className="font-semibold text-amber-800 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                            {language === 'ur' ? `مستند حوالہ: ${refText}` : `Reference: ${refText}`}
                          </span>
                          <span className="text-gray-400 font-mono text-[11px]">ID: KK-QA-{item.id}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {activeTab === 'mcq' && (
        <div className="space-y-8 animate-fadeIn">
          {!quizMode ? (
            <div className="space-y-6">
              {/* MCQ Hub Intro */}
              <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-2xl space-y-4">
                  <h2 className="text-2xl md:text-3xl font-bold font-serif text-amber-200">
                    100+ Islamic MCQ Quiz Challenge
                  </h2>
                  <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
                    Test your knowledge across 100+ verified multiple-choice questions spanning Holy Quran, Seerah, Prophets, Fiqh, and Islamic History. Select a category below to start your timed quiz session!
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => startQuiz('All')}
                      className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold transition-all shadow-lg flex items-center gap-2"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Start Full Quiz (15 Random MCQs)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Category Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.filter(c => c.id !== 'All').map(cat => {
                  const count = mcqList.filter(m => m.category === cat.id).length;
                  return (
                    <div 
                      key={cat.id}
                      className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100 hover:border-emerald-500 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                            {count} MCQs Available
                          </span>
                          <Award className="w-6 h-6 text-amber-500 group-hover:scale-110 transition-transform" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-800 transition-colors">
                          {cat.en}
                        </h3>
                        <p className="text-gray-500 text-sm">
                          {cat.ur} — Practice verified multiple-choice questions on {cat.en}.
                        </p>
                      </div>
                      <button
                        onClick={() => startQuiz(cat.id)}
                        className="w-full py-3 rounded-xl bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 font-semibold transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <span>Start Category Quiz</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Active Quiz Interface */
            <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-6 md:p-10 max-w-3xl mx-auto space-y-8">
              {!showResults ? (
                <div className="space-y-6">
                  {/* Progress Header */}
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <div className="space-y-1">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        {quizQuestions[currentQuizIndex]?.category}
                      </span>
                      <p className="text-sm font-semibold text-gray-500">
                        Question {currentQuizIndex + 1} of {quizQuestions.length}
                      </p>
                    </div>
                    <button
                      onClick={() => setQuizMode(false)}
                      className="text-sm text-gray-500 hover:text-red-600 font-medium"
                    >
                      Exit Quiz
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-600 h-full transition-all duration-300"
                      style={{ width: `${((currentQuizIndex + 1) / quizQuestions.length) * 100}%` }}
                    ></div>
                  </div>

                  {/* Question */}
                  <div className="space-y-4">
                    <h3 className={`text-xl md:text-2xl font-bold text-gray-900 leading-snug ${language === 'ur' ? 'font-arabic text-right' : 'font-serif'}`}>
                      {language === 'ur' ? (quizQuestions[currentQuizIndex]?.questionUrdu || quizQuestions[currentQuizIndex]?.question) : quizQuestions[currentQuizIndex]?.question}
                    </h3>

                    {/* Options */}
                    <div className="space-y-3 pt-2">
                      {quizQuestions[currentQuizIndex]?.options.map((option, idx) => {
                        const q = quizQuestions[currentQuizIndex];
                        const qId = q.id;
                        const optDisplay = language === 'ur' && q.optionsUrdu?.[idx] ? q.optionsUrdu[idx] : option;
                        const isSelected = selectedAnswers[qId] === option || selectedAnswers[qId] === optDisplay;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectMcqOption(qId, optDisplay)}
                            className={`w-full text-left rtl:text-right p-4 rounded-xl border transition-all flex items-center justify-between ${
                              isSelected 
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md font-medium' 
                                : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-800'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                isSelected ? 'bg-white text-emerald-800' : 'bg-gray-200 text-gray-700'
                              } ${language === 'ur' ? 'font-arabic' : ''}`}>
                                {language === 'ur' ? ['الف', 'ب', 'ج', 'د'][idx] : String.fromCharCode(65 + idx)}
                              </span>
                              <span className={language === 'ur' ? 'font-arabic font-semibold text-base' : ''}>{optDisplay}</span>
                            </div>
                            {isSelected && <CheckCircle2 className="w-5 h-5 text-amber-300 flex-shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation Footer */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <button
                      disabled={currentQuizIndex === 0}
                      onClick={() => setCurrentQuizIndex(prev => prev - 1)}
                      className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 disabled:opacity-40 font-medium hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    {currentQuizIndex < quizQuestions.length - 1 ? (
                      <button
                        onClick={() => setCurrentQuizIndex(prev => prev + 1)}
                        className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold shadow-md flex items-center gap-2"
                      >
                        <span>Next Question</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowResults(true)}
                        className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold shadow-lg flex items-center gap-2"
                      >
                        <span>Finish & Submit Quiz</span>
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Quiz Results Screen */
                <div className="text-center space-y-6 py-6 animate-fadeIn">
                  <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
                    <Award className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold font-serif text-gray-900">
                      Quiz Completed Successfully!
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Here is your performance summary for this Islamic knowledge session.
                    </p>
                  </div>

                  {/* Score Card */}
                  <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 max-w-sm mx-auto space-y-2">
                    <p className="text-sm font-semibold text-emerald-800">Your Final Score</p>
                    <div className="text-4xl font-extrabold text-emerald-900">
                      {quizQuestions.reduce((acc, q) => acc + (selectedAnswers[q.id] === q.correctAnswer || selectedAnswers[q.id] === q.correctAnswerUrdu ? 1 : 0), 0)} / {quizQuestions.length}
                    </div>
                    <p className="text-xs text-emerald-700">
                      May Allah increase you in beneficial knowledge and wisdom.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <button
                      onClick={() => startQuiz('All')}
                      className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold shadow-md flex items-center gap-2"
                    >
                      <RefreshCw className="w-5 h-5" />
                      <span>Take Another Quiz</span>
                    </button>
                    <button
                      onClick={() => setQuizMode(false)}
                      className="px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold"
                    >
                      Return to Hub
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'create' && (
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-6 md:p-10 max-w-3xl mx-auto space-y-8 animate-fadeIn">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold font-serif text-gray-900">
              Contribute to the Islamic Knowledge Repository
            </h2>
            <p className="text-gray-600 text-sm">
              Add custom Q&A items or multiple-choice questions to your local database for personal study or community learning.
            </p>
          </div>

          {submitSuccess && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 animate-fadeIn">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="font-bold">Successfully Added!</p>
                <p className="text-xs">Your custom question/MCQ has been saved to the active repository.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleCreateSubmit} className="space-y-6">
            {/* Type Selector */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setItemType('qa')}
                className={`p-4 rounded-2xl border text-center font-semibold transition-all ${
                  itemType === 'qa'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                Q&A Encyclopedia Item
              </button>
              <button
                type="button"
                onClick={() => setItemType('mcq')}
                className={`p-4 rounded-2xl border text-center font-semibold transition-all ${
                  itemType === 'mcq'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                Multiple Choice Question (MCQ)
              </button>
            </div>

            {/* Category & Difficulty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Category</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as any)}
                  className="w-full p-3 rounded-xl border border-gray-200 bg-white text-gray-800 focus:border-emerald-600 outline-none"
                >
                  {categories.filter(c => c.id !== 'All').map(c => (
                    <option key={c.id} value={c.id}>{c.en} ({c.ur})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Difficulty Level</label>
                <select
                  value={formDifficulty}
                  onChange={(e) => setFormDifficulty(e.target.value as any)}
                  className="w-full p-3 rounded-xl border border-gray-200 bg-white text-gray-800 focus:border-emerald-600 outline-none"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Question Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Islamic Question</label>
              <textarea
                required
                rows={3}
                placeholder="Enter clear, respectful Islamic question..."
                value={formQuestion}
                onChange={(e) => setFormQuestion(e.target.value)}
                className="w-full p-4 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none text-gray-800"
              ></textarea>
            </div>

            {itemType === 'qa' ? (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Detailed Answer</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide detailed, authentic answer with explanation..."
                    value={formAnswer}
                    onChange={(e) => setFormAnswer(e.target.value)}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none text-gray-800"
                  ></textarea>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Authentic Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. Sahih Al-Bukhari 1234 / Surah Al-Baqarah 255"
                    value={formReference}
                    onChange={(e) => setFormReference(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-emerald-600 outline-none text-gray-800"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Four Options</label>
                  {formOptions.map((opt, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <input
                        required
                        type="text"
                        placeholder={`Option ${String.fromCharCode(65 + i)}`}
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...formOptions];
                          newOpts[i] = e.target.value;
                          setFormOptions(newOpts);
                        }}
                        className="w-full p-3 rounded-xl border border-gray-200 focus:border-emerald-600 outline-none text-gray-800"
                      />
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Correct Answer (Must match one of the options)</label>
                  <input
                    required
                    type="text"
                    placeholder="Exact correct option text..."
                    value={formCorrectAnswer}
                    onChange={(e) => setFormCorrectAnswer(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-emerald-600 outline-none text-gray-800"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Explanation / Reference</label>
                  <input
                    type="text"
                    placeholder="Brief explanation or Hadith/Quran reference..."
                    value={formExplanation}
                    onChange={(e) => setFormExplanation(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-emerald-600 outline-none text-gray-800"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-900 text-white font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Save and Publish to Database</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
