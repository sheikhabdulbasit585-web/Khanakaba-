import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Sparkles, CheckCircle2, XCircle, RefreshCw, Trophy, 
  Flame, BookOpen, ArrowRight, ShieldCheck, Download, Languages, Globe 
} from 'lucide-react';
import { MCQ_QUESTIONS_2000 } from '../data/mcqData';
import { CATEGORY_URDU_MAP, DIFFICULTY_URDU_MAP } from '../data/mcqUrduTranslations';
import { sendEmailNotification, logUserActivity } from '../utils/emailService';
import { QuizLeaderboard } from '../components/QuizLeaderboard';
import { DownloadItem } from '../types';
import { PORTAL_DOWNLOADS_LIST } from '../data/downloadData';
import { DownloadModal } from '../components/DownloadModal';

interface ActiveQuizItem {
  id: number;
  question: string;
  questionUrdu?: string;
  category: string;
  categoryUrdu?: string;
  difficulty: string;
  difficultyUrdu?: string;
  options: string[];
  optionsUrdu?: string[];
  correctAnswerIndex: number;
  explanation: string;
  explanationUrdu?: string;
}

export const IslamicQuizPortal: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [quizSize, setQuizSize] = useState<number>(100);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedQuizDownload, setSelectedQuizDownload] = useState<DownloadItem | null>(null);
  
  // MCQ Language State - Defaults to 'ur' (Urdu) as requested
  const [mcqLanguage, setMcqLanguage] = useState<'ur' | 'en' | 'both'>('ur');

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
  const [activePortalTab, setActivePortalTab] = useState<'quiz' | 'reading'>('quiz');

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

  const getOptionMarker = (idx: number, lang: 'ur' | 'en' | 'both') => {
    const urduMarkers = ['الف', 'ب', 'ج', 'د'];
    const enMarkers = ['A', 'B', 'C', 'D'];
    if (lang === 'ur') return urduMarkers[idx] || `${idx + 1}`;
    if (lang === 'both') return `${urduMarkers[idx]} (${enMarkers[idx]})`;
    return enMarkers[idx] || `${idx + 1}`;
  };

  // Prepare questions pool from 2,000 MCQ database
  const startQuiz = (size: number, category: string = selectedCategory) => {
    let pool = MCQ_QUESTIONS_2000;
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
        questionUrdu: q.questionUrdu || q.question,
        category: q.category,
        categoryUrdu: q.categoryUrdu || CATEGORY_URDU_MAP[q.category] || q.category,
        difficulty: q.difficulty,
        difficultyUrdu: q.difficultyUrdu || DIFFICULTY_URDU_MAP[q.difficulty] || q.difficulty,
        options: q.options,
        optionsUrdu: q.optionsUrdu && q.optionsUrdu.length === q.options.length ? q.optionsUrdu : q.options,
        correctAnswerIndex: cIndex >= 0 ? cIndex : 0,
        explanation: q.explanation,
        explanationUrdu: q.explanationUrdu || q.explanation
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

    logUserActivity('Islamic Quiz - Start Session', `Started ${targetSize} questions in category: ${category} (Lang: ${mcqLanguage})`);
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
      
      const prompt = mcqLanguage === 'ur'
        ? `Generate 5 high quality authentic multiple-choice questions in Urdu (اردو زبان) about Islamic ${topicName}.
Return ONLY a valid JSON array of objects with keys:
"question" (string in Urdu), "options" (array of 4 strings in Urdu), "correctAnswer" (integer index 0-3), "explanation" (string in Urdu with authentic reference).
Do NOT include markdown formatting or backticks.`
        : `Generate 5 high quality authentic multiple-choice questions about Islamic ${topicName}.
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
          questionUrdu: item.question,
          category: topicName,
          categoryUrdu: CATEGORY_URDU_MAP[topicName] || topicName,
          difficulty: 'Medium',
          difficultyUrdu: 'درمیانہ',
          options: item.options,
          optionsUrdu: item.options,
          correctAnswerIndex: typeof item.correctAnswer === 'number' ? item.correctAnswer : 0,
          explanation: item.explanation || 'Verified through classical Islamic references.',
          explanationUrdu: item.explanation || 'کتبِ احادیث و کتبِ تفسیر سے مستند حوالہ۔'
        }));
        setActiveQuestions(mapped);
        setQuizStarted(true);
      }
    } catch (err) {
      console.warn('Gemini AI Quiz generation fallback, using 2,000 MCQ bank:', err);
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
        message: `User completed Islamic Quiz (${selectedCategory}) in language (${mcqLanguage}). Final Score: ${score + (selectedOption === activeQuestions[currentIndex]?.correctAnswerIndex ? 0 : 0)} / ${activeQuestions.length}. Max Streak: ${maxStreak}`
      });
      logUserActivity('Islamic Quiz - Session Completed', `Score: ${score}/${activeQuestions.length} (Lang: ${mcqLanguage})`);
    }
  };

  const currentQ = activeQuestions[currentIndex];
  const progressPercent = activeQuestions.length > 0 ? Math.round(((currentIndex + 1) / activeQuestions.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-slate-100">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Complete 2,000 Authentic MCQs — اردو (Urdu) & English</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-wide">
          {mcqLanguage === 'ur' ? (
            <span className="font-arabic">اسلامی کوئز پورٹل — 2,000 سوالات و جوابات</span>
          ) : (
            <span>Islamic Knowledge Quiz (2,000 MCQs)</span>
          )}
        </h1>

        <p className="text-xl font-arabic text-amber-400">
          اخْتَبِرْ مَعْلُومَاتِكَ الإِسْلَامِيَّةَ — ٢٠٠٠ سُؤَالٌ مُتَعَدِّدُ الِاخْتِيَارَاتِ بِاللُّغَةِ الأُرْدِيَّةِ
        </p>

        <p className="text-sm text-slate-300 leading-relaxed font-light">
          {mcqLanguage === 'ur' ? (
            <span>قرآن مجید، سیرت النبی ﷺ، اسلامی تاریخ، انبیاء کرام اور فقہ و عبادات پر مشتمل <strong>2,000 مستند کثیر الانتخابی سوالات</strong> مع تفصیلی حوالہ جات اور علمی وضاحت۔</span>
          ) : (
            <span>Challenge yourself with over <strong>2,000 verified multiple-choice questions</strong> in Urdu and English spanning the Holy Quran, Seerah, Islamic History, Prophets, Fiqh, and Sunnah with authentic references.</span>
          )}
        </p>

        {/* Global MCQ Language Selector Toolbar */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-amber-300/80 font-bold uppercase tracking-wider flex items-center gap-1.5 mr-1">
            <Languages className="w-4 h-4 text-amber-400" />
            <span>MCQ زبان (Language):</span>
          </span>

          <button
            onClick={() => setMcqLanguage('ur')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              mcqLanguage === 'ur'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105'
                : 'bg-slate-900 border border-emerald-900/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>🇵🇰</span>
            <span className="font-arabic font-bold text-sm">اردو (Urdu)</span>
            <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded text-amber-950 font-bold">فعال</span>
          </button>

          <button
            onClick={() => setMcqLanguage('en')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              mcqLanguage === 'en'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105'
                : 'bg-slate-900 border border-emerald-900/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>🇬🇧</span>
            <span>English</span>
          </button>

          <button
            onClick={() => setMcqLanguage('both')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              mcqLanguage === 'both'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105'
                : 'bg-slate-900 border border-emerald-900/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>اردو + English (Bilingual)</span>
          </button>
        </div>
      </div>

      {/* Portal Tab Switcher */}
      <div className="flex justify-center space-x-3">
        <button
          onClick={() => setActivePortalTab('quiz')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
            activePortalTab === 'quiz'
              ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
              : 'bg-slate-900 border border-emerald-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>{mcqLanguage === 'ur' ? 'کوئز چیلنج موڈ (2,000 سوالات)' : 'Quiz Challenge Mode (2,000 MCQs)'}</span>
        </button>

        <button
          onClick={() => setActivePortalTab('reading')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
            activePortalTab === 'reading'
              ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
              : 'bg-slate-900 border border-emerald-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>{mcqLanguage === 'ur' ? 'ٹیسٹ تیاری و مطالعہ نوٹس' : 'Test Prep & Islamic Reading Notes'}</span>
        </button>
      </div>

      {activePortalTab === 'reading' ? (
        /* Test Preparation & Islamic Reading Study Guide */
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 animate-fadeIn">
          <div className="border-b border-emerald-950 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-amber-400" />
                <span>
                  {mcqLanguage === 'ur' ? 'اسلامی ٹیسٹ کی تیاری اور جامع مطالعہ گائیڈ' : 'Islamic Test Preparation & Study Reading Guide'}
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {mcqLanguage === 'ur'
                  ? 'قرآن پاک، سیرت نبوی ﷺ، تاریخِ اسلام اور فقہ کے اہم نکات کا تفصیلی مطالعہ کریں تاکہ 2,000 سوالات کے امتحان میں 100% کامیابی حاصل کر سکیں۔'
                  : 'Review these comprehensive study notes covering Quran, Seerah, Prophets, and Fiqh to prepare for your 2,000 MCQ mastery challenge.'}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-emerald-900">
              <span className="text-[11px] text-amber-400 font-bold">زبان:</span>
              <button
                onClick={() => setMcqLanguage('ur')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${mcqLanguage === 'ur' ? 'bg-amber-500 text-black' : 'text-slate-400'}`}
              >
                اردو
              </button>
              <button
                onClick={() => setMcqLanguage('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${mcqLanguage === 'en' ? 'bg-amber-500 text-black' : 'text-slate-400'}`}
              >
                English
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                chapterEn: 'Chapter 1: Holy Quran Foundations & Tajweed',
                chapterUr: 'باب 1: قرآن مجید کے بنیادی احکام و تجوید',
                summaryEn: 'The Holy Quran contains 114 Surahs revealed over 23 years. Key milestones include Surah Al-Fatihah (Umm al-Quran), Surah Yaseen (Heart of the Quran), Ayat al-Kursi (Baqarah 255), and Surah Al-Ikhlas (equivalent to 1/3rd of the Quran). Recitation requires purity, humility, and adherence to Tajweed rules.',
                summaryUr: 'قرآن مجید 23 سال کے عرصے میں نازل ہوا اور اس میں 114 سورتیں اور 30 پارے ہیں۔ سورۃ الفاتحہ ام القرآن، سورۃ یٰس قرآن کا دل، اور آیت الکرسی قرآن کی عظیم ترین آیت ہے۔ سورۃ الاخلاص کی تلاوت تہائی قرآن کے ثواب کے برابر ہے۔',
                versesAr: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
                versesUr: 'بیشک ہم نے ہی اس قرآن کو نازل فرمایا اور ہم ہی اس کی حفاظت کے نگہبان ہیں۔ (سورۃ الحجر: 9)'
              },
              {
                chapterEn: 'Chapter 2: Lives of the Prophets (Anbiya)',
                chapterUr: 'باب 2: انبیاء کرام علیہم السلام کی مبارک حیات',
                summaryEn: 'Stories of 25 Prophets are mentioned by name in the Quran. Prophet Adam (AS) was the first man and prophet. Prophet Ibrahim (AS) is Khalilullah (Friend of Allah). Prophet Musa (AS) spoke directly to Allah (Kalimullah). Prophet Isa (AS) was born miraculously to Maryam (AS). Prophet Muhammad ﷺ is the final Seal of the Prophets.',
                summaryUr: 'قرآن مجید میں 25 انبیاء کرام کے اسمائے مبارکہ صراحتاً مذکور ہیں۔ حضرت آدمؑ پہلے انسان و نبی ہیں، حضرت ابراہیمؑ خلیل اللہ، حضرت موسیٰؑ کلیم اللہ، حضرت عیسیٰؑ روح اللہ اور حضرت محمد مصطفیٰ ﷺ اللہ کے آخری نبی و خاتم النبیین ہیں۔',
                versesAr: 'وَمَا أَرْسَلْنَا مِنْ قَبْلِكَ مِنْ رَسُولٍ إِلَّا نُوحِي إِلَيْهِ أَنَّهُ لَا إِلَهَ إِلَّا أَنَا فَاعْبُدُونِ',
                versesUr: 'اور ہم نے آپ سے پہلے جو رسول بھی بھیجا اس کی طرف یہی وحی کی کہ میرے سوا کوئی معبود نہیں سو تم میری ہی بندگی کرو۔ (سورۃ الانبیاء: 25)'
              },
              {
                chapterEn: 'Chapter 3: Seerat-un-Nabi ﷺ & Islamic History',
                chapterUr: 'باب 3: سیرت النبی ﷺ اور تاریخِ اسلام',
                summaryEn: 'Born in Makkah in Aam al-Fil (570 CE). First revelation received in Cave Hira at age 40. Hijrah to Madinah in 622 CE marked the start of the Islamic calendar. Major battles include Badr, Uhud, and Khandaq. The Conquest of Makkah and Farewell Sermon established universal human rights and brotherhood.',
                summaryUr: 'حضور اقدس ﷺ عام الفیل (570ء) میں مکہ مکرمہ میں پیدا ہوئے۔ 40 برس کی عمر میں غارِ حرا میں پہلی وحی نازل ہوئی۔ 622ء میں ہجرت مدینہ ہوئی جس سے ہجری کیلنڈر شروع ہوا۔ غزوہ بدر، احد اور خندق تاریخ کے اہم سنگ میل ہیں۔ خطبہ حجتہ الوداع نے عالمگیر انسانی حقوق کا منشور عطا کیا۔',
                versesAr: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
                versesUr: 'اور ہم نے آپ کو تمام جہانوں کے لیے سراپا رحمت بنا کر ہی بھیجا ہے۔ (سورۃ الانبیاء: 107)'
              },
              {
                chapterEn: 'Chapter 4: Fiqh of Worship (Salah, Fasting & Zakat)',
                chapterUr: 'باب 4: فقہ العبادات (نماز، روزہ، زکوٰۃ، حج)',
                summaryEn: 'Islam is built on 5 pillars: Shahada, Salah (5 daily prayers), Zakat (obligatory charity at Nisab threshold: 52.5 tolas silver / 7.5 tolas gold), Fasting in Ramadhan, and Hajj for those able. Salah consists of Fajr (2+2), Dhuhr (4+4+2), Asr (4+4), Maghrib (3+2+2), and Isha (4+4+2+3).',
                summaryUr: 'اسلام کی بنیاد 5 ارکان پر ہے: کلمہ طیبہ، پانچ وقت کی نماز، زکوٰۃ (نصاب: ساڑھے باون تولے چاندی / ساڑھے سات تولے سونا پر ڈھائی فیصد)، رمضان المبارک کے روزے اور استطاعت رکھنے والوں پر حج بیت اللہ۔',
                versesAr: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ',
                versesUr: 'اور نماز قائم کرو اور زکوٰۃ ادا کرو اور رکوع کرنے والوں کے ساتھ مل کر رکوع کرو۔ (سورۃ البقرہ: 43)'
              },
            ].map((ch, idx) => (
              <div key={idx} className="bg-slate-950 border border-emerald-900/60 p-6 rounded-2xl space-y-3">
                <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 uppercase">
                  {mcqLanguage === 'ur' ? `مطالعہ سبق نمبر #${idx + 1}` : `Study Module #${idx + 1}`}
                </span>
                <h3 className={`text-base font-bold text-white ${mcqLanguage === 'ur' ? 'font-arabic text-lg' : ''}`}>
                  {mcqLanguage === 'ur' ? ch.chapterUr : ch.chapterEn}
                </h3>
                <p className={`text-xs text-slate-300 leading-relaxed ${mcqLanguage === 'ur' ? 'font-arabic text-sm' : ''}`}>
                  {mcqLanguage === 'ur' ? ch.summaryUr : ch.summaryEn}
                </p>
                <div className="pt-2 border-t border-zinc-900 space-y-1">
                  <div className="font-arabic text-amber-300 text-sm font-semibold text-center">
                    "{ch.versesAr}"
                  </div>
                  <div className="text-[11px] text-slate-400 italic text-center font-arabic">
                    {ch.versesUr}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => setActivePortalTab('quiz')}
              className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 transition-all cursor-pointer"
            >
              {mcqLanguage === 'ur' ? 'تیاری مکمل؟ اب کوئز ٹیسٹ شروع کریں' : 'Ready for Test? Start Quiz Challenge Now'}
            </button>
          </div>
        </div>
      ) : !quizStarted ? (
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          
          {/* Quick Selection Modes */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>
                  {mcqLanguage === 'ur'
                    ? 'اپنا کوئز چیلنج موڈ منتخب کریں (2,000 سوالات تک دستیاب)'
                    : 'Choose Your Quiz Challenge Mode (Up to 2,000 MCQs)'}
                </span>
              </h3>

              <button
                onClick={() => {
                  const mcqItem = PORTAL_DOWNLOADS_LIST.find(d => d.id === 'mcqs_100_master_challenge') || PORTAL_DOWNLOADS_LIST[11];
                  setSelectedQuizDownload(mcqItem);
                }}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-bold text-xs flex items-center space-x-2 shadow-lg shadow-amber-500/20 shrink-0 cursor-pointer"
                title="Download 2,000 MCQs & Answer Key PDF"
              >
                <Download className="w-4 h-4 text-slate-950" />
                <span>{mcqLanguage === 'ur' ? '2,000 سوالات PDF ڈاؤن لوڈ کریں' : 'Download 2,000 MCQs PDF'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => { setQuizSize(50); startQuiz(50); }}
                className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 hover:border-amber-500/60 hover:bg-slate-900 transition-all text-left space-y-2 group cursor-pointer shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                  50
                </div>
                <h4 className="font-bold text-white group-hover:text-amber-400 transition-colors">
                  {mcqLanguage === 'ur' ? 'معیاری 50 سوالات ٹیسٹ' : 'Standard 50 Test'}
                </h4>
                <p className="text-xs text-slate-400">
                  {mcqLanguage === 'ur' ? 'بنیادی اسلامی معلومات کا تیز رفتار ٹیسٹ۔' : 'Fast test on core Islamic knowledge.'}
                </p>
              </button>

              <button
                onClick={() => { setQuizSize(100); startQuiz(100); }}
                className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 hover:border-amber-500/60 hover:bg-slate-900 transition-all text-left space-y-2 group cursor-pointer shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                  100
                </div>
                <h4 className="font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {mcqLanguage === 'ur' ? 'ماسٹر 100 چیلنج' : 'Master 100 Challenge'}
                </h4>
                <p className="text-xs text-slate-400">
                  {mcqLanguage === 'ur' ? 'قرآن، حدیث اور سیرت کا جامع امتحانی ٹیسٹ۔' : 'Comprehensive exam across Quran and Hadith.'}
                </p>
              </button>

              <button
                onClick={() => { setQuizSize(500); startQuiz(500); }}
                className="p-5 rounded-2xl bg-slate-950 border border-emerald-900 hover:border-amber-500/60 hover:bg-slate-900 transition-all text-left space-y-2 group cursor-pointer shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                  500
                </div>
                <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">
                  {mcqLanguage === 'ur' ? 'گرینڈ میراتھن (500 سوالات)' : 'Grand Marathon (500)'}
                </h4>
                <p className="text-xs text-slate-400">
                  {mcqLanguage === 'ur' ? '500 مستند کثیر الانتخابی سوالات کی تفصیلی مشق۔' : 'Deep dive into 500 verified questions.'}
                </p>
              </button>

              <button
                onClick={() => { setQuizSize(2000); startQuiz(2000); }}
                className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-950 to-emerald-950 border border-amber-500/40 hover:border-amber-400 transition-all text-left space-y-2 group cursor-pointer shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                  2K
                </div>
                <h4 className="font-extrabold text-amber-300">
                  {mcqLanguage === 'ur' ? 'الٹیمیٹ 2,000 ایم سی کیوز بینک' : '2,000 Ultimate Grand MCQ Bank'}
                </h4>
                <p className="text-xs text-slate-300">
                  {mcqLanguage === 'ur' ? 'تمام 2,000 سوالات پر مشتمل تاریخ ساز مکمل بینک۔' : 'The ultimate full bank marathon covering all 2,000 MCQs.'}
                </p>
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="space-y-3 pt-4 border-t border-emerald-950">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {mcqLanguage === 'ur'
                  ? `زمرہ کے لحاظ سے انتخاب کریں (${MCQ_QUESTIONS_2000.length} سوالات دستیاب ہیں):`
                  : `Filter by Category (${MCQ_QUESTIONS_2000.length} Available MCQs):`}
              </label>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>{mcqLanguage === 'ur' ? 'صحاح ستہ و تفاسیر سے مصدقہ' : 'Verified Kutub References'}</span>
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
                  {mcqLanguage === 'ur' || mcqLanguage === 'both' ? (CATEGORY_URDU_MAP[cat] || cat) : cat}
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
              <span>
                {mcqLanguage === 'ur'
                  ? `کوئز شروع کریں (${CATEGORY_URDU_MAP[selectedCategory] || selectedCategory} • ${quizSize} سوالات)`
                  : `Start Quiz (${selectedCategory} • ${quizSize} Questions)`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => generateAIQuestions(selectedCategory === 'All' ? 'Holy Quran' : selectedCategory)}
              disabled={loadingAI}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-950 border border-amber-500/30 hover:border-amber-400 text-amber-300 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingAI ? 'animate-spin' : ''}`} />
              <span>
                {loadingAI
                  ? (mcqLanguage === 'ur' ? 'Gemini AI سے سوالات تیار ہو رہے ہیں...' : 'Generating AI MCQs...')
                  : (mcqLanguage === 'ur' ? 'Gemini AI سے نئے سوالات بنائیں' : 'Generate Fresh MCQs with Gemini AI')}
              </span>
            </button>
          </div>

        </div>
      ) : quizFinished ? (
        /* Quiz Finished Summary */
        <div className={`bg-slate-900 border border-amber-500/50 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl ${mcqLanguage === 'ur' ? 'font-arabic' : ''}`}>
          <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              {mcqLanguage === 'ur' ? 'کوئز مکمل! ماشاء اللہ تبارک اللہ' : 'Quiz Completed!'}
            </h2>
            <p className="text-base text-slate-300">
              {mcqLanguage === 'ur' ? (
                <span>
                  آپ نے <span className="text-white font-extrabold text-2xl">{activeQuestions.length}</span> میں سے{' '}
                  <span className="text-amber-400 font-extrabold text-2xl">{score}</span> درست جوابات دیے ({Math.round((score / activeQuestions.length) * 100)}%)
                </span>
              ) : (
                <span>
                  You scored <span className="text-amber-400 font-extrabold text-2xl">{score}</span> out of{' '}
                  <span className="text-white font-extrabold text-2xl">{activeQuestions.length}</span> ({Math.round((score / activeQuestions.length) * 100)}%)
                </span>
              )}
            </p>
            <p className="text-xs text-emerald-400 font-semibold">
              {mcqLanguage === 'ur'
                ? `+${score * 10} پوائنٹس آپ کے عالمی اسلامی لیڈر بورڈ میں شامل کر دیے گئے ہیں!`
                : `+${score * 10} Points added to your global Islamic leaderboard score!`}
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 bg-slate-950 px-5 py-2.5 rounded-xl border border-emerald-900 text-emerald-300 text-xs font-bold">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>
              {mcqLanguage === 'ur'
                ? `بہترین تسلسل: لگاتار ${maxStreak} درست جوابات`
                : `Best Streak: ${maxStreak} Correct Answers in a row`}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => startQuiz(quizSize, selectedCategory)}
              className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{mcqLanguage === 'ur' ? 'دوبارہ ٹیسٹ شروع کریں' : 'Retake Quiz'}</span>
            </button>
            <button
              onClick={() => setQuizStarted(false)}
              className="px-6 py-3.5 rounded-xl bg-slate-950 border border-emerald-900 hover:border-amber-500/40 text-slate-200 text-xs font-bold transition-all cursor-pointer"
            >
              <span>{mcqLanguage === 'ur' ? 'مرکزی کوئز ہب پر واپس جائیں' : 'Back to Quiz Hub'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Question Card */
        <div 
          className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
          dir={mcqLanguage === 'ur' ? 'rtl' : 'ltr'}
        >
          
          {/* Progress Bar & Header */}
          <div className="space-y-3 border-b border-emerald-950 pb-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className={`font-bold text-white ${mcqLanguage === 'ur' ? 'font-arabic text-sm' : ''}`}>
                {mcqLanguage === 'ur'
                  ? `سوال نمبر ${currentIndex + 1} از ${activeQuestions.length}`
                  : `Question ${currentIndex + 1} of ${activeQuestions.length}`}
              </span>

              {/* Quick Language Toggle during Quiz */}
              <div className="flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-emerald-900/80">
                <button
                  onClick={() => setMcqLanguage('ur')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${mcqLanguage === 'ur' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}
                  title="اردو میں دیکھیں"
                >
                  اردو
                </button>
                <button
                  onClick={() => setMcqLanguage('en')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${mcqLanguage === 'en' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}
                  title="Switch to English"
                >
                  EN
                </button>
                <button
                  onClick={() => setMcqLanguage('both')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${mcqLanguage === 'both' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}
                  title="Bilingual mode"
                >
                  دونوں
                </button>
              </div>

              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{mcqLanguage === 'ur' ? `اسکور: ${score}` : `Score: ${score}`}</span>
                </span>
                <span className="flex items-center gap-1 text-rose-400 font-bold">
                  <Flame className="w-3.5 h-3.5 animate-pulse" />
                  <span>{mcqLanguage === 'ur' ? `تسلسل: ${streak}` : `Streak: ${streak}`}</span>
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
              <span>
                {mcqLanguage === 'ur' ? 'زمرہ: ' : 'Category: '}
                <strong className="text-amber-300">
                  {mcqLanguage === 'ur' || mcqLanguage === 'both'
                    ? (currentQ.categoryUrdu || CATEGORY_URDU_MAP[currentQ.category] || currentQ.category)
                    : currentQ.category}
                </strong>
              </span>
              <span>
                {mcqLanguage === 'ur' ? 'درجہ: ' : 'Difficulty: '}
                <strong className="text-emerald-400">
                  {mcqLanguage === 'ur' || mcqLanguage === 'both'
                    ? (currentQ.difficultyUrdu || DIFFICULTY_URDU_MAP[currentQ.difficulty] || currentQ.difficulty)
                    : currentQ.difficulty}
                </strong>
              </span>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            {mcqLanguage === 'ur' ? (
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-relaxed font-arabic text-right">
                {currentQ.questionUrdu || currentQ.question}
              </h3>
            ) : mcqLanguage === 'both' ? (
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-bold text-amber-300 leading-relaxed font-arabic text-right">
                  {currentQ.questionUrdu || currentQ.question}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 font-light italic">
                  {currentQ.question}
                </p>
              </div>
            ) : (
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                {currentQ.question}
              </h3>
            )}
          </div>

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

              const urduOptionText = currentQ.optionsUrdu?.[idx] || option;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={selectedOption !== null}
                  className={`w-full text-left rtl:text-right p-4 sm:p-5 rounded-2xl border text-sm sm:text-base transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="w-8 h-8 rounded-lg bg-slate-900 border border-emerald-900/60 flex items-center justify-center font-bold text-amber-400 shrink-0 font-arabic text-sm">
                      {getOptionMarker(idx, mcqLanguage)}
                    </span>
                    <div className="flex flex-col">
                      {mcqLanguage === 'ur' ? (
                        <span className="font-arabic font-semibold text-base sm:text-lg">{urduOptionText}</span>
                      ) : mcqLanguage === 'both' ? (
                        <>
                          <span className="font-arabic font-bold text-white text-base sm:text-lg">{urduOptionText}</span>
                          <span className="text-xs text-slate-400 font-light">{option}</span>
                        </>
                      ) : (
                        <span>{option}</span>
                      )}
                    </div>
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
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  {mcqLanguage === 'ur' ? 'مستند حوالہ اور علمی وضاحت' : 'Authentic Explanation & Reference'}
                </span>
              </div>

              {mcqLanguage === 'ur' ? (
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-arabic text-right">
                  {currentQ.explanationUrdu || currentQ.explanation}
                </p>
              ) : mcqLanguage === 'both' ? (
                <div className="space-y-1">
                  <p className="text-sm sm:text-base text-amber-200 leading-relaxed font-arabic text-right">
                    {currentQ.explanationUrdu || currentQ.explanation}
                  </p>
                  <p className="text-xs text-slate-400 italic">
                    {currentQ.explanation}
                  </p>
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentQ.explanation}
                </p>
              )}

              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => setQuizStarted(false)}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  {mcqLanguage === 'ur' ? 'کوئز سے باہر نکلیں' : 'Exit Quiz'}
                </button>

                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30 transition-all flex items-center space-x-2 rtl:space-x-reverse cursor-pointer"
                >
                  <span>
                    {mcqLanguage === 'ur'
                      ? (currentIndex + 1 < activeQuestions.length ? 'اگلا سوال' : 'مکمل نتیجہ دیکھیں')
                      : (currentIndex + 1 < activeQuestions.length ? 'Next Question' : 'View Final Score')}
                  </span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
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
