import React, { useState } from 'react';
import { DownloadItem } from '../types';
import { executePortalDownload, DownloadProgress } from '../utils/downloadEngine';
import { 
  X, Download, FileText, Music, Video, Image, CheckCircle, 
  AlertCircle, ShieldCheck, HardDrive, Share2, Play, Pause, Volume2, Sparkles, ExternalLink 
} from 'lucide-react';

interface DownloadModalProps {
  item: DownloadItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ item, isOpen, onClose }) => {
  const [downloadProgress, setDownloadProgress] = useState<DownloadProgress | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [audioEl, setAudioEl] = useState<HTMLAudioElement | null>(null);

  if (!isOpen || !item) return null;

  const handleStartDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadProgress({ progress: 5, statusText: 'Connecting to authorized repository...', isComplete: false });

    await executePortalDownload(item, (p) => {
      setDownloadProgress(p);
    });

    setIsDownloading(false);
  };

  const handleToggleAudio = () => {
    if (!item.previewUrl) return;
    if (isPlayingAudio && audioEl) {
      audioEl.pause();
      setIsPlayingAudio(false);
    } else {
      const audio = audioEl || new Audio(item.previewUrl);
      if (!audioEl) setAudioEl(audio);
      audio.play().catch(() => {});
      audio.onended = () => setIsPlayingAudio(false);
      setIsPlayingAudio(true);
    }
  };

  const getFormatBadgeColor = (format: string) => {
    switch (format) {
      case 'PDF': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'MP3': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'MP4': return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'JPG':
      case 'PNG': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default: return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'PDF': return <FileText className="w-5 h-5 text-rose-400" />;
      case 'MP3': return <Music className="w-5 h-5 text-emerald-400" />;
      case 'MP4': return <Video className="w-5 h-5 text-blue-400" />;
      case 'JPG':
      case 'PNG': return <Image className="w-5 h-5 text-amber-400" />;
      default: return <HardDrive className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-emerald-800/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950/80 border-b border-emerald-800/60 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/60 border border-emerald-500/40 flex items-center justify-center shadow-lg">
              {getFormatIcon(item.format)}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${getFormatBadgeColor(item.format)}`}>
                  {item.format} File
                </span>
                <span className="text-[11px] text-amber-400/90 font-medium">
                  {item.category}
                </span>
              </div>
              <h3 className="text-base font-bold text-white tracking-wide truncate max-w-xs sm:max-w-md">
                Official Portal Download
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              if (audioEl) audioEl.pause();
              onClose();
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Title & Urdu */}
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white leading-snug">
              {item.title}
            </h2>
            <p className="text-base font-arabic text-amber-300/90 leading-relaxed text-right">
              {item.urduTitle}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              {item.description}
            </p>
          </div>

          {/* Media Preview if available */}
          {item.thumbnailUrl && (
            <div className="relative h-44 rounded-2xl overflow-hidden border border-emerald-900/60 shadow-inner group">
              <img 
                src={item.thumbnailUrl} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-3">
                <span className="text-[11px] font-semibold text-white/90 bg-slate-900/80 px-2.5 py-1 rounded-lg backdrop-blur-md">
                  Preview Graphic • {item.format}
                </span>
              </div>
            </div>
          )}

          {/* Audio Preview Player if MP3 */}
          {item.format === 'MP3' && item.previewUrl && (
            <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-800/60 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleToggleAudio}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-slate-950 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                >
                  {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <div>
                  <p className="text-xs font-bold text-white">Auditory Sample Stream</p>
                  <p className="text-[10px] text-emerald-400">
                    {isPlayingAudio ? 'Now Streaming Audio...' : 'Click to preview audio snippet before downloading'}
                  </p>
                </div>
              </div>
              <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
            </div>
          )}

          {/* File Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-950 border border-emerald-900/60">
              <p className="text-[10px] uppercase font-bold text-slate-400">File Name</p>
              <p className="text-xs font-mono font-semibold text-slate-200 truncate mt-0.5" title={item.fileName}>
                {item.fileName}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-emerald-900/60">
              <p className="text-[10px] uppercase font-bold text-slate-400">File Size</p>
              <p className="text-xs font-semibold text-amber-400 mt-0.5">
                {item.fileSize}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-emerald-900/60 col-span-2 sm:col-span-1">
              <p className="text-[10px] uppercase font-bold text-slate-400">Total Downloads</p>
              <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                {item.downloadsCount.toLocaleString()} verified
              </p>
            </div>
          </div>

          {/* Authorized Source Verification */}
          <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 flex items-start space-x-3 text-xs">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-300">Authorized Distribution & Free License</p>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Verified authentic source: <span className="text-amber-300 font-semibold">{item.authorizedSource}</span>. Suitable for offline reading, printing, and mobile listening.
              </p>
            </div>
          </div>

          {/* Download Progress Bar */}
          {downloadProgress && (
            <div className="space-y-2 pt-2 animate-fadeIn">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className={downloadProgress.isComplete ? 'text-emerald-400' : 'text-amber-300'}>
                  {downloadProgress.statusText}
                </span>
                <span className="font-mono text-slate-300">
                  {downloadProgress.progress}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-950 border border-emerald-900 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 rounded-full ${
                    downloadProgress.isComplete 
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' 
                      : 'bg-gradient-to-r from-amber-500 to-amber-400'
                  }`}
                  style={{ width: `${downloadProgress.progress}%` }}
                ></div>
              </div>
              {downloadProgress.isComplete && (
                <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/80 text-emerald-300 text-xs flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>File downloaded successfully to your device! (Authorized Khana Kaba Release)</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Actions Footer */}
        <div className="px-6 py-4 bg-slate-950/90 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-slate-400 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Mobile-friendly direct download</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(`${item.title} - Available on ISLAM IS ONE`);
                  setIsCopied(true);
                  setTimeout(() => setIsCopied(false), 2500);
                }
              }}
              className="px-3 py-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors text-xs font-semibold flex items-center space-x-1.5"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
              {isCopied && <span className="text-[10px] text-emerald-400 font-bold">Copied!</span>}
            </button>

            <button
              onClick={handleStartDownload}
              disabled={isDownloading}
              className={`flex-1 sm:flex-initial px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-lg ${
                isDownloading
                  ? 'bg-amber-600/50 text-slate-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 shadow-amber-500/20 hover:scale-105'
              }`}
            >
              <Download className={`w-4 h-4 ${isDownloading ? 'animate-bounce' : ''}`} />
              <span>{isDownloading ? 'Downloading...' : `Download ${item.format} (${item.fileSize})`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
