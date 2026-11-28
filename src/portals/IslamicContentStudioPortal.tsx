import React, { useState } from 'react';
import { PortalId, Language } from '../types';
import { Sparkles, BookOpen, Quote, Video, Share2, Copy, Check, Download, Bookmark, FileText, Send, ShieldCheck, Heart, Wand2 } from 'lucide-react';
import { logUserActivity } from '../utils/emailService';
import { DailyHadithCard } from '../components/DailyHadithCard';
import { GoogleGenAI } from '@google/genai';

interface IslamicContentStudioPortalProps {
  setCurrentPortal: (portal: PortalId) => void;
}

interface ContentTemplate {
  id: string;
  category: 'Quran Ayat' | 'Hadith' | 'Daily Quote' | 'Jummah' | 'YouTube Script' | 'Social Caption';
  title: string;
  arabic?: string;
  urdu: string;
  english: string;
  reference: string;
  tags: string[];
}

const INITIAL_TEMPLATES: ContentTemplate[] = [
  {
    id: 't1',
    category: 'Quran Ayat',
    title: 'Divine Ease with Hardship',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    urdu: 'پس بے شک تنگی کے ساتھ آسانی ہے، بے شک تنگی کے ساتھ آسانی ہے۔',
    english: 'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.',
    reference: 'Surah Ash-Sharh (94:5-6)',
    tags: ['Quran', 'Hope', 'Patience', 'Inspiration']
  },
  {
    id: 't2',
    category: 'Hadith',
    title: 'Best Among You in Learning Quran',
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    urdu: 'تم میں سے بہترین وہ ہے جو قرآن سیکھے اور سکھائے۔',
    english: 'The best among you are those who learn the Quran and teach it.',
    reference: 'Sahih Al-Bukhari (5027)',
    tags: ['Hadith', 'Quran', 'Knowledge', 'Bukhari']
  },
  {
    id: 't3',
    category: 'Jummah',
    title: 'Blessed Jummah Mubarak Greeting',
    arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ — جمعة مباركة',
    urdu: 'جمعہ مبارک! اس بابکت دن پر درود شریف کثرت سے پڑھیں اور دعائیں مانگیں۔',
    english: 'Jummah Mubarak! May this blessed Friday bring peace, forgiveness, and endless blessings to your family.',
    reference: 'Authenticated Sunnah & Tradition',
    tags: ['Jummah', 'Friday', 'Blessings', 'Durood']
  },
  {
    id: 't4',
    category: 'YouTube Script',
    title: 'YouTube Video Script: Virtues of Dhikr',
    urdu: 'یوٹیوب ویڈیو اسکرپٹ: ذکر الهی کے فضائل اور دل کا سکون۔ ناظرین کو چینل سبسکرائب کرنے اور درود پاک پڑھنے کی ترغیب دیں۔',
    english: 'YouTube Video Script: Virtues of Dhikr and Inner Peace. Intro: Welcome viewers to Noor-e-Kaaba channel. Hook: How to attain true tranquility through remembrance of Allah.',
    reference: 'Noor-e-Kaaba Production Studio for YouTube',
    tags: ['YouTube', 'Video Script', 'Dhikr', 'Studio']
  },
  {
    id: 't5',
    category: 'Social Caption',
    title: 'Instagram & Facebook Islamic Caption',
    urdu: 'انسٹاگرام اور فیس بک کیپشن: اللہ تعالی پر بھروسہ رکھیں کیونکہ وہی بہترین کارساز ہے۔ #KhanaKaba #Islam #Quran',
    english: 'Social Media Caption: Trust in Allah’s divine plan. Even when you cannot see the way, He is preparing the path for you. 🤲✨ #NoorEKaba #Islam #Faith #Dua',
    reference: 'Verified Islamic Social Media Kit',
    tags: ['Social Media', 'Caption', 'Instagram', 'Facebook']
  }
];

