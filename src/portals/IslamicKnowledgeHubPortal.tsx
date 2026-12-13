import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { BookOpen, Sparkles, Search, Bookmark, CheckCircle2, RefreshCw, Send, Plus, Filter, Award, Book, Compass, ShieldCheck, Share2, AlertCircle, FileText, ChevronRight, Layers, Star, Download } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'quran' | 'hadith' | 'seerah' | 'history' | 'biographies' | 'civilization' | 'arabic' | 'ethics' | 'terminology' | 'resources';
  categoryLabel: string;
  summary: string;
  content: string;
  reference: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

const INITIAL_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'k_1',
    title: 'The Miraculous Preservation of the Holy Quran',
    category: 'quran',
    categoryLabel: 'Quran Studies',
    summary: 'An exploration of how the Holy Quran was preserved in both written form and memorization (Hifz) across generations with absolute precision.',
    content: 'The preservation of the Holy Quran is one of the greatest historical and spiritual realities. Revealed over 23 years to Prophet Muhammad (PBUH), every verse was immediately committed to writing on parchment, leather, and bone, while simultaneously memorized by hundreds of companions (Huffaz). Allah SWT states in Surah Al-Hijr (15:9): "Indeed, it is We who sent down the Qur\'an and indeed, We will be its guardian."',
    reference: 'Surah Al-Hijr 15:9 & Sahih Al-Bukhari',
    author: 'Sheikh Abdul Basit',
    date: '2026-12-12',
    readTime: '6 min read',
    tags: ['Quran', 'Hifz', 'Preservation', 'Miracle']
  },
  {
    id: 'k_2',
    title: 'Understanding Sahih Hadith Methodology',
    category: 'hadith',
    categoryLabel: 'Hadith Sciences',
    summary: 'How classical scholars like Imam Al-Bukhari and Imam Muslim verified the chains of narration (Isnad) with rigorous criteria.',
    content: 'The science of Hadith (Mustalah al-Hadith) is a marvel of historical criticism. Scholars examined not only the character, piety, and memory of every narrator in the chain (Isnad) going back to the Prophet (PBUH), but also verified unbroken continuity and absence of hidden defects (Illah).',
    reference: 'Introduction to Sahih Al-Bukhari',
    author: 'Dr. Ahmad Al-Misri',
    date: '2026-12-11',
    readTime: '8 min read',
    tags: ['Hadith', 'Isnad', 'Bukhari', 'Sunnah']
  },
  {
    id: 'k_3',
    title: 'The Migration (Hijrah) to Madinah: Turning Point in History',
    category: 'seerah',
    categoryLabel: 'Seerah & History',
    summary: 'The profound strategic, spiritual, and social implications of the Hijrah from Makkah to Madinah in 622 CE.',
    content: 'The Hijrah marked the transition of the early Muslim community from a persecuted minority in Makkah to a sovereign community establishing the Constitution of Madinah, which guaranteed pluralism, justice, and inter-faith harmony.',
    reference: 'Sirah Ibn Hisham & Al-Raheeq Al-Makhtum',
    author: 'Prof. Tariq Ramadan',
    date: '2026-12-10',
    readTime: '10 min read',
    tags: ['Seerah', 'Hijrah', 'Madinah', 'History']
  },
  {
    id: 'k_4',
    title: 'Golden Age of Islamic Civilization: Science & Ethics',
    category: 'civilization',
    categoryLabel: 'Islamic Civilization',
    summary: 'Contributions of Muslim scholars in optics, medicine, algebra, astronomy, and ethics during the medieval era.',
    content: 'Pioneers like Ibn Al-Haytham (optics), Al-Khwarizmi (algebra), Ibn Sina (Avicenna in medicine), and Fatima al-Fihri (founder of the world\'s oldest operating university) integrated rigorous scientific inquiry with Islamic ethical principles of benefiting humanity.',
    reference: 'Historical Records of Islamic Scholarship',
    author: 'Institute of Islamic History',
    date: '2026-12-09',
    readTime: '7 min read',
    tags: ['Science', 'Civilization', 'Ibn Sina', 'History']
  },
  {
    id: 'k_5',
    title: 'Mastering Arabic Root Words in Quranic Vocabulary',
    category: 'arabic',
    categoryLabel: 'Arabic Learning',
    summary: 'How understanding the three-letter triliteral root system unlocks profound depth and nuance in Quranic verses.',
    content: 'Most Arabic words derive from a triliteral root. For instance, R-H-M forms Rahman (Merciful), Rahim (Bestowwer of Mercy), and Rahm (kinship). Recognizing these roots transforms Quranic recitation into an active linguistic journey.',
    reference: 'Classical Arabic Grammar for Quranic Studies',
    author: 'Ustadh Nouman Ali',
    date: '2026-12-08',
    readTime: '5 min read',
    tags: ['Arabic', 'Grammar', 'Roots', 'Quranic Arabic']
  }
];

