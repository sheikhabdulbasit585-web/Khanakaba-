import { GoogleGenAI } from '@google/genai';
import { IslamicDailyQuote } from '../types';
import { CURATED_ISLAMIC_QUOTES } from '../data/islamicQuoteData';

export interface GenerateQuoteOptions {
  type?: 'ayah' | 'hadith' | 'any';
  theme?: string;
}

export const fetchIslamicQuoteFromGemini = async (options: GenerateQuoteOptions = {}): Promise<IslamicDailyQuote> => {
  const chosenType = options.type || (Math.random() > 0.5 ? 'ayah' : 'hadith');
  const themes = [
    'Patience in Hardship (Sabr)',
    'Gratitude to Allah (Shukr)',
    'Sincerity of Heart (Ikhlas)',
    'Mercy and Compassion for Creation',
    'Trust and Reliance on Allah (Tawakkul)',
    'Seeking Forgiveness (Istighfar)',
    'Kindness to Parents and Kinship',
    'Humility and Noble Character (Husn al-Khuluq)',
    'Virtue of Daily Prayer and Dhikr',
    'Charity and Helping the Needy'
  ];
  const chosenTheme = options.theme || themes[Math.floor(Math.random() * themes.length)];

  // Read API key from localStorage or Vite environment variable
  const apiKey = (typeof window !== 'undefined' ? localStorage.getItem('noor_gemini_api_key') : '') || 
    (import.meta as any).env?.VITE_GEMINI_API_KEY || 
    '';

  const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key' });

  const prompt = `
You are a respected, authentic Islamic scholar.
Provide ONE strictly authentic ${chosenType === 'ayah' ? 'Quranic Ayah' : 'Sahih Hadith (from Sahih Al-Bukhari, Sahih Muslim, Jami At-Tirmidhi, or Sunan Abu Dawud)'} related to the theme: "${chosenTheme}".

CRITICAL ISLAMIC VERIFICATION RULES:
1. Provide the exact Arabic text with complete and beautiful Tashkeel (diacritical vowel marks).
2. For Quran: State the exact Surah Name, Surah Number, and Ayah Number (e.g., "Surah Al-Baqarah (2:152)").
3. For Hadith: State the exact canonical Book Name, Hadith Number, and chapter name.
4. Provide a clear, eloquent, and accurate English translation.
5. Provide a touching, spiritually uplifting 1-2 sentence reflection or practical life lesson.
6. Return STRICTLY a valid JSON object matching the exact schema below, with NO markdown backticks, NO markdown formatting, and NO extra introductory or concluding text.

Schema:
{
  "type": "${chosenType === 'any' ? 'ayah' : chosenType}",
  "arabic": "Exact Arabic text with Tashkeel",
  "english": "Eloquent English translation",
  "reference": "Exact Surah & Ayah or Hadith collection number",
  "source": "${chosenType === 'ayah' ? 'The Noble Quran' : 'Sahih Al-Bukhari / Sahih Muslim'}",
  "theme": "${chosenTheme}",
  "reflection": "Practical spiritual reflection in 1-2 sentences"
}
`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt
  });

  const rawText = response.text || '';
  
  // Clean markdown fences if any
  const cleaned = rawText
    .replace(/^```json/im, '')
    .replace(/^```/im, '')
    .replace(/```$/im, '')
    .trim();

  const parsed = JSON.parse(cleaned);

  const newQuote: IslamicDailyQuote = {
    id: `quote_gemini_${Date.now()}`,
    type: parsed.type === 'ayah' || parsed.type === 'hadith' ? parsed.type : 'ayah',
    arabic: parsed.arabic || 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    english: parsed.english || 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    reference: parsed.reference || 'Surah Al-Baqarah (2:152)',
    source: parsed.source || 'The Noble Quran',
    theme: parsed.theme || chosenTheme,
    reflection: parsed.reflection || 'Turn your heart to Allah with humility, gratitude, and persistent prayer.',
    dateGenerated: new Date().toISOString().slice(0, 10)
  };

  // Cache to localStorage
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('noor_daily_islamic_quote', JSON.stringify(newQuote));
    } catch (e) {
      // storage quota or disabled
    }
  }

  return newQuote;
};
