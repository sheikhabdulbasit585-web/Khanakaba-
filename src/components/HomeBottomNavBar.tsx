import React from 'react';
import { Menu, Bot, Home, BookOpen, Disc } from 'lucide-react';
import { PortalId } from '../types';

interface HomeBottomNavBarProps {
  setCurrentPortal: (id: PortalId) => void;
  onOpenBottomMenu?: () => void;
  onOpenThreeLinesMenu?: () => void;
  onOpenGeminiChat?: () => void;
}

export const HomeBottomNavBar: React.FC<HomeBottomNavBarProps> = ({ setCurrentPortal, onOpenBottomMenu, onOpenThreeLinesMenu }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-neutral-800 py-3 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto flex items-center justify-around gap-2 text-white">
        
        {/* 3 Lines Menu */}
        <button
          onClick={onOpenBottomMenu || onOpenThreeLinesMenu}
          className="flex flex-col items-center space-y-1 text-neutral-400 hover:text-amber-400 transition-colors group cursor-pointer"
        >
          <Menu className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Menu</span>
        </button>

        {/* Gemini Chatbot */}
        <button
          onClick={() => setCurrentPortal('ai-chat')}
          className="flex flex-col items-center space-y-1 text-neutral-400 hover:text-emerald-400 transition-colors group cursor-pointer"
        >
          <Bot className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-wider">AI Bot</span>
        </button>

        {/* Home */}
        <button
          onClick={() => setCurrentPortal('home')}
          className="flex flex-col items-center space-y-1 text-white hover:text-amber-400 transition-colors group cursor-pointer"
        >
          <Home className="w-5 h-5 group-hover:scale-110 transition-transform text-amber-400" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Home</span>
        </button>

        {/* Holy Quran */}
        <button
          onClick={() => setCurrentPortal('quran')}
          className="flex flex-col items-center space-y-1 text-neutral-400 hover:text-amber-400 transition-colors group cursor-pointer"
        >
          <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Holy Quran</span>
        </button>

        {/* Audio Complete Quran */}
        <button
          onClick={() => setCurrentPortal('tilawat')}
          className="flex flex-col items-center space-y-1 text-neutral-400 hover:text-amber-400 transition-colors group cursor-pointer"
        >
          <Disc className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Audio Quran</span>
        </button>

      </div>
    </div>
  );
};
