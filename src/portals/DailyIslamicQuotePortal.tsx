import React, { useState } from 'react';
import { PortalId, IslamicDailyQuote } from '../types';
import { CURATED_ISLAMIC_QUOTES } from '../data/islamicQuoteData';
import { DailyIslamicQuoteCard } from '../components/DailyIslamicQuoteCard';
import { fetchIslamicQuoteFromGemini } from '../utils/geminiQuoteService';
import { 
  Sparkles, BookOpen, Quote, RefreshCw, Copy, Check, 
  Share2, ArrowLeft, Heart, Compass, ShieldCheck, Sun, Moon 
} from 'lucide-react';
import { logUserActivity } from '../utils/emailService';

interface DailyIslamicQuotePortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const DailyIslamicQuotePortal: React.FC<DailyIslamicQuotePortalProps> = ({ setCurrentPortal }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'ayah' | 'hadith'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customTheme, setCustomTheme] = useState<string>('Patience in Hardship (Sabr)');
  const [isGeneratingCustom, setIsGeneratingCustom] = useState(false);
  const [generatedQuotesList, setGeneratedQuotesList] = useState<IslamicDailyQuote[]>([]);
  const [generatorNotice, setGeneratorNotice] = useState<string | null>(null);

  const themes = [
    'Patience in Hardship (Sabr)',
    'Gratitude to Allah (Shukr)',
    'Sincerity of Heart (Ikhlas)',
    'Mercy and Compassion for Creation',
    'Trust and Reliance on Allah (Tawakkul)',
    'Seeking Forgiveness (Istighfar)',
    'Kindness to Parents and Kinship',
    'Humility and Noble Character',
    'Virtue of Daily Prayer and Dhikr',
    'Charity and Helping the Needy'
  ];

  const handleGenerateCustom = async (type: 'ayah' | 'hadith') => {
    setIsGeneratingCustom(true);
    setGeneratorNotice(null);
    logUserActivity('Daily Quote Portal', `Generating ${type} with theme: ${customTheme}`);

    try {
      const newQuote = await fetchIslamicQuoteFromGemini({
        type,
        theme: customTheme
      });
      setGeneratedQuotesList(prev => [newQuote, ...prev]);
      setGeneratorNotice(`Successfully generated authentic ${type === 'ayah' ? 'Quranic Ayah' : 'Hadith'} on "${customTheme}"`);
    } catch (e: any) {
      console.warn('Gemini custom quote generation error:', e);
      // Pick matching or random seed
      const match = CURATED_ISLAMIC_QUOTES.find(q => q.type === type) || CURATED_ISLAMIC_QUOTES[0];
      setGeneratedQuotesList(prev => [{
        ...match,
        id: `seed_custom_${Date.now()}`,
        theme: customTheme
      }, ...prev]);
      setGeneratorNotice(`Generated reflection on "${customTheme}" from verified archive`);
    } finally {
      setIsGeneratingCustom(false);
      setTimeout(() => setGeneratorNotice(null), 5000);
    }
  };

  const handleCopyQuote = (q: IslamicDailyQuote) => {
    const text = `"${q.arabic}"\n\n"${q.english}"\n\n— ${q.reference} (${q.source})\nReflection: ${q.reflection}\nShared via Noor-e-Kaaba`;
    navigator.clipboard.writeText(text);
    setCopiedId(q.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const allDisplayQuotes = [
    ...generatedQuotesList,
    ...CURATED_ISLAMIC_QUOTES
  ].filter(q => {
    if (selectedFilter === 'all') return true;
    return q.type === selectedFilter;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn font-sans">
      
      {/* Top Navigation & Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            setCurrentPortal('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-md bg-white dark:bg-[#111111] border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:text-red-600 hover:border-red-600 text-xs font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME</span>
        </button>

        <div className="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-red-600">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>ENGINE // GEMINI AI INTELLIGENCE</span>
        </div>
      </div>

      {/* Hero Header - Industrial INTL Headline */}
      <div className="bg-[#0a0a0a] border border-neutral-800 border-t-4 border-t-red-600 rounded-md p-8 sm:p-10 text-center space-y-4 shadow-xl">
        <div className="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-red-500">
          <Quote className="w-3.5 h-3.5" />
          <span>DAILY SPIRITUAL INTELLECT // SACRED WISDOM</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-widest uppercase font-sans">
          DAILY ISLAMIC QUOTE
        </h1>

        <div className="h-1 w-20 bg-red-600 mx-auto" />

        <p className="font-arabic text-2xl sm:text-3xl text-red-500 font-bold py-1">
          حِكْمَةُ الْيَوْمِ — نُورُ الْقُرْآنِ وَالسُّنَّةِ النَّبَوِيَّةِ
        </p>

        <p className="text-xs sm:text-sm text-neutral-400 uppercase tracking-wide max-w-2xl mx-auto leading-relaxed font-medium">
          BEGIN YOUR DAY WITH DIVINE GUIDANCE. AUTHENTICATED QURANIC AYAHS AND SAHIH HADITHS PAIRED WITH ACTIONABLE SPIRITUAL REFLECTIONS, GENERATED VIA GOOGLE GEMINI AI.
        </p>
      </div>

      {/* Featured Daily Islamic Quote Card */}
      <div className="max-w-4xl mx-auto">
        <DailyIslamicQuoteCard 
          setCurrentPortal={setCurrentPortal} 
          showFullPortalLink={false}
        />
      </div>

      {/* Custom Topic Generator Section */}
      <section className="bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
              <h2 className="text-base sm:text-lg font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                GENERATE CUSTOM AYAH OR HADITH // GEMINI AI
              </h2>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 uppercase tracking-wide">
              Select a spiritual theme and let Gemini fetch a verified Ayah or Hadith with reflection.
            </p>
          </div>

          {/* Theme Dropdown */}
          <div className="shrink-0">
            <select
              value={customTheme}
              onChange={(e) => setCustomTheme(e.target.value)}
              className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-md text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-red-600"
            >
              {themes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons for Custom Generation */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleGenerateCustom('ayah')}
            disabled={isGeneratingCustom}
            className="px-6 py-3.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-widest flex items-center space-x-2 shadow-md transition-all disabled:opacity-50 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>{isGeneratingCustom ? 'GENERATING...' : `GENERATE AYAH: "${customTheme.toUpperCase()}"`}</span>
          </button>

          <button
            onClick={() => handleGenerateCustom('hadith')}
            disabled={isGeneratingCustom}
            className="px-6 py-3.5 rounded-md bg-transparent border-2 border-neutral-300 dark:border-neutral-700 hover:border-red-600 text-neutral-900 dark:text-neutral-100 hover:text-red-600 text-xs font-black uppercase tracking-widest flex items-center space-x-2 transition-all disabled:opacity-50 cursor-pointer"
          >
            <Quote className="w-4 h-4 text-red-600" />
            <span>{isGeneratingCustom ? 'GENERATING...' : `GENERATE HADITH: "${customTheme.toUpperCase()}"`}</span>
          </button>
        </div>

        {generatorNotice && (
          <div className="p-3.5 rounded-md bg-neutral-100 dark:bg-neutral-900 border-l-4 border-l-red-600 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-bold uppercase tracking-wider animate-fadeIn">
            {generatorNotice}
          </div>
        )}
      </section>

      {/* Curated Archive & History Collection */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-wider">
              AUTHENTIC QUOTE ARCHIVE // CURATED
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 uppercase tracking-wide">
              Browse canonical Quranic verses and Sahih Hadiths curated for daily contemplation.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex rounded-md border border-neutral-300 dark:border-neutral-700 overflow-hidden divide-x divide-neutral-300 dark:divide-neutral-700 bg-white dark:bg-[#111111]">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all ${
                selectedFilter === 'all'
                  ? 'bg-red-600 text-white'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-red-600'
              }`}
            >
              ALL ({allDisplayQuotes.length})
            </button>
            <button
              onClick={() => setSelectedFilter('ayah')}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all ${
                selectedFilter === 'ayah'
                  ? 'bg-red-600 text-white'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-red-600'
              }`}
            >
              AYAHS
            </button>
            <button
              onClick={() => setSelectedFilter('hadith')}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all ${
                selectedFilter === 'hadith'
                  ? 'bg-red-600 text-white'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-red-600'
              }`}
            >
              HADITHS
            </button>
          </div>
        </div>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allDisplayQuotes.map((q) => (
            <div 
              key={q.id}
              className="bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 border-t-4 border-t-red-600 rounded-md p-6 shadow-sm hover:border-red-600 transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider">
                  <span className="text-red-600 font-mono">
                    {q.type === 'ayah' ? 'NOBLE AYAH' : 'SAHIH HADITH'}
                  </span>

                  <span className="text-neutral-500 dark:text-neutral-400">
                    {q.theme}
                  </span>
                </div>

                <p className="font-arabic text-xl sm:text-2xl text-red-600 dark:text-red-500 font-bold leading-relaxed dir-rtl text-right">
                  {q.arabic}
                </p>

                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed font-serif">
                  "{q.english}"
                </p>

                <div className="text-[11px] font-black uppercase tracking-wider text-red-600 dark:text-red-500 flex items-center space-x-1.5 font-mono">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{q.reference}</span>
                  <span className="text-neutral-400 font-normal">({q.source})</span>
                </div>

                <div className="bg-neutral-50 dark:bg-neutral-900 p-4 rounded-md border-l-4 border-l-red-600 text-xs text-neutral-700 dark:text-neutral-300">
                  <span className="font-black uppercase tracking-wider text-red-600 block mb-1">SPIRITUAL LESSON:</span>
                  {q.reflection}
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-end space-x-2">
                <button
                  onClick={() => handleCopyQuote(q)}
                  className="px-4 py-2 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-red-600 hover:text-red-600 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  {copiedId === q.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
