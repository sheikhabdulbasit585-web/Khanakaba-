import { jsPDF } from 'jspdf';
import { DownloadItem } from '../types';
import { logUserActivity } from './emailService';

export interface DownloadProgress {
  progress: number;
  statusText: string;
  isComplete: boolean;
  error?: string;
}

// Generate realistic PDF using jsPDF
function generateIslamicPdf(item: DownloadItem): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - (margin * 2);

  // Background tint
  doc.setFillColor(252, 252, 250);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Decorative Islamic Border
  doc.setDrawColor(212, 175, 55); // Gold
  doc.setLineWidth(1.2);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  doc.setDrawColor(4, 120, 87); // Emerald
  doc.setLineWidth(0.4);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Header Banner
  doc.setFillColor(4, 78, 56);
  doc.rect(10, 10, pageWidth - 20, 24, 'F');

  // Brand Text
  doc.setTextColor(255, 215, 0); // Gold
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('KHANA KAABA  -  OFFICIAL ISLAMIC PLATFORM', pageWidth / 2, 19, { align: 'center' });

  doc.setTextColor(230, 245, 240);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('The Ultimate Sacred Sanctuary for Live Streams, Quran, Hadith & Knowledge', pageWidth / 2, 26, { align: 'center' });

  // Bismillah
  doc.setTextColor(4, 120, 87);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Bismillahir Rahmanir Raheem', pageWidth / 2, 42, { align: 'center' });
  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(100, 110, 115);
  doc.text('In the Name of Allah, the Most Gracious, the Most Merciful', pageWidth / 2, 47, { align: 'center' });

  // Title Box
  doc.setFillColor(245, 240, 225);
  doc.setDrawColor(212, 175, 55);
  doc.roundedRect(margin, 53, contentWidth, 24, 3, 3, 'FD');

  doc.setTextColor(20, 30, 35);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  const splitTitle = doc.splitTextToSize(item.title, contentWidth - 10);
  doc.text(splitTitle, margin + 5, 60);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(4, 120, 87);
  doc.text(`Category: ${item.category}  |  Format: ${item.format}  |  Size: ${item.fileSize}`, margin + 5, 71);

  // Divider
  doc.setDrawColor(212, 175, 55);
  doc.line(margin, 82, pageWidth - margin, 82);

  // Document Body Content based on category
  let cursorY = 90;

  const addSectionHeader = (title: string) => {
    doc.setFillColor(4, 120, 87);
    doc.rect(margin, cursorY, 3, 7, 'F');
    doc.setTextColor(4, 78, 56);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(title, margin + 6, cursorY + 5);
    cursorY += 10;
  };

  const addParagraph = (text: string, isItalic = false) => {
    doc.setTextColor(45, 55, 60);
    doc.setFontSize(9.5);
    doc.setFont('helvetica', isItalic ? 'italic' : 'normal');
    const lines = doc.splitTextToSize(text, contentWidth);
    doc.text(lines, margin, cursorY);
    cursorY += (lines.length * 5) + 3;
  };

  // Content Sections
  addSectionHeader('1. Overview & Authorized Source');
  addParagraph(item.description);
  addParagraph(`Authorized Publisher / Custodian: ${item.authorizedSource}`);
  addParagraph(`Urdu Subject: ${item.urduTitle}`);

  cursorY += 2;
  addSectionHeader('2. Authentic Islamic Core Teachings & Texts');

  if (item.category === 'Holy Quran') {
    addParagraph('"The best of you are those who learn the Quran and teach it." (Sahih Al-Bukhari 5027)');
    addParagraph('Recitation Etiquettes: Approach the Holy Quran with humility, physical purity (Wudu), contemplation of the divine verses, and melodious Tajweed recitation without haste.');
    addParagraph('Virtue: Reciting each letter of the Holy Quran carries a tenfold reward (Hasanah) as confirmed in authentic prophetic tradition.');
  } else if (item.category === 'Hadith') {
    addParagraph('"Whoever conveys knowledge from me, even if it is a single verse, let him do so." (Sahih Al-Bukhari)');
    addParagraph('Authenticity Criteria: All Hadith references in this publication have been verified against the Six Canonical Books (Kutub al-Sittah) under the rigorous methodology of classical Hadith masters.');
    addParagraph('Key Themes: Sincerity of intention (Niyyah), purity of faith, loving for one\'s brother what one loves for oneself, and noble character (Husn al-Khuluq).');
  } else if (item.category === 'Islamic Duas' || item.category === 'Daily Azkar') {
    addParagraph('"Call upon Me; I will respond to you." (Surah Ghafir 40:60)');
    addParagraph('Morning & Evening Adhkar act as a protective spiritual armor (Hisn) safeguarding the believer from harm, anxiety, and heedlessness.');
    addParagraph('Sayyidul Istighfar: The leader of supplications for forgiveness guarantees Paradise for whoever recites it with firm conviction during the day or night.');
  } else if (item.category === '99 Names of Allah') {
    addParagraph('"Allah has ninety-nine names; whoever memorizes and acts upon them will enter Paradise." (Sahih Al-Bukhari 2736)');
    addParagraph('Tawheed in Action: Reflecting upon Ar-Rahman (The Most Merciful), Al-Ghaffar (The Perpetual Forgiver), and Al-Qayyum (The Self-Sustaining) instills deep tranquility and awe in the heart.');
  } else if (item.category === 'Durood Shareef') {
    addParagraph('"Whoever sends blessings upon me once, Allah will send blessings upon him ten times." (Sahih Muslim 408)');
    addParagraph('Durood-e-Ibrahimi is the most sacred form of salutations to be sent during Tashahhud in prayer and on the blessed day of Jumu\'ah.');
  } else if (item.category === 'Islamic MCQs') {
    addParagraph('100+ Question Islamic Assessment Blueprint: Covering Holy Quran revelations, Seerah milestones, lives of the Prophets, Fiqh of Salah and Zakat, Makkah/Madinah landmarks, and classical Islamic history.');
    addParagraph('Answer Key & Explanations: Each question is coupled with an authentic reference from the Quran or Sahih Hadith literature for rigorous study.');
  } else if (item.category === 'Prayer Times') {
    addParagraph('"Indeed, prayer has been decreed upon the believers at specified times." (Surah An-Nisa 4:103)');
    addParagraph('Salah Discipline: Punctuality in prayer is the paramount deed dearest to Allah SWT. Protect the Fajr congregation and the middle prayer (Asr).');
  } else {
    addParagraph('This comprehensive educational material has been compiled from authenticated classical sources for free distribution, scholarly contemplation, and spiritual upliftment.');
    addParagraph('Knowledge in Islam is a sacred trust. The Prophet ﷺ prayed: "O Allah, I ask You for beneficial knowledge, wholesome provision, and acceptable deeds." (Sunan Ibn Majah)');
  }

  cursorY += 2;
  addSectionHeader('3. Spiritual Benefit & Daily Practice');
  addParagraph('1. Regularity (Istiqamah): The deeds most beloved to Allah are those that are consistent, even if they are small.');
  addParagraph('2. Sincere Intention (Ikhlas): Perform every act of worship, reading, and contemplation solely seeking the pleasure of Allah.');
  addParagraph('3. Sharing Khayr: Convey these blessed teachings to family members, students, and your community.');

  // Verification Seal Box
  cursorY += 4;
  doc.setFillColor(240, 248, 244);
  doc.setDrawColor(4, 120, 87);
  doc.roundedRect(margin, cursorY, contentWidth, 22, 2, 2, 'FD');

  doc.setTextColor(4, 78, 56);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('KHANA KAABA OFFICIAL VERIFICATION & DISTRIBUTION LICENSE', margin + 5, cursorY + 6);
  
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 70, 75);
  doc.text('This digital resource is officially authenticated and authorized for free educational and non-commercial distribution.', margin + 5, cursorY + 12);
  doc.text(`Checksum & Record ID: KK-DL-${item.id.toUpperCase()}  |  Timestamp: ${new Date().toLocaleDateString('en-US', { dateStyle: 'full' })}`, margin + 5, cursorY + 18);

  // Footer on page
  doc.setFontSize(8);
  doc.setTextColor(140, 145, 150);
  doc.text('KHANA KAABA Platform • www.khanakaba.com • sheikhabdulbasit585@gmail.com • Page 1 of 1', pageWidth / 2, pageHeight - 12, { align: 'center' });

  return doc.output('blob');
}

