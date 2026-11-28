import React, { useState } from 'react';
import { HISTORY_ARTICLES } from '../data/mockData';
import { HistoryArticle } from '../types';
import { History, BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';

export const IslamicHistoryPortal: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<HistoryArticle | null>(null);

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <button
          onClick={() => setSelectedArticle(null)}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-emerald-900 text-amber-400 text-xs font-bold hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </button>

        <div className="bg-slate-900 border border-emerald-950 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-950 px-4 py-1.5 rounded-full border border-emerald-800">
              {selectedArticle.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{selectedArticle.title}</h1>
            <p className="text-xs text-slate-400">{selectedArticle.readTime} • Verified Islamic Heritage</p>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-emerald-950">
            <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            <p className="font-semibold text-amber-200">{selectedArticle.introduction}</p>
            <p>{selectedArticle.content}</p>
          </div>

          <div className="pt-6 border-t border-emerald-950 text-xs text-slate-500">
            References: {selectedArticle.references}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-950/80 border border-amber-800/80 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold">
          <History className="w-4 h-4 text-amber-400" />
          <span>Islamic Heritage & Seerah</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Islamic History Portal</h1>
        <p className="text-sm text-slate-300">
          Learn about the blessed life of Prophet Muhammad ﷺ, the history of Makkah and Madinah, and Islamic civilization.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {HISTORY_ARTICLES.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="bg-slate-900 border border-emerald-950 rounded-3xl overflow-hidden shadow-xl hover:border-emerald-700 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <span className="absolute top-3 left-3 bg-slate-950/80 border border-emerald-900 text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{article.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-3">{article.introduction}</p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between text-xs text-amber-400 font-bold">
              <span>{article.readTime}</span>
              <span className="flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
