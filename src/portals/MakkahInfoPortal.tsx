import React from 'react';
import { MapPin, Sparkles, BookOpen } from 'lucide-react';
import { PilgrimageMap } from '../components/PilgrimageMap';

export const MakkahInfoPortal: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full text-emerald-800 text-xs font-bold">
          <MapPin className="w-4 h-4 text-emerald-600" />
          <span>Makkah Al-Mukarramah & Holy Sites</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">The Blessed Sanctuary & Google Maps Guide</h1>
        <p className="text-sm text-slate-600">
          Discover the profound history of Makkah, the Holy Kaaba, Masjid al-Haram, and explore sacred Ziyarat locations interactively on Google Maps.
        </p>
      </div>

      {/* Hero Featured Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[21/9]">
        <img 
          src="https://images.unsplash.com/photo-1565552495039-570e267c7612?auto=format&fit=crop&q=80&w=1600" 
          alt="Makkah Al-Mukarramah"
          className="w-full h-full object-cover filter brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        <div className="absolute bottom-8 left-8 right-8 space-y-2">
          <span className="text-amber-400 font-arabic text-xl">مكة المكرمة</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Makkah Al-Mukarramah & Holy Kaaba</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            The heart of the Islamic world, where millions gather annually for Hajj and Umrah to perform Tawaf around the House of Allah.
          </p>
        </div>
      </div>

      {/* Informational Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">The Holy Kaaba</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            The Kaaba is the qibla (direction of prayer) for Muslims worldwide. Originally constructed by Prophet Ibrahim and Prophet Ismail upon divine command, it stands as the symbol of pure monotheism.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Masjid al-Haram</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            The largest mosque in the world surrounding the Kaaba. It encompasses historical sites such as Maqam Ibrahim, Safa and Marwa hills, and the blessed Zamzam well.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Historical Ziyarat Locations</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Key historical landmarks in Makkah include Jabal al-Nour (Cave of Hira where the first Quranic revelation descended), Jabal Thawr, and Jannat al-Mu'alla cemetery.
          </p>
        </div>

      </div>

      {/* Google Maps Interactive Pilgrimage Guide Component */}
      <PilgrimageMap />

    </div>
  );
};
