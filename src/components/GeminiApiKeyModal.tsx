import React, { useState } from 'react';
import { Sparkles, Key, CheckCircle, X, Shield, Bot } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

interface GeminiApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GeminiApiKeyModal: React.FC<GeminiApiKeyModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState<string>(localStorage.getItem('noor_gemini_api_key') || '');
  const [saved, setSaved] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('noor_gemini_api_key', apiKey.trim());
      setSaved(true);
      sendEmailNotification({
        subject: 'Gemini API Key Configured',
        message: `User configured Gemini API Key in ISLAM IS ONE AI Studio settings.`
      });
      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-amber-500/50 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative space-y-6">
        
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Gemini AI Complete Access</h3>
            <p className="text-xs text-amber-300">Unlock full AI capabilities across all portals</p>
          </div>
        </div>

        {saved ? (
          <div className="bg-emerald-950 border border-emerald-500 p-4 rounded-2xl text-emerald-300 text-xs flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span>Gemini API Key saved successfully! All AI features are now fully enabled.</span>
          </div>
        ) : (
          <form onSubmit={handleSaveKey} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Enter your Google Gemini API Key
              </label>
              <div className="relative">
                <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-amber-400" />
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Your API key is securely stored in your local browser session to power the AI Islamic Assistant, Content Studio, and Quiz Generator.
              </p>
            </div>

            <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl text-[11px] text-emerald-300 flex items-center space-x-2">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>All AI requests are processed securely with Google GenAI SDK (gemini-4-hydrogen).</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/30 text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Activate Full Gemini AI Access</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
