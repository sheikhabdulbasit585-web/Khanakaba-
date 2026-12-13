import React from 'react';
import { PortalId } from '../types';
import { Shield, Smartphone, ExternalLink, ArrowRight } from 'lucide-react';

interface FooterProps {
  setCurrentPortal: (portal: PortalId) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPortal }) => {
  const handlePortalSelect = (id: PortalId) => {
    setCurrentPortal(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t-2 border-neutral-800 text-neutral-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        
        {/* Brand Header & Quick Intro */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 border-b border-neutral-800 gap-6">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center font-black text-xl font-arabic shadow-sm">
              ك
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-lg font-black text-white uppercase tracking-widest">PROJECT TAGDEED</h4>
                <span className="text-[10px] bg-neutral-900 border border-neutral-700 text-neutral-300 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  13 Portals
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-bold uppercase tracking-wider">
                All features and data are housed exclusively inside the 13 core portal sections
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setCurrentPortal('downloads')}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-white text-black font-black text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors shadow-sm cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download Android APK</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <div className="border border-neutral-800 bg-[#0d0d0d] px-3.5 py-2 rounded-xl text-[11px] text-neutral-300 flex items-center space-x-2">
              <Shield className="w-3.5 h-3.5 text-white flex-shrink-0" />
              <span>sheikhabdulbasit585@gmail.com</span>
            </div>
          </div>
        </div>

        {/* 13 Core Portals Direct Directory Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Group 1: Sanctuaries */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-widest border-b border-neutral-800 pb-2">
              1. Sanctuaries Portals
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handlePortalSelect('live-kaaba')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">1. Live Kaaba</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('live-madinah')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">2. Live Madina</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Group 2: Sacred Scriptures */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-widest border-b border-neutral-800 pb-2">
              2. Scripture Portals
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handlePortalSelect('quran')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">3. Holy Quran & Imams</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('tilawat')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">4. Islamic Tilawat Audio Vault</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('hadith')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">5. Hadith Collection (10K)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('hisnul-muslim')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">6. Hisnul Muslim</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Group 3: Spiritual Tools & AI */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-widest border-b border-neutral-800 pb-2">
              3. Spiritual Tools & AI
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handlePortalSelect('tasbeeh')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">7. Digital Tasbeeh Counter</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('islamic-content-studio')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">8. Islamic Content Studio</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('quiz')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">9. Islamic Quiz Portal</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('islamic-knowledge-hub')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">10. Knowledge Hub</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('ai-dream')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">11. AI Dream Interpreter</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Group 4: Apps, Support & Policies */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-widest border-b border-neutral-800 pb-2">
              4. Apps, Support & Info
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handlePortalSelect('islamic-apps-content')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">12. Islamic Apps</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePortalSelect('support')}
                  className="hover:text-white transition-colors text-left flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-neutral-300 group-hover:text-white uppercase tracking-wider">13. Support & Legal</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Closing Copyright */}
        <div className="border-t border-neutral-800 pt-8 text-center space-y-3 font-mono text-[11px] text-neutral-500">
          <p className="text-neutral-300 font-arabic text-sm italic">
            "جَعَلَ اللَّهُ الْكَعْبَةَ الْبَيْتَ الْحَرَامَ قِيَامًا لِّلنَّاسِ"
          </p>
          <p className="uppercase tracking-widest">
            © 2027 PROJECT TAGDEED. ALL RIGHTS RESERVED. ALL DATA & FEATURES RESIDE INSIDE THE 13 PORTALS.
          </p>
        </div>

      </div>
    </footer>
  );
};
