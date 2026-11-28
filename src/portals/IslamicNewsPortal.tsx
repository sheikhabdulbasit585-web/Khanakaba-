import React from 'react';
import { ISLAMIC_NEWS } from '../data/mockData';
import { Newspaper, Calendar, ArrowRight } from 'lucide-react';

export const IslamicNewsPortal: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-800/80 px-4 py-1.5 rounded-full text-blue-300 text-xs font-bold">
          <Newspaper className="w-4 h-4 text-blue-400" />
          <span>Official Announcements & Updates</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Islamic News & Updates</h1>
        <p className="text-sm text-slate-300">
          Stay informed with verified updates from Makkah, Madinah, Hajj, Umrah, and the Muslim world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {ISLAMIC_NEWS.map((item) => (
          <div key={item.id} className="bg-slate-900 border border-emerald-950 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
            <div>
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-slate-950/80 border border-emerald-900 text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full">
                  {item.category}
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>{item.date}</span>
                  <span>•</span>
                  <span>Source: {item.source}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