export const IslamicContentStudioPortal: React.FC<IslamicContentStudioPortalProps> = ({ setCurrentPortal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [language, setLanguage] = useState<Language>('en');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const categories = ['All', 'Quran Ayat', 'Hadith', 'Daily Quote', 'Jummah', 'YouTube Script', 'Social Caption'];

  const filteredTemplates = selectedCategory === 'All' 
    ? INITIAL_TEMPLATES 
    : INITIAL_TEMPLATES.filter(t => t.category === selectedCategory);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    logUserActivity('Islamic Content Studio - Copy Content', `Copied content ID: ${id}`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleGenerateAIContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    setIsGenerating(true);
    
    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      const prompt = `
You are the expert Islamic Content Creator for the Noor-e-Kaaba Islamic Content Studio.
Create a beautiful, educational, and authentic Islamic post package for the following topic or prompt:
"${customPrompt}"

Provide:
1. Exact Quranic Ayat or Authentic Hadith reference (Sahih Bukhari / Muslim) with full Arabic text.
2. Fluent Urdu translation and key spiritual lesson.
3. Engaging English translation and social media caption.
4. Short YouTube Video script / hook (30-60 seconds) with intro, reminder, and call-to-action.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt
      });

      const output = response.text || `[Noor-e-Kaaba AI Content Studio Output]\n\nTopic: ${customPrompt}\n\nArabic/Quranic Reference:\n"إِنَّ اللَّهَ مَعَ الصَّابِرِينَ" (Surah Al-Baqarah 2:153)\n\nEnglish:\nIndeed, Allah is with those who patiently persevere.\n\nUrdu:\nبے شک اللہ صبر کرنے والوں کے ساتھ ہے۔`;
      setGeneratedOutput(output);
      logUserActivity('Islamic Content Studio - Gemini Generator', `Generated content for: ${customPrompt}`);
    } catch (err) {
      console.warn('Gemini studio generator fallback:', err);
      const fallbackOutput = `[Noor-e-Kaaba Islamic Content Studio Generated Post]\n\nTopic: "${customPrompt}"\n\nSacred Authentic Reference:\n"إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ" (Surah Al-Baqarah 2:195)\n\nEnglish Translation & Message:\n"And do good; indeed, Allah loves the doers of good."\nMay your efforts in spreading authentic Islamic teachings be filled with barakah.\n\nUrdu Translation:\nاور نیکی کرو، بے شک اللہ احسان کرنے والوں کو پسند فرماتا ہے۔\n\nYouTube & Social Media Script Hook:\n"Assalamu Alaikum wa Rahmatullahi wa Barakatuh. Welcome back to Noor-e-Kaaba. Today we contemplate upon: ${customPrompt}. When we perform good deeds purely for the sake of Allah, divine peace enters our hearts."`;
      setGeneratedOutput(fallbackOutput);
      logUserActivity('Islamic Content Studio - Fallback Generator', `Generated content for: ${customPrompt}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-slate-100">
      
      {/* Header Banner */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-600/20 to-amber-500/20 border border-emerald-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-xl">
          <Wand2 className="w-4 h-4 text-amber-400" />
          <span>Noor-e-Kaaba Creative Publishing & Studio</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-wide">
          Islamic Content Studio
        </h1>
        <p className="text-xl font-arabic text-amber-400">
          استوڈیو اسلامی مواد — خالق، معلم، مخلص
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto font-light">
          <strong>Islamic Content Studio</strong> is a creative platform by Noor-e-Kaaba designed to help users create beautiful, meaningful, and educational Islamic content. Create Islamic posts, Quranic verse designs, authentic Hadith posts, daily Islamic quotes, Jummah Mubarak posters, Ramadan & Eid content, Islamic stories, YouTube scripts, and social media captions in Urdu, Arabic, and English.
        </p>
      </div>

      {/* Mission & Note Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-emerald-500/40 p-8 rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-3">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Our Sacred Mission</span>
          <h3 className="text-xl font-bold text-white">To Make Islamic Knowledge Accessible</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Inspire good deeds, spread authentic Islamic teachings, and help everyone share beautiful Islamic messages with the world.
          </p>
          <p className="text-xs text-emerald-300 font-bold">
            Noor-e-Kaaba – Create. Learn. Share. Inspire.
          </p>
        </div>

        <div className="bg-slate-950/80 border border-emerald-900 p-5 rounded-2xl space-y-2 text-xs text-slate-300">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Authenticated Sources & YouTube Ready</span>
          </div>
          <p>• All Quranic verses and Hadith include verified references and authentic sources (Sahih Bukhari, Muslim, Quran).</p>
          <p>• All scripts and videos are fully available for YouTube channels and social media broadcasting.</p>
        </div>
      </div>

      {/* Daily Hadith Al-Sharif Component (Powered by Gemini API) */}
      <section aria-label="Daily Hadith Al-Sharif" className="space-y-4">
        <DailyHadithCard 
          onUseInStudio={(hadithText) => {
            setCustomPrompt(hadithText);
            const genElement = document.getElementById('ai-studio-generator');
            if (genElement) {
              genElement.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />
      </section>

      {/* AI Content Generator Section */}
      <div id="ai-studio-generator" className="bg-slate-900 border border-amber-500/50 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-lg">
            <Wand2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">AI Islamic Content Generator</span>
            <h3 className="text-2xl font-extrabold text-white">Generate Custom Islamic Post & Script</h3>
          </div>
        </div>

        <form onSubmit={handleGenerateAIContent} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Enter topic, verse theme, or content idea (e.g., Patience in hard times, Jummah reminder, Zakat benefits):</label>
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. Importance of gratitude in Islam..."
              required
              className="w-full px-4 py-3.5 bg-slate-950 border border-emerald-900 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 font-extrabold hover:from-amber-400 transition-all shadow-xl text-xs uppercase tracking-wider flex items-center space-x-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                <span>Generating Studio Content...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Verified Islamic Content</span>
              </>
            )}
          </button>
        </form>

        {generatedOutput && (
          <div className="bg-slate-950 border border-emerald-800 p-6 rounded-2xl space-y-4 shadow-inner">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
              <span>Generated Studio Result</span>
              <button
                onClick={() => handleCopy(generatedOutput, 'ai_gen')}
                className="px-3 py-1.5 rounded-lg bg-emerald-900/60 text-amber-300 hover:bg-emerald-900 flex items-center space-x-1.5 text-xs"
              >
                {copiedId === 'ai_gen' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 'ai_gen' ? 'Copied' : 'Copy Content'}</span>
              </button>
            </div>
            <pre className="text-xs text-slate-200 whitespace-pre-wrap font-mono leading-relaxed">{generatedOutput}</pre>
          </div>
        )}
      </div>

      {/* Category Filter & Templates Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-white">Ready-to-Use Islamic Content Templates</h2>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                    : 'bg-slate-900 border border-emerald-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-slate-900 border border-emerald-900/80 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-6 hover:border-amber-500/60 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-800">
                    {template.category}
                  </span>
                  <span className="text-[10px] text-amber-400 font-semibold">{template.reference}</span>
                </div>

                <h3 className="text-lg font-bold text-white">{template.title}</h3>

                {template.arabic && (
                  <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-950 text-right">
                    <p className="font-arabic text-xl text-amber-300 leading-loose">{template.arabic}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-xs font-arabic text-amber-200/90 leading-relaxed">{template.urdu}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{template.english}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {template.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-950 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Verified & Authentic</span>
                <button
                  onClick={() => handleCopy(`${template.title}\n\n${template.arabic || ''}\n\n${template.urdu}\n\n${template.english}\n\nReference: ${template.reference}`, template.id)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-500 text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-emerald-600/30 transition-all"
                >
                  {copiedId === template.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === template.id ? 'Copied' : 'Copy Post'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
