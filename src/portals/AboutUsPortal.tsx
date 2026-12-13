import React from 'react';
import { Info, Sparkles, Heart } from 'lucide-react';

export const AboutUsPortal: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-indigo-950/80 border border-indigo-800/80 px-4 py-1.5 rounded-full text-indigo-300 text-xs font-bold">
          <Info className="w-4 h-4 text-indigo-400" />
          <span>Our Mission & Vision</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">About PROJECT TAGDEED</h1>
        <p className="text-sm text-slate-300">
          Bringing hearts closer to Allah through authentic Islamic resources and digital innovation.
        </p>
      </div>

      <div className="bg-slate-900 border border-emerald-950 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 text-sm text-slate-300 leading-relaxed">
        <div className="flex items-center space-x-3 text-amber-400">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-xl font-bold text-white">Dedicated to Islamic Knowledge</h2>
        </div>
        <p>
          PROJECT TAGDEED is an Islamic digital platform dedicated to sharing Islamic knowledge and making Quran recitation, daily Azkar, Islamic history and information about the Holy Cities accessible to Muslims around the world.
        </p>
        <p>
          We aim to create a peaceful online environment where people can learn, listen, remember Allah and strengthen their connection with Islam.
        </p>
        <div className="bg-emerald-950/60 border border-emerald-800 p-6 rounded-2xl text-center space-y-2">
          <p className="text-amber-300 font-arabic text-xl italic">
            "May Allah accept our efforts and guide us all towards goodness. Ameen."
          </p>
        </div>
      </div>

    </div>
  );
};
