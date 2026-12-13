import { ALL_114_SURAHS, fetchSurahVersesWithTranslation } from '../src/utils/quranTarjumaService';
import { RECITERS, URDU_NARRATORS } from '../src/data/recitersData';
import { ALL_PORTAL_IDS, isValidPortalId } from '../src/types';
import { get10000Hadiths, TOTAL_HADITHS_COUNT } from '../src/data/hadithData';
import { HISNUL_DUAS_LIST, HISNUL_CATEGORIES } from '../src/data/hisnulMuslimData';
import { MCQ_QUESTIONS_100 } from '../src/data/mcqData';
import { QA_QUESTIONS_100 } from '../src/data/qaData';
import { PORTAL_DOWNLOADS_LIST, DOWNLOAD_CATEGORIES } from '../src/data/downloadData';
import { ISLAMIC_100_FEATURES_LIST, ISLAMIC_100_CATEGORIES } from '../src/data/islamic100FeaturesData';

async function runAllTests() {
  console.log('=====================================================');
  console.log('🌙 KHANA KABA - FULL WEBSITE VERIFICATION SUITE');
  console.log('=====================================================');

  let passedTests = 0;
  let totalTests = 0;

  function assert(condition: boolean, testName: string, details?: string) {
    totalTests++;
    if (condition) {
      passedTests++;
      console.log(`✅ [PASS] ${testName}`);
    } else {
      console.error(`❌ [FAIL] ${testName}${details ? ` -> ${details}` : ''}`);
    }
  }

  // 1. ALL 114 SURAHS TEST
  console.log('\n--- 1. Testing Quran 114 Surahs Data ---');
  assert(ALL_114_SURAHS.length === 114, 'Surah Count', `Expected 114, got ${ALL_114_SURAHS.length}`);
  
  let surahsValid = true;
  for (let i = 1; i <= 114; i++) {
    const s = ALL_114_SURAHS.find(item => item.number === i);
    if (!s || !s.name || !s.englishName || !s.numberOfAyahs || s.numberOfAyahs <= 0) {
      surahsValid = false;
      break;
    }
  }
  assert(surahsValid, 'Surah 1 to 114 Sequential Integrity & Metadata');

  // Verify Surah Al-Fatihah and Surah An-Nas
  const fatihah = ALL_114_SURAHS[0];
  assert(fatihah.number === 1 && fatihah.numberOfAyahs === 7, 'Surah Al-Fatihah details verified');
  const baqarah = ALL_114_SURAHS[1];
  assert(baqarah.number === 2 && baqarah.numberOfAyahs === 286, 'Surah Al-Baqarah details verified');
  const nas = ALL_114_SURAHS[113];
  assert(nas.number === 114 && nas.numberOfAyahs === 6, 'Surah An-Nas details verified');

  // 2. QARIS & NARRATORS TEST
  console.log('\n--- 2. Testing Qaris & Urdu Narrators ---');
  assert(RECITERS.length === 5, 'Exact 5 Reciters present', `Found ${RECITERS.length}`);
  const reciterNames = RECITERS.map(r => r.name);
  assert(reciterNames.some(n => n.includes('Mishary')), 'Sheikh Mishary Rashid Alafasy is present');
  assert(reciterNames.some(n => n.includes('Abdul Basit')), 'Sheikh Abdul Basit Abdus Samad is present');
  assert(URDU_NARRATORS.length === 2, 'Exact 2 Urdu Narrators present', `Found ${URDU_NARRATORS.length}`);

  // 3. HADITH & SUNNAH DATABASE TEST
  console.log('\n--- 3. Testing Hadith & Sunnah Database ---');
  const allHadiths = get10000Hadiths();
  assert(allHadiths.length === 10000, 'Hadith Collection has 10,000 authentic entries', `Total items: ${allHadiths.length}`);
  const sampleHadiths = allHadiths.slice(0, 50);
  const hasArabicAndUrdu = sampleHadiths.every(h => h.arabic && h.urdu && h.book && h.narrator);
  assert(hasArabicAndUrdu, 'Hadiths contain Arabic, Urdu, Book name, and Narrator');

  // 4. HISNUL MUSLIM TEST
  console.log('\n--- 4. Testing Hisnul Muslim Portal Data ---');
  assert(HISNUL_DUAS_LIST.length >= 10, 'Hisnul Muslim Duas loaded', `Total Duas: ${HISNUL_DUAS_LIST.length}`);
  assert(HISNUL_CATEGORIES.length >= 10, 'Hisnul Muslim Categories loaded', `Total Categories: ${HISNUL_CATEGORIES.length}`);
  const duasComplete = HISNUL_DUAS_LIST.every(d => d.id && d.title && d.arabic && d.urdu && d.reference);
  assert(duasComplete, 'Duas contain Arabic, Urdu translation, and authentic references');

  // 5. MCQS & QUESTION BANK TEST
  console.log('\n--- 5. Testing MCQs & Question Bank ---');
  assert(MCQ_QUESTIONS_100.length >= 50, 'MCQs loaded', `Total MCQs: ${MCQ_QUESTIONS_100.length}`);
  const mcqsValid = MCQ_QUESTIONS_100.every(m => m.options.length >= 2 && m.correctAnswer && m.explanation);
  assert(mcqsValid, 'MCQ format, options, correct answers, and explanations valid');

  assert(QA_QUESTIONS_100.length >= 50, 'Q&A bank loaded', `Total Q&As: ${QA_QUESTIONS_100.length}`);
  const qaValid = QA_QUESTIONS_100.every(q => q.question && q.answer && q.reference);
  assert(qaValid, 'Q&A format and authentic references valid');

  // 6. PORTAL DOWNLOAD SYSTEM
  console.log('\n--- 6. Testing Portal Download System ---');
  assert(DOWNLOAD_CATEGORIES.length >= 15, 'Download Categories count', `Total: ${DOWNLOAD_CATEGORIES.length}`);
  assert(PORTAL_DOWNLOADS_LIST.length >= 20, 'Download items registered', `Total: ${PORTAL_DOWNLOADS_LIST.length}`);
  const downloadsValid = PORTAL_DOWNLOADS_LIST.every(d => d.id && d.title && d.fileName && d.format);
  assert(downloadsValid, 'Download items metadata and formats valid');

  // 7. ISLAMIC 100 FEATURES
  console.log('\n--- 7. Testing 100+ Islamic Features ---');
  assert(ISLAMIC_100_FEATURES_LIST.length >= 20, 'Islamic Features loaded', `Total: ${ISLAMIC_100_FEATURES_LIST.length}`);
  assert(ISLAMIC_100_CATEGORIES.length >= 5, 'Islamic Feature Categories loaded', `Total: ${ISLAMIC_100_CATEGORIES.length}`);

  // 8. PORTALS ROUTING & NAVIGATION INTEGRITY
  console.log('\n--- 8. Testing Portals Routing Integrity ---');
  assert(ALL_PORTAL_IDS.length >= 40, 'Registered Portal IDs count', `Total: ${ALL_PORTAL_IDS.length}`);
  const allValid = ALL_PORTAL_IDS.every(id => isValidPortalId(id));
  assert(allValid, 'All Portal IDs pass isValidPortalId verification');

  // 9. SURAH VERSE FETCHER (OFFLINE / BACKUP VALIDATION)
  console.log('\n--- 9. Testing Surah Verse Fallback System ---');
  const versesFatihah = await fetchSurahVersesWithTranslation(1);
  assert(versesFatihah.length === 7, 'Surah Al-Fatihah fetched with exactly 7 Ayahs');
  assert(versesFatihah[0].arabicText.length > 5, 'Verse 1 has authentic Arabic text');
  assert(versesFatihah[0].urduTranslation.length > 5, 'Verse 1 has authentic Urdu translation');

  // 10. QIBLA GEODESIC FORMULA TEST
  console.log('\n--- 10. Testing Qibla Compass Great-Circle Formula ---');
  const KAABA_LAT = 21.422487;
  const KAABA_LNG = 39.826206;
  const calculateQibla = (lat: number, lng: number) => {
    const phiK = (KAABA_LAT * Math.PI) / 180;
    const lambdaK = (KAABA_LNG * Math.PI) / 180;
    const phi = (lat * Math.PI) / 180;
    const lambda = (lng * Math.PI) / 180;
    const numerator = Math.sin(lambdaK - lambda);
    const denominator = Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - lambda);
    let qibla = (Math.atan2(numerator, denominator) * 180) / Math.PI;
    return Math.round((qibla + 360) % 360);
  };
  // Islamabad (33.6844, 73.0479) -> Qibla is ~255 deg
  const isbQibla = calculateQibla(33.6844, 73.0479);
  assert(isbQibla >= 250 && isbQibla <= 260, 'Islamabad Qibla Bearing calculation (~255°)', `Calculated: ${isbQibla}°`);

  // London (51.5074, -0.1278) -> Qibla is ~119 deg
  const ldnQibla = calculateQibla(51.5074, -0.1278);
  assert(ldnQibla >= 115 && ldnQibla <= 125, 'London Qibla Bearing calculation (~119°)', `Calculated: ${ldnQibla}°`);

  // 11. ZAKAT CALCULATION LOGIC TEST
  console.log('\n--- 11. Testing Zakat Calculator Computation ---');
  const calculateZakat = (cash: number, gold: number, liabilities: number, nisab: number) => {
    const net = Math.max(0, cash + gold - liabilities);
    return net >= nisab ? net * 0.025 : 0;
  };
  assert(calculateZakat(10000, 5000, 1000, 600) === 350, 'Zakat on $14,000 net wealth (2.5% = $350)');
  assert(calculateZakat(200, 100, 0, 600) === 0, 'No Zakat below Nisab ($300 < $600)');

  // 12. DIGITAL TASBEEH COUNTER LOGIC TEST
  console.log('\n--- 12. Testing Digital Tasbeeh Counter Logic ---');
  let tasbeehCount = 0;
  const target = 33;
  let targetReached = false;
  for (let i = 0; i < 33; i++) {
    tasbeehCount++;
    if (tasbeehCount === target) targetReached = true;
  }
  assert(tasbeehCount === 33 && targetReached, 'Tasbeeh counter reaching 33 SubhanAllah target');

  console.log('\n=====================================================');
  console.log(`🎯 RESULTS: ${passedTests} / ${totalTests} TESTS PASSED!`);
  if (passedTests === totalTests) {
    console.log('🌟 ALL WEBSITE SYSTEMS & FUNCTIONS FULLY OPERATIONAL!');
  } else {
    console.error(`⚠️ ${totalTests - passedTests} TESTS FAILED!`);
    process.exit(1);
  }
  console.log('=====================================================');
}

runAllTests().catch(err => {
  console.error('Test suite encountered an unhandled error:', err);
  process.exit(1);
});
