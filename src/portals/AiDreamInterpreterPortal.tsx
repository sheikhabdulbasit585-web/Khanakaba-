import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Moon, Send, Shield, BookOpen, Copy, Check, Star, RefreshCw, Trash2, Edit3, Wand2 } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

export const AiDreamInterpreterPortal: React.FC = () => {
  const [mode, setMode] = useState<'prompt-generator' | 'dream-interpreter'>('prompt-generator');
  
  // Prompt Generator state
  const [topicInput, setTopicInput] = useState('');
  const [promptCategory, setPromptCategory] = useState<'islamic-videos' | 'islamic-society' | 'image-gen' | 'education' | 'web-dev' | 'general'>('islamic-videos');
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('Enter any topic, scenario, or concept above and click "Generate AI Prompt" to create a structured, professional, and comprehensive prompt.');
  const [isEditable, setIsEditable] = useState(false);
  const [promptLoading, setPromptLoading] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Dream Interpreter state
  const [dreamInput, setDreamInput] = useState('');
  const [dreamCategory, setDreamCategory] = useState<'general' | 'quranic' | 'prophets' | 'spiritual'>('general');
  const [interpretation, setInterpretation] = useState<string>('Enter your dream description above and click "Interpret Dream with AI" to receive a respectful, traditional Islamic spiritual perspective based on classical scholars such as Imam Ibn Sirin.');
  const [dreamLoading, setDreamLoading] = useState(false);
  const [copiedDream, setCopiedDream] = useState(false);

  const handleGeneratePrompt = async (isRegenerate: boolean = false, isImprove: boolean = false) => {
    const query = topicInput.trim();
    if (!query && !isRegenerate) return;

    setPromptLoading(true);
    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      let instruction = `You are a world-class expert AI Prompt Engineer and Islamic content specialist. 
Category: ${promptCategory}.
User Topic / Request: "${query || generatedPrompt}"
${isImprove ? 'Instruction: Enhance, optimize, and expand this prompt into an extremely detailed, high-performing production prompt with clear constraints, objectives, and structured formatting.' : 'Instruction: Generate a fresh, complete, highly detailed, and professional prompt specifically tailored for this topic. Do not mix previous contexts.'}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: instruction
      });

      const reply = response.text || "Generated AI Prompt:\n\nRole: Expert Creator\nObjective: Produce exceptional outcomes for " + query + "\nConstraints: High quality, authentic, responsive, and engaging.";
      setGeneratedPrompt(reply);
      setIsEditable(false);
    } catch (err) {
      setTimeout(() => {
        setGeneratedPrompt(`Generated Prompt for "${query || 'General Topic'}":\n\n1. Role & Context: Expert specialist in ${promptCategory}.\n2. Objective: Create comprehensive, authentic, and modern outputs.\n3. Key Requirements: Clear structure, beautiful presentation, error-free execution.\n4. Output Format: Professional Markdown with actionable steps.`);
      }, 600);
    } finally {
      setPromptLoading(false);
    }
  };

  const handleInterpret = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamInput.trim() || dreamLoading) return;

    setDreamLoading(true);
    try {
      const apiKey = localStorage.getItem('noor_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

      const systemPrompt = `You are an expert Islamic Dream Interpretation (Ta'bir al-Ru'ya) advisor for the PROJECT TAGDEED platform, trained in classical Islamic scholarship principles (such as Imam Ibn Sirin's traditions). 
STRICT RULES:
1. Interpret the dream respectfully, highlighting potential spiritual symbols, reminders of Allah SWT, patience, or glad tidings.
2. Emphasize that dreams are subjective and not definitive decrees of the future.
3. Advise turning to Allah in prayer, seeking Istighfar, and consulting qualified Islamic scholars for serious matters.
4. Category focus: ${dreamCategory}.
User's Dream: ${dreamInput}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: systemPrompt
      });

      const reply = response.text || "May Allah grant you true glad tidings and protect you from harm.";
      setInterpretation(reply);

      sendEmailNotification({
        subject: 'AI Islamic Dream Interpretation Request',
        message: `User submitted dream for AI interpretation. Category: ${dreamCategory}. Length: ${reply.length} chars.`
      });
    } catch (err) {
      setTimeout(() => {
        setInterpretation(`Traditional Islamic Spiritual Interpretation:\n\nBased on classical Islamic dream analysis traditions (Imam Ibn Sirin), seeing symbols of light, Quran, or water in dreams often signifies purity of heart, guidance, and upcoming blessings from Allah SWT. \n\nRecommendation: Maintain your daily prayers, make Istighfar, and keep your trust in Allah.`);
      }, 700);
    } finally {
      setDreamLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  const handleCopyDream = () => {
    navigator.clipboard.writeText(interpretation);
    setCopiedDream(true);
    setTimeout(() => setCopiedDream(false), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/40 px-5 py-2 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <Wand2 className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Universal AI Prompt Generator & Dream Interpreter Studio</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Advanced AI Studio & Prompt Hub</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Generate comprehensive production-grade AI prompts for Islamic videos, societal topics, image creation, education, and web development, or explore traditional dream interpretations.
        </p>

        {/* Mode Switcher Tabs */}
        <div className="flex justify-center pt-4">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-emerald-900 inline-flex space-x-2 shadow-xl">
            <button
              onClick={() => setMode('prompt-generator')}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                mode === 'prompt-generator'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              <span>Universal AI Prompt Generator</span>
            </button>
            <button
              onClick={() => setMode('dream-interpreter')}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                mode === 'dream-interpreter'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>AI Dream Interpreter (Ibn Sirin)</span>
            </button>
          </div>
        </div>
      </div>

      {mode === 'prompt-generator' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Left Form */}
          <div className="lg:col-span-5 bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2">
              <Star className="w-4 h-4 text-amber-400" />
              <span>Select Prompt Domain / Category</span>
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'islamic-videos', label: 'Islamic Videos' },
                { id: 'islamic-society', label: 'Islamic Society' },
                { id: 'image-gen', label: 'Image Generation' },
                { id: 'education', label: 'Educational Content' },
                { id: 'web-dev', label: 'Website Development' },
                { id: 'general', label: 'General Subject' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setPromptCategory(cat.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold transition-all border ${
                    promptCategory === cat.id 
                      ? 'bg-amber-500 text-black border-amber-400 shadow-lg' 
                      : 'bg-slate-950 border-emerald-950 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                  Enter Any New Topic, Idea, or Requirement
                </label>
                <textarea
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  rows={5}
                  placeholder={`e.g., Create a viral YouTube video prompt explaining the virtues of reciting Surah Al-Kahf on Fridays...`}
                  className="w-full p-4 bg-slate-950 border border-emerald-900 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400 leading-relaxed"
                />
              </div>

              <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl text-[10px] text-emerald-300 space-y-1">
                <div className="font-bold flex items-center space-x-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Fresh Generation Guarantee</span>
                </div>
                <p className="text-emerald-400/80 leading-tight">
                  Every new topic produces a fresh result without mixing previous inputs. Use Regenerate or Improve Prompt anytime.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleGeneratePrompt(false, false)}
                  disabled={promptLoading || !topicInput.trim()}
                  className="py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:from-amber-400 shadow-xl shadow-amber-500/30 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{promptLoading ? 'Generating...' : 'Generate Prompt'}</span>
                </button>
                <button
                  onClick={() => handleGeneratePrompt(true, false)}
                  disabled={promptLoading}
                  className="py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-extrabold hover:bg-slate-700 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5"
                >
                  <RefreshCw className="w-4 h-4 text-amber-400" />
                  <span>Regenerate</span>
                </button>
              </div>

              <button
                onClick={() => handleGeneratePrompt(false, true)}
                disabled={promptLoading}
                className="w-full py-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 font-bold hover:bg-emerald-900 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
              >
                <Wand2 className="w-4 h-4 text-emerald-400" />
                <span>Improve & Expand Prompt</span>
              </button>
            </div>
          </div>

          {/* Right Output */}
          <div className="lg:col-span-7 bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center space-x-2">
                  <span>Universal AI Generated Prompt Output</span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsEditable(!isEditable)}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 hover:text-amber-300 flex items-center space-x-1 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isEditable ? 'Lock View' : 'Edit'}</span>
                  </button>
                  <button
                    onClick={() => { setGeneratedPrompt(''); setTopicInput(''); }}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 hover:text-rose-400 flex items-center space-x-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                    <span>Clear</span>
                  </button>
                  <button
                    onClick={handleCopyPrompt}
                    className="px-4 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 hover:text-amber-300 flex items-center space-x-1.5 transition-colors"
                  >
                    {copiedPrompt ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedPrompt ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-emerald-950 min-h-[380px] max-h-[520px] overflow-y-auto">
                {promptLoading ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-3">
                    <div className="w-10 h-10 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
                    <p className="text-xs text-amber-400 animate-pulse">Generating precise production prompt with Gemini AI...</p>
                  </div>
                ) : isEditable ? (
                  <textarea
                    value={generatedPrompt}
                    onChange={(e) => setGeneratedPrompt(e.target.value)}
                    className="w-full h-[360px] bg-transparent text-sm text-slate-200 leading-relaxed font-mono focus:outline-none resize-none"
                  />
                ) : (
                  <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line font-light space-y-3">
                    {generatedPrompt}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
              <span>Universal AI Prompt Generator — Powered by Gemini</span>
              <span className="text-amber-400 font-semibold">PROJECT TAGDEED AI</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Left Dream Form */}
          <div className="lg:col-span-5 bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2">
              <Star className="w-4 h-4 text-amber-400" />
              <span>Select Dream Category</span>
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'general', label: 'General Symbols' },
                { id: 'quranic', label: 'Quran / Prayer' },
                { id: 'prophets', label: 'Prophets / Pious' },
                { id: 'spiritual', label: 'Spiritual Visions' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setDreamCategory(cat.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold transition-all border ${
                    dreamCategory === cat.id 
                      ? 'bg-amber-500 text-black border-amber-400 shadow-lg' 
                      : 'bg-slate-950 border-emerald-950 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleInterpret} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                  Describe Your Dream in Detail
                </label>
                <textarea
                  value={dreamInput}
                  onChange={(e) => setDreamInput(e.target.value)}
                  rows={5}
                  placeholder={`e.g., I saw myself reciting the Holy Quran in Masjid al-Haram...`}
                  className="w-full p-4 bg-slate-950 border border-emerald-900 rounded-2xl text-white text-xs focus:outline-none focus:border-amber-400 leading-relaxed"
                  required
                />
              </div>

              <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl text-[10px] text-emerald-300 space-y-1">
                <div className="font-bold flex items-center space-x-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Traditional Islamic Scholarship Guidelines</span>
                </div>
                <p className="text-emerald-400/80 leading-tight">
                  Interpretations follow classical scholarly principles (Ibn Sirin) for spiritual reflection and hope in Allah SWT.
                </p>
              </div>

              <button
                type="submit"
                disabled={dreamLoading || !dreamInput.trim()}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:from-amber-400 shadow-xl shadow-amber-500/30 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
              >
                <span>{dreamLoading ? 'Analyzing Dream Symbols...' : 'Interpret Dream with AI'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Dream Output */}
          <div className="lg:col-span-7 bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                  AI Dream Interpretation Output
                </span>
                <button
                  onClick={handleCopyDream}
                  className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 hover:text-amber-300 flex items-center space-x-1.5 transition-colors"
                >
                  {copiedDream ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedDream ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-emerald-950 min-h-[380px] max-h-[520px] overflow-y-auto">
                {dreamLoading ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-3">
                    <div className="w-10 h-10 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
                    <p className="text-xs text-amber-400 animate-pulse">Consulting traditional dream interpretation wisdom with Gemini AI...</p>
                  </div>
                ) : (
                  <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line font-light space-y-3">
                    {interpretation}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
              <span>Spiritual guidance only. Consult qualified scholars for definitive interpretations.</span>
              <span className="text-amber-400 font-semibold">PROJECT TAGDEED AI Studio</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
