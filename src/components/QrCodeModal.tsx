import React from 'react';
import { X, QrCode, Download, Smartphone } from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  apkUrl?: string;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ isOpen, onClose, apkUrl = 'https://median.co/share/yeqoork#apk' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-6 text-center">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <QrCode className="w-5 h-5" />
            <span>Scan to Install Android APK</span>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl inline-block shadow-inner mx-auto">
          {/* Simulated QR Code using visual grid / SVG or image */}
          <div className="w-48 h-48 bg-slate-950 rounded-xl flex flex-col items-center justify-center p-4 text-white space-y-2">
            <Smartphone className="w-16 h-16 text-amber-400 animate-pulse" />
            <p className="text-[10px] font-mono text-amber-300">SCAN VIA MOBILE CAMERA</p>
            <p className="text-[9px] text-slate-400">PROJECT TAGDEED APK</p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-slate-300">Point your smartphone camera at the screen to instantly download and install the official APK app.</p>
          <a
            href={apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 hover:from-amber-400 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Direct APK Download Link</span>
          </a>
        </div>
      </div>
    </div>
  );
};
