import React from 'react';
import { Shield } from 'lucide-react';

export const PrivacyPolicyPortal: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-800/80 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-bold">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>User Data & Protection</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Privacy Policy</h1>
        <p className="text-sm text-slate-300">Last updated: November 2026</p>
      </div>

      <div className="bg-slate-900 border border-emerald-950 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <h3 className="text-base font-bold text-white">1. Information Collection</h3>
        <p>KHANA KABA collects minimal user information strictly required for user accounts, newsletter subscriptions, and support messages, such as your name and email address.</p>

        <h3 className="text-base font-bold text-white">2. Use of Cookies and Analytics</h3>
        <p>We use local storage and standard cookies to maintain your tasbeeh history, Quran bookmarks, and preferences. Analytics are maintained in strict accordance with privacy regulations.</p>

        <h3 className="text-base font-bold text-white">3. Third-Party Services</h3>
        <p>We integrate authorized YouTube embeds for Ziyarat video streams and verified Islamic APIs for Quran text and audio.</p>

        <h3 className="text-base font-bold text-white">4. Account Deletion</h3>
        <p>Users may request complete account data deletion at any time by contacting support@noorekaaba.com.</p>
      </div>
    </div>
  );
};
