import React, { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Sparkles, Star } from 'lucide-react';

interface HolySite {
  id: string;
  name: string;
  arabicName: string;
  city: 'Makkah' | 'Madinah';
  position: { lat: number; lng: number };
  description: string;
}

const HOLY_SITES: HolySite[] = [
  {
    id: 'kaaba',
    name: 'Al-Masjid al-Haram (The Holy Kaaba)',
    arabicName: 'المسجد الحرام والكعبة المشرفة',
    city: 'Makkah',
    position: { lat: 21.4225, lng: 39.8262 },
    description: 'The holiest site in Islam, housing the Kaaba towards which all Muslims face in prayer.'
  },
  {
    id: 'safa-marwah',
    name: 'Safa and Marwah',
    arabicName: 'الصفا والمروة',
    city: 'Makkah',
    position: { lat: 21.4238, lng: 39.8277 },
    description: 'The two hills between which pilgrims perform Sa\'i during Hajj and Umrah.'
  },
  {
    id: 'jabal-nour',
    name: 'Jabal al-Nour & Cave of Hira',
    arabicName: 'جبل النور وغار حراء',
    city: 'Makkah',
    position: { lat: 21.4578, lng: 39.8587 },
    description: 'The mountain where Prophet Muhammad ﷺ received the first divine revelations of the Quran.'
  },
  {
    id: 'nabawi',
    name: 'Al-Masjid an-Nabawi',
    arabicName: 'المسجد النبوي الشريف',
    city: 'Madinah',
    position: { lat: 24.4672, lng: 39.6112 },
    description: 'The Prophet\'s Mosque in Madinah containing the blessed Rawdah and the resting place of Prophet Muhammad ﷺ.'
  },
  {
    id: 'quba',
    name: 'Masjid Quba',
    arabicName: 'مسجد قباء',
    city: 'Madinah',
    position: { lat: 24.4391, lng: 39.6277 },
    description: 'The first mosque built in Islamic history by Prophet Muhammad ﷺ upon his migration to Madinah.'
  },
  {
    id: 'uhud',
    name: 'Mount Uhud & Shuhada Cemetery',
    arabicName: 'جبل أحد ومقبرة الشهداء',
    city: 'Madinah',
    position: { lat: 24.5054, lng: 39.6191 },
    description: 'The historic site of the Battle of Uhud and resting place of Hamza ibn Abdul-Muttalib (RA).'
  }
];

export const PilgrimageMap: React.FC = () => {
  const [selectedSite, setSelectedSite] = useState<HolySite | null>(HOLY_SITES[0]);
  const [activeCity, setActiveCity] = useState<'All' | 'Makkah' | 'Madinah'>('All');

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const filteredSites = activeCity === 'All' 
    ? HOLY_SITES 
    : HOLY_SITES.filter(s => s.city === activeCity);

  return (
    <div className="bg-white border border-emerald-200 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8">
      
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
            <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>Google Maps Interactive Pilgrimage Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Makkah & Madinah Holy Sites Map</h2>
          <p className="text-sm text-slate-600">
            Explore sacred landmarks across Haramain Al-Sharifain with Google Maps Platform.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {['All', 'Makkah', 'Madinah'].map((city) => (
            <button
              key={city}
              onClick={() => setActiveCity(city as 'All' | 'Makkah' | 'Madinah')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeCity === city 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {city} Sites
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="w-full h-[500px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 relative">
        <APIProvider apiKey={apiKey}>
          <Map
            mapId="DEMO_MAP_ID"
            defaultCenter={{ lat: 21.4225, lng: 39.8262 }}
            defaultZoom={12}
            internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
            style={{ width: '100%', height: '100%' }}
          >
            {filteredSites.map((site) => (
              <AdvancedMarker
                key={site.id}
                position={site.position}
                onClick={() => setSelectedSite(site)}
              >
                <Pin 
                  background={site.city === 'Makkah' ? '#D97706' : '#059669'} 
                  glyphColor="#FFFFFF" 
                  borderColor="#000000" 
                />
              </AdvancedMarker>
            ))}

            {selectedSite && (
              <InfoWindow
                position={selectedSite.position}
                onCloseClick={() => setSelectedSite(null)}
              >
                <div className="p-2 space-y-1 max-w-xs text-slate-900">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase">{selectedSite.city} Landmark</span>
                  <h4 className="font-bold text-sm text-slate-900">{selectedSite.name}</h4>
                  <p className="text-xs font-arabic text-amber-700">{selectedSite.arabicName}</p>
                  <p className="text-xs text-slate-600">{selectedSite.description}</p>
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      </div>

      {/* Landmarks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredSites.map((site) => (
          <div
            key={site.id}
            onClick={() => setSelectedSite(site)}
            className={`p-5 rounded-2xl border cursor-pointer transition-all ${
              selectedSite?.id === site.id 
                ? 'bg-emerald-50 border-emerald-500 shadow-lg ring-2 ring-emerald-500/20' 
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                site.city === 'Makkah' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {site.city}
              </span>
              <Navigation className="w-4 h-4 text-emerald-600" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">{site.name}</h4>
            <p className="text-xs font-arabic text-slate-700 mt-1">{site.arabicName}</p>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">{site.description}</p>
          </div>
        ))}
      </div>

      {/* Appendix as required by GMP skill */}
      <div className="text-[11px] text-slate-400 border-t border-slate-100 pt-4 space-y-1">
        <p>• Usage of Google Maps Platform products and services may incur costs against your Google Cloud project billing account.</p>
        <p>• Products used: Maps JavaScript API, AdvancedMarkerElement, InfoWindow.</p>
        <p>• Use of this code is subject to the Google Maps Platform Terms of Service: https://cloud.google.com/maps-platform/terms</p>
      </div>

    </div>
  );
};
