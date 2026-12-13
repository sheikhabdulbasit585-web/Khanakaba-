import React, { useState } from 'react';
import { Shield, Download, CheckCircle2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { triggerNativeDownload } from '../utils/downloadEngine';

export const PrivacyPolicyPortal: React.FC = () => {
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadCompliancePdf = () => {
    setDownloadingPdf(true);
    setTimeout(() => {
      try {
        const doc = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 15;
        const contentWidth = pageWidth - (margin * 2);

        // Background
        doc.setFillColor(252, 252, 250);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');

        // Border
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(1.2);
        doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

        // Header Banner
        doc.setFillColor(4, 78, 56);
        doc.rect(10, 10, pageWidth - 20, 22, 'F');

        doc.setTextColor(255, 215, 0);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('PROJECT TAGDEED  -  PRIVACY & COMPLIANCE REPORT', pageWidth / 2, 18, { align: 'center' });

        doc.setTextColor(230, 245, 240);
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'normal');
        doc.text('Official Data Encryption Standards, GDPR Rights & Shariah Governance', pageWidth / 2, 25, { align: 'center' });

        let cursorY = 40;
        const addSection = (title: string, text: string) => {
          doc.setTextColor(4, 78, 56);
          doc.setFontSize(11);
          doc.setFont('helvetica', 'bold');
          doc.text(title, margin, cursorY);
          cursorY += 6;

          doc.setTextColor(45, 55, 60);
          doc.setFontSize(9);
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(text, contentWidth);
          doc.text(lines, margin, cursorY);
          cursorY += (lines.length * 5) + 6;
        };

        addSection('1. Website Usage Instructions', 'Welcome to PROJECT TAGDEED. Users must navigate through the 12 core portals to access live broadcasts, Holy Quran recitations, Hadith collections, and spiritual tools. All audio and video streams are provided for personal spiritual enrichment and educational use.');
        addSection('2. Information Collection & Data Encryption', 'PROJECT TAGDEED collects minimal user information strictly required for user accounts, newsletter subscriptions, and support messages, such as your name and email address. All transmitted records are encrypted using industry-standard SSL/TLS transport encryption and stored securely in isolated database partitions.');
        addSection('3. Admin Contact & Support (WhatsApp: 03036954232)', 'For direct assistance, inquiries, or feedback, users can contact the platform administrator via WhatsApp at 03036954232 or via official email at sheikhabdulbasit585@gmail.com.');
        addSection('4. Use of Cookies and Local Storage', 'We use local storage cookies to maintain your tasbeeh counter history, Quran bookmarks, daily Khatam progress, and user preferences securely on your device.');
        addSection('5. Third-Party Services & GDPR Compliance', 'We integrate authorized YouTube embeds for Live Kaaba, Live Madinah, and Ziyarat video streams, alongside verified Islamic APIs for Quran text, audio, and prayer times, operating in strict alignment with GDPR data minimization and consent standards.');
        addSection('6. Account Deletion and Data Rights', 'Users may request complete account data deletion or review their synced profile records at any time through their user profile or by contacting admin via WhatsApp (03036954232).');

        const pdfBlob = doc.output('blob');
        triggerNativeDownload(pdfBlob, 'PROJECT_TAGDEED_Privacy_Compliance_Report.pdf');
        setDownloadSuccess(true);
      } catch (err) {
        console.error(err);
      } finally {
        setDownloadingPdf(false);
      }
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-800/80 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-bold">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>User Data & Protection</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Privacy Policy</h1>
          <p className="text-sm text-slate-300">Last updated: November 2026</p>
        </div>

        <button
          onClick={handleDownloadCompliancePdf}
          disabled={downloadingPdf}
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>{downloadingPdf ? 'Generating PDF Report...' : downloadSuccess ? '✓ PDF Downloaded' : 'Export Compliance PDF'}</span>
        </button>
      </div>

      <div className="bg-slate-900 border border-emerald-950 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
        
        {/* Interactive Compliance Selector */}
        <div className="bg-zinc-950 border border-emerald-900/60 p-6 rounded-2xl space-y-4">
          <div className="flex items-center space-x-2 text-amber-400">
            <Shield className="w-5 h-5" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Interactive Security & Compliance Standards</h3>
          </div>
          <p className="text-xs text-slate-400">Select a standard below to inspect our cryptographic protocols and ethical governance framework:</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'encryption', title: '1. AES-256 & SSL Encryption', desc: 'End-to-end transport layer security and secure Firestore database storage.' },
              { id: 'gdpr', title: '2. GDPR & Data Privacy Rights', desc: 'Right to access, correct, export, or permanently delete user profile data.' },
              { id: 'shariah', title: '3. Islamic Ethics & Amanah', desc: 'Shariah-compliant digital stewardship, honesty, and user trust governance.' },
            ].map((tab, idx) => (
              <div key={tab.id} className="bg-slate-900 border border-emerald-950 p-4 rounded-xl space-y-2 hover:border-emerald-500/40 transition-colors">
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Standard #0{idx + 1}</span>
                <h4 className="font-bold text-white text-xs">{tab.title}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">{tab.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="text-base font-bold text-white">1. Website Usage Instructions</h3>
        <p>
          Welcome to PROJECT TAGDEED. Users must navigate through the 12 core portals to access live broadcasts, Holy Quran recitations, Hadith collections, and spiritual tools. All audio and video streams are provided for personal spiritual enrichment and educational use.
        </p>

        <h3 className="text-base font-bold text-white">2. Information Collection & Data Encryption</h3>
        <p>
          PROJECT TAGDEED collects minimal user information strictly required for user accounts, newsletter subscriptions, and support messages, such as your name and email address. All transmitted records are encrypted using industry-standard <strong>SSL/TLS transport encryption</strong> and stored securely in isolated database partitions.
        </p>

        <h3 className="text-base font-bold text-white">3. Admin Contact & Support (WhatsApp: 03036954232)</h3>
        <p>
          For direct assistance, inquiries, or feedback, users can contact the platform administrator via WhatsApp at <strong>03036954232</strong> or via official email at sheikhabdulbasit585@gmail.com.
        </p>

        <h3 className="text-base font-bold text-white">4. Use of Cookies and Local Storage</h3>
        <p>
          We use local storage cookies to maintain your tasbeeh counter history, Quran bookmarks, daily Khatam progress, and user preferences securely on your device.
        </p>

        <h3 className="text-base font-bold text-white">5. Third-Party Services & GDPR Compliance</h3>
        <p>
          We integrate authorized YouTube embeds for Live Kaaba, Live Madinah, and Ziyarat video streams, alongside verified Islamic APIs for Quran text, audio, and prayer times, operating in strict alignment with GDPR data minimization and consent standards.
        </p>

        <h3 className="text-base font-bold text-white">6. Account Deletion and Data Rights</h3>
        <p>
          Users may request complete account data deletion or review their synced profile records at any time through their user profile or by contacting admin via WhatsApp (03036954232).
        </p>
      </div>
    </div>
  );
};
