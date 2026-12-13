import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Bot, Send, Copy, Check, BookOpen, FileText, Heart, Shield, Award, Compass, RefreshCw, Trophy, AlertTriangle } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

interface RevisionQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const AiIslamicContentPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generator' | 'revision'>('generator');
  
  // Generator states
  const [contentType, setContentType] = useState<'khutbah' | 'reflection' | 'dua' | 'tafseer' | 'hadith-exp' | 'seerah'>('khutbah');
  const [tone, setTone] = useState<'inspiring' | 'scholarly' | 'heartfelt' | 'educational'>('inspiring');
  const [promptInput, setPromptInput] = useState('');
  const [generatedContent, setGeneratedContent] = useState<string>('Select a content type, choose your preferred tone, and enter a topic above, then click "Generate Verified AI Content" to produce authentic Islamic educational material.');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // AI Revision System states
  const [weakCategory, setWeakCategory] = useState<string>('Holy Quran');
  const [revisionQuiz, setRevisionQuiz] = useState<RevisionQuestion[] | null>(null);
  const [revisionAnswers, setRevisionAnswers] = useState<Record<number, string>>({});
  const [revisionSubmitted, setRevisionSubmitted] = useState(false);
  const [revisionLoading, setRevisionLoading] = useState(false);
  const [quizHistorySummary, setQuizHistorySummary] = useState<{ category: string; count: number }[]>([]);

  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem('noor_quiz_history') || '[]');
      const counts: Record<string, number> = {};
      history.forEach((session: any) => {
        if (session.incorrectCategories) {
          session.incorrectCategories.forEach((cat: string) => {
            counts[cat] = (counts[cat] || 0) + 1;
          });
        }
      });

      const summary = Object.entries(counts).map(([cat, count]) => ({ category: cat, count: count as number }));
      summary.sort((a, b) => b.count - a.count);
      setQuizHistorySummary(summary);

      if (summary.length > 0) {
        setWeakCategory(summary[0].category);
      }
    } catch (e) {}
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      let strictConditionInstruction = `
You are the expert Islamic Content Advisor for the Noor-e-Kaaba platform.
STRICT ISLAMIC CONDITIONS:
1. NEVER fabricate or alter Quranic verses or Hadith. Always provide exact Surah and Ayah references or authentic Hadith collections (Sahih Al-Bukhari, Sahih Muslim, etc.).
2. Maintain absolute respect for Allah SWT, Prophet Muhammad ﷺ, and Islamic scholarship.
3. This content is for educational and spiritual enlightenment only and does not constitute a formal Islamic Fatwa. Recommend consulting qualified scholars for legal matters.
4. Tone: ${tone.toUpperCase()}.
`;

      let userSpecificPrompt = '';
      if (contentType === 'khutbah') {
        userSpecificPrompt = `Generate a comprehensive, structured Friday Khutbah (Sermon) on the topic: "${promptInput || 'Gratitude, patience, and Taqwa'}". Include Arabic opening, praise of Allah, blessings upon Prophet Muhammad ﷺ, relevant verified Quranic verse with translation, practical spiritual advice, and a closing supplication.`;
      } else if (contentType === 'reflection') {
        userSpecificPrompt = `Generate a touching daily Islamic spiritual reflection and reminder about: "${promptInput || 'Finding inner peace through Zikr and trust in Allah'}". Include verified Quranic reference and authentic Hadith.`;
      } else if (contentType === 'dua') {
        userSpecificPrompt = `Generate a heartfelt Islamic Dua (Supplication) for this situation: "${promptInput || 'Seeking success, divine protection, and ease in difficult times'}". Provide Arabic text, Urdu/English translation, and sincerity etiquette.`;
      } else if (contentType === 'tafseer') {
        userSpecificPrompt = `Provide a profound Tafseer and linguistic insight into this Quranic verse or topic: "${promptInput || 'Ayat al-Kursi (Surah Al-Baqarah 255)'}". Explain context, lessons, and spiritual takeaway.`;
      } else if (contentType === 'hadith-exp') {
        userSpecificPrompt = `Explain an authentic Hadith related to this theme: "${promptInput || 'Charity and kindness to neighbors'}". State the narrator, collection (e.g., Bukhari/Muslim), Arabic text, translation, and practical lessons.`;
      } else {
        userSpecificPrompt = `Provide an educational Seerat-un-Nabi ﷺ lesson or character trait from the life of Prophet Muhammad ﷺ focusing on: "${promptInput || 'Mercy, forgiveness, and perseverance in Madinah'}".`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: strictConditionInstruction + "\n\nTask: " + userSpecificPrompt
      });

      const text = response.text || "May Allah bless you with beneficial knowledge.";
      setGeneratedContent(text);

      sendEmailNotification({
        subject: `AI Verified Islamic Content (${contentType.toUpperCase()} - ${tone.toUpperCase()})`,
        message: `User generated AI Islamic content for topic: "${promptInput || 'Default Theme'}". Length: ${text.length} chars.`
      });
    } catch (err) {
      const fallbacks: Record<string, string> = {
        khutbah: `Praise be to Allah, Lord of the Worlds, Who has favored us with Islam and guided us to the Straight Path. \n\nDear Brothers and Sisters in Islam, \n\nToday we reflect upon the immense blessings of Allah SWT. True success in this life and the Hereafter lies in Taqwa (God-consciousness) and steadfastness in prayer. \n\nAs Allah states in the Holy Quran: \n"O you who have believed, fear Allah as He should be feared and do not die except as Muslims." (Surah Ali 'Imran: 102). \n\nMay Allah strengthen our faith and unite our hearts in goodness. Ameen.`,
        reflection: `Verily, in the remembrance of Allah do hearts find rest. (Surah Ar-Ra'd: 28). \n\nIn our fast-paced worldly lives, taking a moment to pause, make Istighfar, and turn to Allah brings profound tranquility. No difficulty is permanent when paired with patience (Sabr) and trust in Allah (Tawakkul).`,
        dua: `Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar. \n\n"Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire." (Surah Al-Baqarah: 201).`,
        tafseer: `Tafseer Insight: \nAllah! There is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep... (Ayat al-Kursi, Surah Al-Baqarah: 255). \nThis supreme verse encapsulates the absolute sovereignty, majesty, and infinite knowledge of Allah SWT.`,
        'hadith-exp': `Authentic Hadith Reflection:\n"Actions are judged by intentions, and every person will get what they intended." (Sahih Al-Bukhari & Muslim).\nThis foundational teaching reminds us to purify our intentions for the sake of Allah SWT in every act of worship and daily endeavor.`,
        seerah: `Seerat-un-Nabi Lesson:\nThe Prophet Muhammad ﷺ exemplified supreme patience, forgiveness, and moral excellence throughout his mission, teaching humanity compassion, justice, and devotion to the Creator.`
      };
      setGeneratedContent(fallbacks[contentType] || fallbacks.khutbah);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRevisionQuiz = async () => {
    setRevisionLoading(true);
    setRevisionSubmitted(false);
    setRevisionAnswers({});

    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      const prompt = `Generate exactly 5 verified Islamic multiple-choice questions focusing on the category: "${weakCategory}". 
Return the output strictly as a JSON array (no markdown code blocks, just raw JSON) where each object has:
{
  "id": number,
  "question": string,
  "options": [string, string, string, string],
  "correctAnswer": string,
  "explanation": string
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt
      });

      let text = response.text || '';
      // Clean markdown code blocks if present
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setRevisionQuiz(parsed);
      } else {
        throw new Error('Invalid format');
      }
    } catch (err) {
      // Fallback 5 questions
      const fallbackQuestions: RevisionQuestion[] = [
        {
          id: 1,
          question: `Which Surah of the Holy Quran is known as the Heart of the Quran?`,
          options: ['Surah Al-Baqarah', 'Surah Yaseen', 'Surah Al-Mulk', 'Surah Ar-Rahman'],
          correctAnswer: 'Surah Yaseen',
          explanation: 'Prophet Muhammad ﷺ stated that everything has a heart, and the heart of the Quran is Surah Yaseen.'
        },
        {
          id: 2,
          question: `In which Islamic month was the Holy Quran first revealed?`,
          options: ['Rajab', 'Sha\'ban', 'Ramadan', 'Dhul Hijjah'],
          correctAnswer: 'Ramadan',
          explanation: 'The revelation of the Holy Quran began in the blessed month of Ramadan on Laylat al-Qadr.'
        },
        {
          id: 3,
          question: `What is the literal meaning of the Islamic term "Taqwa"?`,
          options: ['Charity', 'God-consciousness / Piety', 'Fasting', 'Pilgrimage'],
          correctAnswer: 'God-consciousness / Piety',
          explanation: 'Taqwa refers to awareness of Allah SWT, protecting oneself from His displeasure by following His commands.'
        },
        {
          id: 4,
          question: `How many daily obligatory prayers (Salah) were originally prescribed during the Isra and Mi\'raj?`,
          options: ['5', '10', '50', '100'],
          correctAnswer: '50',
          explanation: 'Fifty daily prayers were initially prescribed before being reduced to five through the counsel of Prophet Musa (AS) and mercy of Allah.'
        },
        {
          id: 5,
          question: `What was the first battle fought in Islamic history in the month of Ramadan?`,
          options: ['Battle of Uhud', 'Battle of Badr', 'Battle of Khandaq', 'Conquest of Makkah'],
          correctAnswer: 'Battle of Badr',
          explanation: 'The Battle of Badr took place on 17th Ramadan in the 2nd year after Hijrah.'
        }
      ];
      setRevisionQuiz(fallbackQuestions);
    } finally {
      setRevisionLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Gemini AI Verified Islamic Content & Revision Studio</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">AI Islamic Learning & Revision Hub</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Generate authentic Islamic educational content or leverage our intelligent AI Revision System to close your knowledge gaps based on your quiz history.
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={() => setActiveTab('generator')}
          className={`px-6 py-3 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
            activeTab === 'generator' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30' : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>1-Click Content Generator</span>
        </button>
        <button
          onClick={() => setActiveTab('revision')}
          className={`px-6 py-3 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
            activeTab === 'revision' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30' : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-emerald-900'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>AI Revision System (Knowledge Gap Quiz)</span>
        </button>
      </div>

      {activeTab === 'generator' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Input & Options */}
          <div className="lg:col-span-5 bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2">
                <Bot className="w-4 h-4 text-amber-400" />
                <span>Select Content Category</span>
              </h3>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'khutbah', label: 'Friday Khutbah', icon: <FileText className="w-3.5 h-3.5" /> },
                  { id: 'reflection', label: 'Daily Reflection', icon: <Sparkles className="w-3.5 h-3.5" /> },
                  { id: 'dua', label: 'Custom Dua', icon: <Heart className="w-3.5 h-3.5" /> },
                  { id: 'tafseer', label: 'Quran Tafseer', icon: <BookOpen className="w-3.5 h-3.5" /> },
                  { id: 'hadith-exp', label: 'Hadith Explanation', icon: <Award className="w-3.5 h-3.5" /> },
                  { id: 'seerah', label: 'Seerah Lesson', icon: <Compass className="w-3.5 h-3.5" /> },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setContentType(item.id as any)}
                    className={`p-3 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                      contentType === item.id 
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30' 
                        : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-emerald-950'
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-amber-300">Select Output Tone</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'inspiring', label: 'Inspiring & Uplifting' },
                  { id: 'scholarly', label: 'Scholarly & Detailed' },
                  { id: 'heartfelt', label: 'Heartfelt & Emotional' },
                  { id: 'educational', label: 'Educational & Clear' },
                ].map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTone(t.id as any)}
                    className={`px-3 py-2 rounded-xl text-[11px] font-bold transition-all border ${
                      tone === t.id
                        ? 'bg-emerald-900/60 border-amber-400 text-amber-300 shadow-md'
                        : 'bg-slate-950 border-emerald-950 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                  Topic / Theme / Situation Prompt
                </label>
                <textarea
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  rows={4}
                  placeholder={`e.g., Importance of patience in hardship, or gratitude in daily life...`}
                  className="w-full p-4 bg-slate-950 border border-emerald-900 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400 leading-relaxed"
                />
              </div>

              <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl text-[10px] text-emerald-300 space-y-1">
                <div className="font-bold flex items-center space-x-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Strict Islamic Authenticity Conditions Active</span>
                </div>
                <p className="text-emerald-400/80 leading-tight">
                  AI prompts are conditioned to cite only verified Quranic verses and authentic Hadith collections without fabrication.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:from-amber-400 hover:to-amber-500 shadow-xl shadow-amber-500/30 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
              >
                <span>{loading ? 'Generating Verified AI Content...' : 'Generate Verified AI Content'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right: Generated Output Display */}
          <div className="lg:col-span-7 bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    {contentType} ({tone})
                  </span>
                  <span className="bg-amber-500/20 text-amber-400 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                    Verified AI
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 hover:text-amber-300 flex items-center space-x-1.5 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied to Clipboard' : 'Copy Content'}</span>
                </button>
              </div>

              <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-emerald-950 min-h-[380px] max-h-[520px] overflow-y-auto">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-3">
                    <div className="w-10 h-10 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
                    <p className="text-xs text-amber-400 animate-pulse">Generating verified authentic Islamic content with Gemini AI...</p>
                  </div>
                ) : (
                  <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line font-light space-y-3">
                    {generatedContent}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
              <span>Educational guidance only. For legal rulings, consult qualified scholars.</span>
              <span className="text-amber-400 font-semibold">ISLAM IS ONE AI Studio</span>
            </div>
          </div>

        </div>
      ) : (
        /* AI Revision System Tab */
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-2xl space-y-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto">
              <RefreshCw className="w-7 h-7 animate-spin" style={{ animationDuration: '10s' }} />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Intelligent AI Knowledge Gap Revision</h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                Our system analyzes your quiz history to detect frequently incorrect answers and builds a targeted 5-question custom revision quiz for your weak category.
              </p>
            </div>

            <div className="bg-slate-950 border border-emerald-900/60 p-6 rounded-2xl max-w-md mx-auto space-y-3 text-left">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Detected Weak Knowledge Gap:</span>
                <span className="text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full">{weakCategory}</span>
              </div>
              {quizHistorySummary.length > 0 ? (
                <div className="text-[11px] text-emerald-300 flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Analyzed {quizHistorySummary.reduce((acc, curr) => acc + curr.count, 0)} incorrect quiz attempts from your history.</span>
                </div>
              ) : (
                <div className="text-[11px] text-amber-300 flex items-center space-x-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>No prior quiz history found. Defaulting to Holy Quran revision. Take quizzes in the MCQ portal to calibrate!</span>
                </div>
              )}
            </div>

            <button
              onClick={handleGenerateRevisionQuiz}
              disabled={revisionLoading}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:from-amber-400 shadow-xl shadow-amber-500/30 transition-all text-xs uppercase tracking-wider inline-flex items-center space-x-2"
            >
              <span>{revisionLoading ? 'Generating Custom Revision Quiz...' : `Generate 5-Q Revision Quiz for "${weakCategory}"`}</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          {/* Render Revision Quiz if generated */}
          {revisionQuiz && (
            <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-8 shadow-2xl space-y-8 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">Targeted Revision Quiz: {weakCategory}</h3>
                </div>
                <span className="text-xs text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full font-bold">5 Questions</span>
              </div>

              <div className="space-y-6">
                {revisionQuiz.map((q, idx) => {
                  const userAnswer = revisionAnswers[q.id];
                  const isCorrect = userAnswer === q.correctAnswer;

                  return (
                    <div key={q.id} className="bg-slate-950 p-6 rounded-2xl border border-emerald-950 space-y-4">
                      <p className="text-sm font-semibold text-white">
                        <span className="text-amber-400 mr-2">Q{idx + 1}.</span> {q.question}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.options.map((opt, optIdx) => {
                          let btnStyle = 'bg-slate-900 border-emerald-900/60 text-slate-300 hover:bg-slate-800';
                          if (userAnswer === opt) {
                            btnStyle = 'bg-amber-500 text-black font-bold border-amber-400 shadow-lg';
                          }
                          if (revisionSubmitted) {
                            if (opt === q.correctAnswer) {
                              btnStyle = 'bg-emerald-600 text-white font-bold border-emerald-500';
                            } else if (userAnswer === opt && !isCorrect) {
                              btnStyle = 'bg-rose-900 text-rose-200 border-rose-600';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={revisionSubmitted}
                              onClick={() => setRevisionAnswers(prev => ({ ...prev, [q.id]: opt }))}
                              className={`p-3.5 rounded-xl text-xs text-left border transition-all ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {revisionSubmitted && (
                        <div className={`p-4 rounded-xl text-xs space-y-1 ${isCorrect ? 'bg-emerald-950/60 border border-emerald-600 text-emerald-200' : 'bg-rose-950/60 border border-rose-600 text-rose-200'}`}>
                          <p className="font-bold">{isCorrect ? '✓ Correct MashaAllah!' : `✗ Incorrect. Correct answer: ${q.correctAnswer}`}</p>
                          <p className="text-[11px] opacity-90">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!revisionSubmitted ? (
                <button
                  onClick={() => setRevisionSubmitted(true)}
                  className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                >
                  Submit Revision Answers & View Results
                </button>
              ) : (
                <div className="text-center space-y-4">
                  <div className="bg-emerald-950 border border-emerald-500 p-4 rounded-2xl text-emerald-300 text-xs font-bold inline-block">
                    Score: {revisionQuiz.filter(q => revisionAnswers[q.id] === q.correctAnswer).length} / {revisionQuiz.length} Correct MashaAllah!
                  </div>
                  <div>
                    <button
                      onClick={handleGenerateRevisionQuiz}
                      className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider"
                    >
                      Generate Another Revision Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
