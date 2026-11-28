import React, { useState, useEffect } from 'react';
import { PortalId, IslamicDailyQuote } from '../types';
import { getDailyQuoteForToday, CURATED_ISLAMIC_QUOTES } from '../data/islamicQuoteData';
import { fetchIslamicQuoteFromGemini } from '../utils/geminiQuoteService';
import { 
  Sparkles, RefreshCw, Copy, Check, Volume2, VolumeX, 
  BookOpen, Share2, ArrowRight, Quote, ShieldCheck, Heart 
} from 'lucide-react';
import { logUserActivity } from '../utils/emailService';

interface DailyIslamicQuoteCardProps {
  setCurrentPortal?: (portal: PortalId) => void;
  className?: string;
  showFullPortalLink?: boolean;
}

export const DailyIslamicQuoteCard: React.FC<DailyIslamicQuoteCardProps> = ({
  setCurrentPortal,
  className = '',
  showFullPortalLink = true
}) => {
  const [quote, setQuote] = useState<IslamicDailyQuote>(getDailyQuoteForToday);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Sync quote on initial mount
  useEffect(() => {
    const initial = getDailyQuoteForToday();
    setQuote(initial);
  }, []);

  const handleFetchFromGemini = async (preferredType?: 'ayah' | 'hadith') => {
    setLoading(true);
    setStatusMessage(null);
    logUserActivity('Daily Quote', `Requested Gemini quote generation (${preferredType || 'any'})`);

    try {
      const generated = await fetchIslamicQuoteFromGemini({
        type: preferredType || (quote.type === 'ayah' ? 'hadith' : 'ayah')
      });
      setQuote(generated);
      setStatusMessage('Generated authentic quote via Google Gemini AI');
    } catch (err: any) {
      console.warn('Gemini fetch fallback:', err);
      // Seamlessly fallback to next curated authentic quote
      const currentIndex = CURATED_ISLAMIC_QUOTES.findIndex(q => q.id === quote.id);
      const nextIndex = (currentIndex + 1) % CURATED_ISLAMIC_QUOTES.length;
      const fallbackQuote = {
        ...CURATED_ISLAMIC_QUOTES[nextIndex],
        dateGenerated: new Date().toISOString().slice(0, 10)
      };
      setQuote(fallbackQuote);
      setStatusMessage('Showing verified authentic reflection from Islamic archives');
    } finally {
      setLoading(false);
      setTimeout(() => setStatusMessage(null), 4000);
    }
  };

  const handleCopy = () => {
    const textToCopy = `"${quote.arabic}"\n\n"${quote.english}"\n\n— ${quote.reference} (${quote.source})\nReflection: ${quote.reflection}\nShared via Noor-e-Kaaba`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${quote.english}. Reference: ${quote.reference}.`);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleShare = async () => {
    const shareData = {
      title: `Daily Islamic Quote: ${quote.reference}`,
      text: `"${quote.english}" — ${quote.reference}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (e) {
        // user cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className={`relative bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 border-t-4 border-t-red-600 rounded-lg p-6 sm:p-8 shadow-sm transition-all ${className}`}>
      
      {/* Top Header Kicker & Meta Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-5">
        
        {/* Left Badge with Industrial Red Accent */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-md bg-red-600 text-white flex items-center justify-center font-black shadow-sm">
            <Quote className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-neutral-900 dark:text-white">
                {quote.type === 'ayah' ? 'DAILY QURANIC AYAH' : 'DAILY SAHIH HADITH'}
              </span>
              <span className="text-neutral-300 dark:text-neutral-700">//</span>
              <span className="text-[11px] font-bold text-red-600 flex items-center space-x-1 uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-red-600" />
                <span>GEMINI AI</span>
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              THEME: <span className="font-bold text-neutral-800 dark:text-neutral-200 uppercase">{quote.theme}</span>
            </p>
          </div>
        </div>

        {/* Right Action Icons (Copy, Listen, Share) */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          <button
            onClick={handleSpeak}
            className={`p-2 rounded-md border text-xs font-semibold transition-all cursor-pointer ${
              isSpeaking
                ? 'bg-red-600 text-white border-red-600 animate-pulse'
                : 'bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-red-600 hover:text-red-600'
            }`}
            title={isSpeaking ? 'Stop Audio' : 'Listen in English'}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={handleCopy}
            className="p-2 rounded-md bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-red-600 hover:text-red-600 transition-all text-xs font-semibold cursor-pointer"
            title="Copy Quote"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-md bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-red-600 hover:text-red-600 transition-all text-xs font-semibold cursor-pointer"
            title="Share Quote"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Arabic Content */}
      <div className="my-6 text-center space-y-4">
        <p className="font-arabic text-2xl sm:text-3xl md:text-4xl text-neutral-900 dark:text-white font-bold leading-loose tracking-wide dir-rtl select-all">
          {quote.arabic}
        </p>

        {/* English Translation */}
        <div className="max-w-3xl mx-auto">
          <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-medium italic leading-relaxed">
            "{quote.english}"
          </p>
        </div>

        {/* Source Reference Badge */}
        <div className="pt-2">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-black uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-red-600" />
            <span>{quote.reference}</span>
            <span className="text-neutral-400">//</span>
            <span className="text-neutral-500 dark:text-neutral-400 font-bold">{quote.source}</span>
          </span>
        </div>
      </div>

      {/* Spiritual Reflection Section */}
      <div className="bg-neutral-50 dark:bg-[#161616] border-l-4 border-red-600 rounded-r-md p-4 sm:p-5 text-left mb-6">
        <div className="flex items-center space-x-2 text-xs font-black text-red-600 mb-1 uppercase tracking-widest">
          <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" />
          <span>SPIRITUAL LESSON & DIRECTIVE</span>
        </div>
        <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
          {quote.reflection}
        </p>
      </div>

      {/* Status Notice if generated */}
      {statusMessage && (
        <div className="mb-4 p-2.5 rounded-md bg-neutral-100 dark:bg-neutral-900 border-l-4 border-red-600 text-neutral-900 dark:text-neutral-100 text-xs text-left font-medium">
          {statusMessage}
        </div>
      )}

      {/* Footer Controls: Refresh with Gemini AI & View Full Portal */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-800">
        
        {/* Generate / Refresh buttons */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={() => handleFetchFromGemini()}
            disabled={loading}
            className="flex-1 sm:flex-initial px-5 py-2.5 rounded-md bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'GENERATING...' : 'GENERATE WITH GEMINI'}</span>
          </button>

          <button
            onClick={() => handleFetchFromGemini(quote.type === 'ayah' ? 'hadith' : 'ayah')}
            disabled={loading}
            className="px-3 py-2.5 rounded-md bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:border-red-600 text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
            title={`Switch to ${quote.type === 'ayah' ? 'Hadith' : 'Ayah'}`}
          >
            <span>SWITCH TO {quote.type === 'ayah' ? 'HADITH' : 'AYAH'}</span>
          </button>
        </div>

        {/* View Full Portal Link */}
        {showFullPortalLink && setCurrentPortal && (
          <button
            onClick={() => {
              setCurrentPortal('daily-islamic-quote');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-4 py-2.5 rounded-md border border-neutral-300 dark:border-neutral-700 hover:border-red-600 text-neutral-800 dark:text-neutral-200 hover:text-red-600 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
          >
            <span>VIEW FULL PORTAL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

      </div>

    </div>
  );
};