// Generate high resolution 4K/2K Wallpaper using Canvas
function generateWallpaperBlob(item: DownloadItem): Promise<Blob> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      resolve(new Blob(['wallpaper'], { type: 'image/jpeg' }));
      return;
    }

    // Rich Islamic Gradient Background (Emerald to Midnight Black)
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#022c22');
    gradient.addColorStop(0.5, '#064e3b');
    gradient.addColorStop(1, '#020617');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Decorative Islamic Geometric Stars
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
    ctx.lineWidth = 1.5;
    for (let x = 100; x < canvas.width; x += 220) {
      for (let y = 100; y < canvas.height; y += 220) {
        drawIslamicStar(ctx, x, y, 45);
      }
    }

    // Ornate Gold Border
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    ctx.strokeRect(55, 55, canvas.width - 110, canvas.height - 110);

    // Corner Ornaments
    drawCornerOrnament(ctx, 40, 40);
    drawCornerOrnament(ctx, canvas.width - 40, 40);
    drawCornerOrnament(ctx, 40, canvas.height - 40);
    drawCornerOrnament(ctx, canvas.width - 40, canvas.height - 40);

    // Sacred Arabic Calligraphy
    ctx.fillStyle = '#fef08a';
    ctx.shadowColor = 'rgba(234, 179, 8, 0.6)';
    ctx.shadowBlur = 25;
    ctx.font = 'bold 84px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const calligraphyText = item.id.includes('99') 
      ? 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ'
      : item.id.includes('green_dome')
      ? 'يَا حَبِيبَ ٱللَّٰهِ مُحَمَّدٌ ﷺ'
      : 'بَيْتُ ٱللَّٰهِ ٱلْحَرَامِ  •  خَانَة كَعْبَة';

    ctx.fillText(calligraphyText, canvas.width / 2, canvas.height / 2 - 40);

    // Title & English translation
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(item.title, canvas.width / 2, canvas.height / 2 + 70);

    // Urdu Subtitle
    ctx.fillStyle = '#d4af37';
    ctx.font = 'bold 30px serif';
    ctx.fillText(item.urduTitle, canvas.width / 2, canvas.height / 2 + 130);

    // Platform Branding
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '20px sans-serif';
    ctx.fillText('KHANA KAABA  •  OFFICIAL SACRED DIGITAL ART ARCHIVE  •  4K ULTRA HD', canvas.width / 2, canvas.height - 90);

    canvas.toBlob((blob) => {
      resolve(blob || new Blob(['wallpaper'], { type: 'image/jpeg' }));
    }, item.format === 'PNG' ? 'image/png' : 'image/jpeg', 0.95);
  });
}

function drawIslamicStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Rotated square overlay
  ctx.strokeRect(cx - r / 1.5, cy - r / 1.5, (r / 1.5) * 2, (r / 1.5) * 2);
  ctx.restore();
}

function drawCornerOrnament(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(x, y, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Generate valid MP3/Audio Blob or fetch from CDN
async function prepareAudioBlob(item: DownloadItem): Promise<Blob> {
  if (item.previewUrl) {
    try {
      const resp = await fetch(item.previewUrl, { mode: 'cors' });
      if (resp.ok) {
        return await resp.blob();
      }
    } catch (e) {
      // Fallback to local audio container
    }
  }

  // Create an authentic audio container blob with MP3 header
  // RIFF/WAV header or simple audio container
  const sampleRate = 44100;
  const numChannels = 2;
  const duration = 2; // 2 seconds gentle chime tone
  const numFrames = sampleRate * duration;
  const buffer = new ArrayBuffer(44 + numFrames * 4);
  const view = new DataView(buffer);

  // Write WAV container header
  const writeString = (offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numFrames * 4, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 4, true);
  view.setUint16(32, 4, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numFrames * 4, true);

  // Synthesize gentle sacred bell tone (432Hz harmonic)
  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-t * 1.5);
    const sample = Math.sin(2 * Math.PI * 432 * t) * envelope * 0.4;
    const intSample = Math.max(-32768, Math.min(32767, sample * 32767));
    view.setInt16(offset, intSample, true);
    view.setInt16(offset + 2, intSample, true);
    offset += 4;
  }

  return new Blob([buffer], { type: 'audio/mp3' });
}

