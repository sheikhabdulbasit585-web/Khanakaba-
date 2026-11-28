import React, { useState } from 'react';
import { Globe, Clock, MapPin, Sparkles, Sun, Moon, Sunrise, Sunset } from 'lucide-react';
import { CITIES_PRAYER_DATABASE, getPrayerSchedule } from '../data/prayerTimes2026_2027';

interface WorldCityStatus {
  name: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  xPercent: number;
  yPercent: number;
}

const WORLD_CITIES: WorldCityStatus[] = [
  { name: 'Makkah', country: 'Saudi Arabia', lat: 21.3891, lng: 39.8579, timezone: 'AST (UTC+3)', xPercent: 54, yPercent: 48 },
  { name: 'Madinah', country: 'Saudi Arabia', lat: 24.5247, lng: 39.5692, timezone: 'AST (UTC+3)', xPercent: 53.5, yPercent: 45 },
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357, timezone: 'EEST (UTC+3)', xPercent: 51, yPercent: 40 },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lng: 28.9784, timezone: 'TRT (UTC+3)', xPercent: 52, yPercent: 32 },
  { name: 'Dubai', country: 'UAE', lat: 25.2048, lng: 55.2708, timezone: 'GST (UTC+4)', xPercent: 59, yPercent: 45 },
  { name: 'Karachi', country: 'Pakistan', lat: 24.8607, lng: 67.0011, timezone: 'PKT (UTC+5)', xPercent: 63, yPercent: 46 },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2088, lng: 106.8456, timezone: 'WIB (UTC+7)', xPercent: 74, yPercent: 68 },
  { name: 'Kuala Lumpur', country: 'Malaysia', lat: 3.1390, lng: 101.6869, timezone: 'MYT (UTC+8)', xPercent: 73, yPercent: 54 },
  { name: 'London', country: 'UK', lat: 51.5074, lng: -0.1278, timezone: 'GMT (UTC+0)', xPercent: 44, yPercent: 28 },
  { name: 'New York', country: 'USA', lat: 40.7128, lng: -74.0060, timezone: 'EST (UTC-5)', xPercent: 23, yPercent: 35 }
];

export const GlobalPrayerMap: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<WorldCityStatus>(WORLD_CITIES[0]);
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const schedule = getPrayerSchedule(selectedCity.name, year, month);

  return (
    <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-800/80 pb-6 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-700 px-3.5 py-1 rounded-full text-emerald-300 text-xs font-bold">
            <Globe className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>Real-Time Global Time Zones & Prayer Tracker</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Global Prayer Map</h2>
          <p className="text-xs text-slate-300">
            Click on any global Islamic hub to view live daily prayer timetables and current status across international time zones.
          </p>
        </div>

        <div className="px-4 py-2 bg-slate-950 border border-emerald-900 rounded-2xl flex items-center space-x-3 text-xs">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Selected City: <strong className="text-amber-400">{selectedCity.name}, {selectedCity.country}</strong> ({selectedCity.timezone})</span>
        </div>
      </div>

      {/* Interactive Map Visual Representation */}
      <div className="relative w-full h-80 sm:h-96 rounded-3xl bg-slate-950 border border-emerald-900 overflow-hidden shadow-inner flex items-center justify-center p-4">
        {/* Stylized World Map Grid Background */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1600" 
            alt="World Map Background" 
            className="w-full h-full object-cover filter brightness-50 grayscale"
          />
        </div>

        {/* City Pulsing Nodes */}
        {WORLD_CITIES.map(city => {
          const isSelected = selectedCity.name === city.name;
          return (
            <div
              key={city.name}
              style={{ left: `${city.xPercent}%`, top: `${city.yPercent}%` }}
              onClick={() => setSelectedCity(city)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
            >
              <div className={`relative flex items-center justify-center w-8 h-8 rounded-full transition-transform ${isSelected ? 'scale-125' : 'hover:scale-110'}`}>
                <span className={`absolute w-full h-full rounded-full opacity-75 animate-ping ${isSelected ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
                <span className={`relative w-4 h-4 rounded-full border-2 ${isSelected ? 'bg-amber-400 border-white' : 'bg-emerald-500 border-slate-950'}`}></span>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap shadow-xl pointer-events-none">
                {city.name} ({city.timezone})
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected City Prayer Schedule Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
        <div className="bg-slate-950 border border-emerald-900/80 rounded-2xl p-4 text-center space-y-1">
          <Sunrise className="w-5 h-5 text-amber-400 mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Fajr</p>
          <p className="text-sm font-black text-white">{schedule.fajr}</p>
        </div>
        <div className="bg-slate-950 border border-emerald-900/80 rounded-2xl p-4 text-center space-y-1">
          <Sun className="w-5 h-5 text-amber-400 mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Sunrise</p>
          <p className="text-sm font-black text-white">{schedule.sunrise}</p>
        </div>
        <div className="bg-slate-950 border border-emerald-900/80 rounded-2xl p-4 text-center space-y-1">
          <Clock className="w-5 h-5 text-emerald-400 mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Dhuhr</p>
          <p className="text-sm font-black text-white">{schedule.dhuhr}</p>
        </div>
        <div className="bg-slate-950 border border-emerald-900/80 rounded-2xl p-4 text-center space-y-1">
          <Sun className="w-5 h-5 text-orange-400 mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Asr</p>
          <p className="text-sm font-black text-white">{schedule.asr}</p>
        </div>
        <div className="bg-slate-950 border border-emerald-900/80 rounded-2xl p-4 text-center space-y-1">
          <Sunset className="w-5 h-5 text-rose-400 mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Maghrib</p>
          <p className="text-sm font-black text-white">{schedule.maghrib}</p>
        </div>
        <div className="bg-slate-950 border border-emerald-900/80 rounded-2xl p-4 text-center space-y-1">
          <Moon className="w-5 h-5 text-blue-400 mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Isha</p>
          <p className="text-sm font-black text-white">{schedule.isha}</p>
        </div>
      </div>

    </div>
  );
};