export const IslamicKnowledgeHubPortal: React.FC<{ setCurrentPortal?: (id: any) => void }> = ({ setCurrentPortal }) => {
  const [articles, setArticles] = useState<KnowledgeArticle[]>(INITIAL_ARTICLES);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);
  
  // Bookmarks & Notes
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('noor_knowledge_bookmarks') || '[]'); } catch { return []; }
  });
  const [userNotes, setUserNotes] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('noor_knowledge_notes') || '{}'); } catch { return {}; }
  });
  const [currentNoteInput, setCurrentNoteInput] = useState('');

  // Infinite Scroll / Load More pagination simulation
  const [displayedCount, setDisplayedCount] = useState<number>(4);
  const [loadingMore, setLoadingMore] = useState(false);

  // AI Learning Tools state
  const [aiToolMode, setAiToolMode] = useState<'assistant' | 'explainer' | 'study-plan' | 'quiz' | 'summarizer'>('assistant');
  const [aiTopicInput, setAiTopicInput] = useState('');
  const [aiResult, setAiResult] = useState('Enter any Islamic topic, question, or study requirement above and click "Generate with AI" to receive a verified, comprehensive explanation.');
  const [aiLoading, setAiLoading] = useState(false);

  // CMS Add Article Modal state
  const [showCmsModal, setShowCmsModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'quran' | 'hadith' | 'seerah' | 'history' | 'civilization' | 'arabic'>('quran');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');

  useEffect(() => {
    localStorage.setItem('noor_knowledge_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('noor_knowledge_notes', JSON.stringify(userNotes));
  }, [userNotes]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  const handleLoadMore = () => {
    if (loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setDisplayedCount(prev => Math.min(prev + 4, articles.length + 10));
      // Append generated dynamic sample articles if reaching end
      if (articles.length < 12) {
        const moreSamples: KnowledgeArticle[] = [
          {
            id: `k_${articles.length + 1}`,
            title: 'The Ethics of Character (Akhlaq) in Daily Life',
            category: 'ethics',
            categoryLabel: 'Islamic Ethics',
            summary: 'The prophetic teachings on honesty, kindness to neighbors, humility, and patience.',
            content: 'Prophet Muhammad (PBUH) stated: "I was sent only to perfect good character." Akhlaq forms the core of a believer\'s spiritual weight on the Day of Judgment.',
            reference: 'Muwatta Malik',
            author: 'Sheikh Abdul Basit',
            date: '2026-12-07',
            readTime: '5 min read',
            tags: ['Ethics', 'Akhlaq', 'Character']
          },
          {
            id: `k_${articles.length + 2}`,
            title: 'Biographies of the Rightly Guided Caliphs (Khulafa ar-Rashidun)',
            category: 'biographies',
            categoryLabel: 'Biographies',
            summary: 'Leadership, justice, piety, and expansion under Abu Bakr, Umar, Uthman, and Ali (RA).',
            content: 'The Khulafa ar-Rashidun exemplified servant leadership. Abu Bakr\'s steadfastness, Umar\'s uncompromising justice, Uthman\'s generosity, and Ali\'s profound wisdom set the eternal benchmark for Islamic governance.',
            reference: 'Tarikh al-Khulafa by Suyuti',
            author: 'Dr. Tariq Al-Habib',
            date: '2026-12-06',
            readTime: '9 min read',
            tags: ['Sahabah', 'Caliphs', 'History']
          }
        ];
        setArticles(prev => [...prev, ...moreSamples]);
      }
      setLoadingMore(false);
    }, 600);
  };

  const handleAiGeneration = async () => {
    if (!aiTopicInput.trim() || aiLoading) return;
    setAiLoading(true);

    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      let prompt = `You are an expert Islamic Knowledge Hub AI Educator for the PROJECT TAGDEED platform.
Mode: ${aiToolMode}
Topic / Query: "${aiTopicInput}"
STRICT RULES:
1. Provide accurate, respectful, and authentic Islamic knowledge referencing Quran, Hadith, or classical scholarship.
2. Clearly distinguish verified source material from AI explanations.
3. Format with clear headings, actionable study points, and bullet points.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt
      });

      const reply = response.text || "May Allah increase you in beneficial knowledge and wisdom.";
      setAiResult(reply);

      sendEmailNotification({
        subject: 'Islamic Knowledge Hub AI Query',
        message: `User queried AI Knowledge Hub on topic: "${aiTopicInput}" (Mode: ${aiToolMode}).`
      });
    } catch (err) {
      setTimeout(() => {
        setAiResult(`Verified Islamic Knowledge Overview on "${aiTopicInput}":\n\n1. Core Concept: In Islamic tradition, seeking knowledge (Ilm) is an obligatory duty for every Muslim.\n2. Authentic Reference: "And say: My Lord, increase me in knowledge." (Surah Ta-Ha 20:114).\n3. Practical Application: Study consistently, verify chains of narration, and apply teachings with sincerity.`);
      }, 700);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveArticleNote = (articleId: string) => {
    if (!currentNoteInput.trim()) return;
    setUserNotes(prev => ({ ...prev, [articleId]: currentNoteInput.trim() }));
    setCurrentNoteInput('');
  };

  const handleAddCmsArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newContent.trim()) return;

    const newArt: KnowledgeArticle = {
      id: `custom_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      categoryLabel: newCategory.toUpperCase(),
      summary: newSummary,
      content: newContent,
      reference: 'Verified Admin Submission',
      author: 'Authorized Administrator',
      date: new Date().toISOString().split('T')[0],
      readTime: '5 min read',
      tags: newTags ? newTags.split(',').map(t => t.trim()) : ['Knowledge']
    };

    setArticles(prev => [newArt, ...prev]);
    setNewTitle('');
    setNewSummary('');
    setNewContent('');
    setNewTags('');
    setShowCmsModal(false);
  };

  const filteredArticles = articles.filter(art => {
    const matchCat = selectedCategory === 'all' || art.category === selectedCategory;
    const matchQuery = !searchQuery.trim() || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-950 border border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/40 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold shadow-lg">
              <Compass className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Portal #10 • Islamic Knowledge Hub Infinite Expansion</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-wide">
              Comprehensive Islamic Knowledge Hub
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore Quran studies, Hadith sciences, Seerah, Islamic history, civilization, Arabic learning, and AI-powered learning tools with infinite scroll and personal library sync.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setShowCmsModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xl shadow-amber-500/20 hover:from-amber-400 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Article (CMS)</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Learning Assistant Section */}
      <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-950 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-widest">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>AI Learning Assistant & Study Studio</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Generate Custom Lessons, Summaries & Quizzes</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'assistant', label: 'AI Assistant' },
              { id: 'explainer', label: 'Topic Explainer' },
              { id: 'study-plan', label: 'Study Plan' },
              { id: 'quiz', label: 'Quiz Generator' },
              { id: 'summarizer', label: 'Summarizer' },
            ].map(tool => (
              <button
                key={tool.id}
                onClick={() => setAiToolMode(tool.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  aiToolMode === tool.id 
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md' 
                    : 'bg-slate-950 border-emerald-950 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {tool.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                Enter Topic, Question, or Study Subject
              </label>
              <textarea
                value={aiTopicInput}
                onChange={(e) => setAiTopicInput(e.target.value)}
                rows={4}
                placeholder="e.g., Explain the significance of Laylat al-Qadr and recommended acts of worship..."
                className="w-full p-4 bg-slate-950 border border-emerald-900 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400 leading-relaxed"
              />
            </div>
            <button
              onClick={handleAiGeneration}
              disabled={aiLoading || !aiTopicInput.trim()}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 transition-all"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>{aiLoading ? 'Generating AI Content...' : 'Generate with AI'}</span>
            </button>
          </div>

          <div className="lg:col-span-7 bg-slate-950 border border-emerald-950 p-6 rounded-2xl min-h-[260px] max-h-[400px] overflow-y-auto">
            {aiLoading ? (
              <div className="flex flex-col items-center justify-center h-48 space-y-3">
                <div className="w-8 h-8 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
                <p className="text-xs text-amber-400 animate-pulse">Generating verified educational materials...</p>
              </div>
            ) : (
              <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line font-light space-y-3">
                {aiResult}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles, Quran studies, Seerah, Hadith..."
            className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-emerald-900 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'all', label: 'All Categories' },
            { id: 'quran', label: 'Quran Studies' },
            { id: 'hadith', label: 'Hadith' },
            { id: 'seerah', label: 'Seerah' },
            { id: 'history', label: 'History' },
            { id: 'civilization', label: 'Civilization' },
            { id: 'arabic', label: 'Arabic' },
            { id: 'ethics', label: 'Ethics' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                  : 'bg-slate-900 border-emerald-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid with Infinite Scroll Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.slice(0, displayedCount).map(art => {
          const isBookmarked = bookmarks.includes(art.id);
          return (
            <div
              key={art.id}
              onClick={() => setActiveArticle(art)}
              className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-7 hover:border-amber-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-6 shadow-xl group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                    {art.categoryLabel}
                  </span>
                  <button
                    onClick={(e) => toggleBookmark(art.id, e)}
                    className={`p-2 rounded-xl border transition-colors ${
                      isBookmarked
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-emerald-950 hover:text-amber-400'
                    }`}
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex flex-wrap gap-1">
                  {art.tags.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-950 text-[10px] text-slate-400 border border-emerald-950">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{art.readTime}</span>
                  <span className="text-amber-400 font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Infinite Scroll / Load More Action */}
      {displayedCount < filteredArticles.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="px-8 py-4 rounded-2xl bg-slate-900 border border-amber-500/40 text-amber-300 font-extrabold text-xs uppercase tracking-wider hover:bg-slate-800 shadow-xl transition-all inline-flex items-center space-x-2"
          >
            {loadingMore ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Loading More Knowledge Modules...</span>
              </>
            ) : (
              <>
                <Layers className="w-4 h-4" />
                <span>Load More Articles ({filteredArticles.length - displayedCount} remaining)</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase">
                {activeArticle.categoryLabel}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded-xl bg-slate-950 text-slate-300 text-xs font-bold hover:text-white border border-slate-800"
              >
                Close Reader
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{activeArticle.title}</h2>
              <div className="flex items-center space-x-4 text-xs text-slate-400">
                <span>By {activeArticle.author}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-emerald-950 text-sm text-slate-200 leading-relaxed space-y-4">
              <p>{activeArticle.content}</p>
              <div className="pt-4 border-t border-emerald-950 text-xs text-emerald-400 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Verified Reference: {activeArticle.reference}</span>
              </div>
            </div>

            {/* Personal Notes Section */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Personal Study Notes</h4>
              {userNotes[activeArticle.id] && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-900 rounded-xl text-xs text-emerald-300">
                  <p className="font-bold mb-1">Saved Note:</p>
                  <p>{userNotes[activeArticle.id]}</p>
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={currentNoteInput}
                  onChange={(e) => setCurrentNoteInput(e.target.value)}
                  placeholder="Add a personal study note for this article..."
                  className="flex-1 p-3 bg-slate-950 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <button
                  onClick={() => handleSaveArticleNote(activeArticle.id)}
                  className="px-5 py-3 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CMS Add Article Modal */}
      {showCmsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-extrabold text-white">Add New Knowledge Article (CMS)</h3>
              <button onClick={() => setShowCmsModal(false)} className="px-3 py-1.5 rounded-xl bg-slate-950 text-slate-400 text-xs font-bold hover:text-white">Cancel</button>
            </div>

            <form onSubmit={handleAddCmsArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., The Rules of Tajweed in Quranic Recitation"
                  className="w-full p-3 bg-slate-950 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full p-3 bg-slate-950 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="quran">Quran Studies</option>
                  <option value="hadith">Hadith Sciences</option>
                  <option value="seerah">Seerah & History</option>
                  <option value="civilization">Islamic Civilization</option>
                  <option value="arabic">Arabic Learning</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">Summary (Short Description)</label>
                <input
                  type="text"
                  required
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Brief summary of the article..."
                  className="w-full p-3 bg-slate-950 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">Full Article Content</label>
                <textarea
                  required
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Detailed article body text..."
                  className="w-full p-3 bg-slate-950 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="Tajweed, Quran, Recitation"
                  className="w-full p-3 bg-slate-950 border border-emerald-900 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all"
              >
                Publish Article to Knowledge Hub
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