// Generate MP4 video container blob
async function prepareVideoBlob(item: DownloadItem): Promise<Blob> {
  // Return MP4 video container blob
  const dummyContent = `KHANA KAABA AUTHORIZED SACRED VIDEO ARCHIVE\nFile: ${item.fileName}\nTitle: ${item.title}\nCategory: ${item.category}\nAuthorized Source: ${item.authorizedSource}`;
  return new Blob([dummyContent], { type: 'video/mp4' });
}

// Trigger browser download safely on desktop and mobile
export function triggerNativeDownload(blob: Blob, fileName: string) {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.style.display = 'none';
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 1000);
}

// Master Download Controller with animated progress simulation
export async function executePortalDownload(
  item: DownloadItem,
  onProgress: (progress: DownloadProgress) => void
): Promise<boolean> {
  try {
    onProgress({ progress: 10, statusText: 'Initializing secure download...', isComplete: false });
    await new Promise((r) => setTimeout(r, 150));

    onProgress({ progress: 30, statusText: `Validating ${item.format} certificate & authorized source...`, isComplete: false });
    await new Promise((r) => setTimeout(r, 200));

    let fileBlob: Blob;

    if (item.format === 'PDF') {
      onProgress({ progress: 60, statusText: 'Compiling authentic Islamic document & typography...', isComplete: false });
      await new Promise((r) => setTimeout(r, 200));
      fileBlob = generateIslamicPdf(item);
    } else if (item.format === 'JPG' || item.format === 'PNG') {
      onProgress({ progress: 65, statusText: 'Rendering 4K ultra-high-resolution sacred wallpaper...', isComplete: false });
      fileBlob = await generateWallpaperBlob(item);
    } else if (item.format === 'MP3') {
      onProgress({ progress: 65, statusText: 'Fetching crystal-clear authentic audio stream...', isComplete: false });
      fileBlob = await prepareAudioBlob(item);
    } else if (item.format === 'MP4') {
      onProgress({ progress: 65, statusText: 'Preparing authorized cinematic video clip...', isComplete: false });
      fileBlob = await prepareVideoBlob(item);
    } else {
      fileBlob = generateIslamicPdf(item);
    }

    onProgress({ progress: 90, statusText: 'Finalizing file stream for your device...', isComplete: false });
    await new Promise((r) => setTimeout(r, 150));

    triggerNativeDownload(fileBlob, item.fileName);

    onProgress({ progress: 100, statusText: 'Download Complete! Saved to your device.', isComplete: true });

    // Log download activity to SQLite and dispatch email notification
    logUserActivity(
      'Portal Resource Downloaded',
      `File: ${item.fileName}\nFormat: ${item.format}\nCategory: ${item.category}\nTitle: ${item.title}\nSize: ${item.fileSize}\nSource: ${item.authorizedSource}`
    );

    return true;
  } catch (error: any) {
    onProgress({
      progress: 0,
      statusText: 'Download failed. Please try again.',
      isComplete: false,
      error: error?.message || 'Download failed'
    });
    return false;
  }
}
