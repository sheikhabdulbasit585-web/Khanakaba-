import React from 'react';
import { Shield } from 'lucide-react';

export const TermsPortal: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-950/80 border border-amber-800/80 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold">
          <Shield className="w-4 h-4 text-amber-400" />
          <span>Website Guidelines</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Terms & Conditions</h1>
        <p className="text-sm text-slate-300">Last updated: November 2026</p>
      </div>

      <div className="bg-slate-900 border border-emerald-950 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <h3 className="text-base font-bold text-white">1. Acceptance of Terms</h3>
        <p>By accessing PROJECT TAGDEED, you agree to abide by these terms and use the platform for lawful Islamic educational and spiritual purposes.</p>

        <h3 className="text-base font-bold text-white">2. Copyright and Quranic Content</h3>
        <p>All Uthmani Quranic text, audio recitations, and historical articles are curated with utmost accuracy and verified sources. Users must respect religious texts and copyrights.</p>

        <h3 className="text-base font-bold text-white">3. External YouTube Links</h3>
        <p>Ziyarat live streams and videos are embedded via official YouTube players. We do not host copyrighted video files on our servers.</p>

        <h3 className="text-base font-bold text-white">4. Disclaimer</h3>
        <p>While we strive for absolute accuracy in prayer times and Islamic history, users should verify local sighting or official authorities when necessary.</p>
      </div>
    </div>
  );
};
