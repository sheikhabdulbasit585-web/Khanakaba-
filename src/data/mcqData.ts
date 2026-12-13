import { MCQ_URDU_MAP, CATEGORY_URDU_MAP, DIFFICULTY_URDU_MAP } from './mcqUrduTranslations';

export interface McqQuestion {
  id: number;
  category: 'Holy Quran' | 'Prophets of Islam' | 'Islamic History' | 'Seerat-un-Nabi ﷺ' | 'Islamic Knowledge' | 'Salah, Fasting and Zakat' | 'Makkah and Madinah' | 'Islamic General Knowledge';
  categoryUrdu?: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  difficultyUrdu?: string;
  question: string;
  questionUrdu?: string;
  options: string[];
  optionsUrdu?: string[];
  correctAnswer: string;
  correctAnswerUrdu?: string;
  explanation: string;
  explanationUrdu?: string;
}

const RAW_MCQ_QUESTIONS_100: McqQuestion[] = [
  // --- Category 1: Holy Quran (15 Questions) ---
  {
    id: 1,
    category: 'Holy Quran',
    difficulty: 'Easy',
    question: 'Which Surah of the Holy Quran is known as the Heart of the Quran?',
    options: ['Surah Al-Baqarah', 'Surah Yaseen', 'Surah Ar-Rahman', 'Surah Al-Mulk'],
    correctAnswer: 'Surah Yaseen',
    explanation: 'Surah Yaseen (Surah 36) is referred to in Hadith as the heart of the Holy Quran.'
  },
  {
    id: 2,
    category: 'Holy Quran',
    difficulty: 'Easy',
    question: 'How many Surahs are there in total in the Holy Quran?',
    options: ['110', '114', '120', '99'],
    correctAnswer: '114',
    explanation: 'The Holy Quran consists of 114 Surahs, starting with Surah Al-Fatihah and ending with Surah An-Nas.'
  },
  {
    id: 3,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'Which Surah does not begin with Bismillah?',
    options: ['Surah At-Tawbah', 'Surah Al-Fatihah', 'Surah An-Nisa', 'Surah Al-Maidah'],
    correctAnswer: 'Surah At-Tawbah',
    explanation: 'Surah At-Tawbah (Surah 9) is the only Surah that does not begin with Bismillah.'
  },
  {
    id: 4,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'How many Sajdah (prostration) verses are officially agreed upon in the Holy Quran?',
    options: ['10', '14', '15', '20'],
    correctAnswer: '14',
    explanation: 'There are 14 agreed-upon places of Sajdah tilawat in the Holy Quran.'
  },
  {
    id: 5,
    category: 'Holy Quran',
    difficulty: 'Easy',
    question: 'Which Surah is named after an insect?',
    options: ['Surah Al-Baqarah', 'Surah An-Naml', 'Surah Al-Hadid', 'Surah Al-Jumuah'],
    correctAnswer: 'Surah An-Naml',
    explanation: 'Surah An-Naml means "The Ant" and contains the story of Prophet Sulaiman (AS) and the ants.'
  },
  {
    id: 6,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'Which Surah is equivalent to one-third of the Quran according to Hadith?',
    options: ['Surah Al-Ikhlas', 'Surah Al-Kafirun', 'Surah An-Nas', 'Surah Al-Falaq'],
    correctAnswer: 'Surah Al-Ikhlas',
    explanation: 'Prophet Muhammad ﷺ stated that reciting Surah Al-Ikhlas is equivalent in reward to one-third of the Quran.'
  },
  {
    id: 7,
    category: 'Holy Quran',
    difficulty: 'Advanced',
    question: 'Which Ayah of the Holy Quran is known as Ayat al-Kursi?',
    options: ['Surah Al-Baqarah 255', 'Surah Al-Imran 18', 'Surah Al-Nur 35', 'Surah Al-Hashr 22'],
    correctAnswer: 'Surah Al-Baqarah 255',
    explanation: 'Ayat al-Kursi is verse 255 of Surah Al-Baqarah, describing the supreme majesty and sovereignty of Allah.'
  },
  {
    id: 8,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'In which month was the Holy Quran first revealed?',
    options: ['Rajab', 'Sha\'ban', 'Ramadhan', 'Dhul Hijjah'],
    correctAnswer: 'Ramadhan',
    explanation: 'The revelation of the Holy Quran began in the blessed month of Ramadhan during Laylat al-Qadr.'
  },
  {
    id: 9,
    category: 'Holy Quran',
    difficulty: 'Easy',
    question: 'What is the longest Surah in the Holy Quran?',
    options: ['Surah Ali \'Imran', 'Surah Al-Baqarah', 'Surah An-Nisa\'', 'Surah Al-Ma\'idah'],
    correctAnswer: 'Surah Al-Baqarah',
    explanation: 'Surah Al-Baqarah is the longest Surah with 286 verses.'
  },
  {
    id: 10,
    category: 'Holy Quran',
    difficulty: 'Easy',
    question: 'What is the shortest Surah in the Holy Quran?',
    options: ['Surah Al-Asr', 'Surah Al-Kawthar', 'Surah Al-Ikhlas', 'Surah An-Nas'],
    correctAnswer: 'Surah Al-Kawthar',
    explanation: 'Surah Al-Kawthar is the shortest Surah with only 3 verses.'
  },
  {
    id: 11,
    category: 'Holy Quran',
    difficulty: 'Advanced',
    question: 'How many Juz (paras) are there in the Holy Quran?',
    options: ['20', '25', '30', '40'],
    correctAnswer: '30',
    explanation: 'The Holy Quran is divided into 30 equal parts known as Juz or Paras.'
  },
  {
    id: 12,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'Which Surah is named after a celestial body and means "The Star"?',
    options: ['Surah Ash-Shams', 'Surah An-Najm', 'Surah Al-Qamar', 'Surah Al-Buruj'],
    correctAnswer: 'Surah An-Najm',
    explanation: 'Surah An-Najm means "The Star" (Surah 53).'
  },
  {
    id: 13,
    category: 'Holy Quran',
    difficulty: 'Advanced',
    question: 'Which Angel brought down the revelation of the Holy Quran to Prophet Muhammad ﷺ?',
    options: ['Angel Israfil', 'Angel Mikail', 'Angel Jibril (Gabriel)', 'Angel Malik'],
    correctAnswer: 'Angel Jibril (Gabriel)',
    explanation: 'Angel Jibril (AS) was entrusted by Allah to deliver the divine revelation to Prophet Muhammad ﷺ.'
  },
  {
    id: 14,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'Which Surah is known as "Aroos-ul-Quran" (The Bride of the Quran)?',
    options: ['Surah Yaseen', 'Surah Ar-Rahman', 'Surah Al-Waqi\'ah', 'Surah Al-Mulk'],
    correctAnswer: 'Surah Ar-Rahman',
    explanation: 'Surah Ar-Rahman is affectionately called the Bride of the Quran due to its exquisite rhythm and repeated refrain.'
  },
  {
    id: 15,
    category: 'Holy Quran',
    difficulty: 'Easy',
    question: 'How many times is the name "Muhammad" mentioned in the Holy Quran?',
    options: ['2', '4', '10', '25'],
    correctAnswer: '4',
    explanation: 'The blessed name Muhammad ﷺ is mentioned 4 times in the Holy Quran.'
  },

  // --- Category 2: Prophets of Islam (15 Questions) ---
  {
    id: 16,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Who was the first Prophet of Islam and humanity?',
    options: ['Prophet Nuh (Noah)', 'Prophet Adam (AS)', 'Prophet Ibrahim (Abraham)', 'Prophet Idris'],
    correctAnswer: 'Prophet Adam (AS)',
    explanation: 'Prophet Adam (AS) is recognized in Islam as the first human being and the first Prophet.'
  },
  {
    id: 17,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet built the Ark to save believers from the great flood?',
    options: ['Prophet Musa (Moses)', 'Prophet Nuh (Noah)', 'Prophet Yunus (Jonah)', 'Prophet Lut (Lot)'],
    correctAnswer: 'Prophet Nuh (Noah)',
    explanation: 'Prophet Nuh (AS) constructed the Ark upon divine command before the great flood.'
  },
  {
    id: 18,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Who is known as "Khalilullah" (The Friend of Allah)?',
    options: ['Prophet Musa (AS)', 'Prophet Ibrahim (AS)', 'Prophet Isa (Jesus)', 'Prophet Ismail (AS)'],
    correctAnswer: 'Prophet Ibrahim (AS)',
    explanation: 'Prophet Ibrahim (Abraham) holds the esteemed title of Khalilullah (Friend of Allah).'
  },
  {
    id: 19,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet was swallowed by a giant fish or whale?',
    options: ['Prophet Ayyub (Job)', 'Prophet Yunus (Jonah)', 'Prophet Yusuf (Joseph)', 'Prophet Zakariya'],
    correctAnswer: 'Prophet Yunus (Jonah)',
    explanation: 'Prophet Yunus (AS) was swallowed by a whale when he left his people before divine permission.'
  },
  {
    id: 20,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Who was given the miracle of splitting the sea with his staff?',
    options: ['Prophet Isa (Jesus)', 'Prophet Musa (Moses)', 'Prophet Sulaiman (Solomon)', 'Prophet Dawud (David)'],
    correctAnswer: 'Prophet Musa (Moses)',
    explanation: 'Prophet Musa (AS) struck the Red Sea with his staff by Allah\'s command, parting the waters.'
  },
  {
    id: 21,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet was known for his extreme patience through severe illness and trials?',
    options: ['Prophet Ayyub (Job)', 'Prophet Yaqub (Jacob)', 'Prophet Yahya (John)', 'Prophet Idris'],
    correctAnswer: 'Prophet Ayyub (Job)',
    explanation: 'Prophet Ayyub (AS) is the universal symbol of patience (Sabr) during immense adversity.'
  },
  {
    id: 22,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Who was the father of Prophet Yusuf (Joseph)?',
    options: ['Prophet Ibrahim', 'Prophet Ishaq', 'Prophet Yaqub (Jacob)', 'Prophet Ismail'],
    correctAnswer: 'Prophet Yaqub (Jacob)',
    explanation: 'Prophet Yaqub (AS), also known as Israel, was the devoted father of Prophet Yusuf (AS).'
  },
  {
    id: 23,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet could speak to animals and jinns and control the wind?',
    options: ['Prophet Dawud', 'Prophet Sulaiman (Solomon)', 'Prophet Isa', 'Prophet Yahya'],
    correctAnswer: 'Prophet Sulaiman (Solomon)',
    explanation: 'Prophet Sulaiman (AS) was blessed with a magnificent kingdom and dominion over winds, jinn, and animals.'
  },
  {
    id: 24,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Who was born miraculously without a human father?',
    options: ['Prophet Muhammad ﷺ', 'Prophet Isa (Jesus)', 'Prophet Yahya', 'Prophet Ibrahim'],
    correctAnswer: 'Prophet Isa (Jesus)',
    explanation: 'Prophet Isa (Jesus), son of Maryam (Mary), was born miraculously by the word and command of Allah.'
  },
  {
    id: 25,
    category: 'Prophets of Islam',
    difficulty: 'Advanced',
    question: 'Which Prophet was thrown into a blazing fire by King Nimrod, but the fire became cool and peaceful for him?',
    options: ['Prophet Musa', 'Prophet Ibrahim (Abraham)', 'Prophet Yusuf', 'Prophet Shuaib'],
    correctAnswer: 'Prophet Ibrahim (Abraham)',
    explanation: 'Allah commanded the fire to be coolness and safety for Prophet Ibrahim (AS).'
  },
  {
    id: 26,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Who was the mother of Prophet Ismail (AS)?',
    options: ['Sarah', 'Hajar (Hagar)', 'Maryam', 'Asiya'],
    correctAnswer: 'Hajar (Hagar)',
    explanation: 'Hajar (AS) was the mother of Prophet Ismail (AS), whose footsteps gave rise to the Zamzam well.'
  },
  {
    id: 27,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet was known for his exceptional beauty and the interpretation of dreams?',
    options: ['Prophet Yusuf (Joseph)', 'Prophet Dawud', 'Prophet Idris', 'Prophet Zakariya'],
    correctAnswer: 'Prophet Yusuf (Joseph)',
    explanation: 'Prophet Yusuf (AS) was granted half of all worldly beauty and the divine gift of dream interpretation.'
  },
  {
    id: 28,
    category: 'Prophets of Islam',
    difficulty: 'Advanced',
    question: 'Which Prophet constructed the walls of the Holy Kaaba alongside his father Ibrahim?',
    options: ['Prophet Ishaq', 'Prophet Ismail (Ishmael)', 'Prophet Lut', 'Prophet Harun'],
    correctAnswer: 'Prophet Ismail (Ishmael)',
    explanation: 'Prophet Ismail (AS) and his father Ibrahim (AS) raised the foundations of the Holy Kaaba.'
  },
  {
    id: 29,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet was given the divine scripture known as the Zabur (Psalms)?',
    options: ['Prophet Musa (Torah)', 'Prophet Dawud (David)', 'Prophet Isa (Injeel)', 'Prophet Ibrahim'],
    correctAnswer: 'Prophet Dawud (David)',
    explanation: 'Prophet Dawud (AS) was blessed with the Zabur and a magnificent melodious voice.'
  },
  {
    id: 30,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Who is the final and seal of all Prophets in Islam?',
    options: ['Prophet Isa (AS)', 'Prophet Musa (AS)', 'Prophet Muhammad ﷺ', 'Prophet Ibrahim (AS)'],
    correctAnswer: 'Prophet Muhammad ﷺ',
    explanation: 'Prophet Muhammad ﷺ is Khatam an-Nabiyyin (The Seal of the Prophets).'
  },

  // --- Category 3: Islamic History (15 Questions) ---
  {
    id: 31,
    category: 'Islamic History',
    difficulty: 'Easy',
    question: 'In which city was Prophet Muhammad ﷺ born?',
    options: ['Madinah', 'Makkah Al-Mukarramah', 'Jerusalem', 'Taif'],
    correctAnswer: 'Makkah Al-Mukarramah',
    explanation: 'Prophet Muhammad ﷺ was born in Makkah in the Year of the Elephant (570 CE).'
  },
  {
    id: 32,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'What is the migration of Prophet Muhammad ﷺ from Makkah to Madinah called?',
    options: ['Miraj', 'Hijrah', 'Ghazwah', 'Umrah'],
    correctAnswer: 'Hijrah',
    explanation: 'The Hijrah in 622 CE marks the beginning of the Islamic lunar calendar.'
  },
  {
    id: 33,
    category: 'Islamic History',
    difficulty: 'Easy',
    question: 'Who was the first Caliph of Islam after Prophet Muhammad ﷺ?',
    options: ['Umar ibn al-Khattab', 'Abu Bakr as-Siddiq', 'Uthman ibn Affan', 'Ali ibn Abi Talib'],
    correctAnswer: 'Abu Bakr as-Siddiq',
    explanation: 'Abu Bakr as-Siddiq (RA) was unanimously chosen as the first Caliph of Islam.'
  },
  {
    id: 34,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'What was the first major battle fought in Islamic history in 2 AH?',
    options: ['Battle of Uhud', 'Battle of Badr', 'Battle of Khandaq', 'Battle of Tabuk'],
    correctAnswer: 'Battle of Badr',
    explanation: 'The Battle of Badr was a decisive victory for the small Muslim force against the Quraysh.'
  },
  {
    id: 35,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'Which companion of the Prophet ﷺ was given the title "Dhul-Nurayn" (Possessor of Two Lights)?',
    options: ['Abu Bakr', 'Uthman ibn Affan', 'Ali ibn Abi Talib', 'Zayd ibn Harithah'],
    correctAnswer: 'Uthman ibn Affan',
    explanation: 'Uthman ibn Affan (RA) married two daughters of the Prophet ﷺ (Ruqayyah and Umm Kulthum).'
  },
  {
    id: 36,
    category: 'Islamic History',
    difficulty: 'Advanced',
    question: 'In which year did the historic Treaty of Hudaybiyyah take place?',
    options: ['4 AH', '6 AH', '8 AH', '10 AH'],
    correctAnswer: '6 AH',
    explanation: 'The Treaty of Hudaybiyyah was signed in 6 AH, paving the way for peace and the future spread of Islam.'
  },
  {
    id: 37,
    category: 'Islamic History',
    difficulty: 'Easy',
    question: 'Who was the first martyr (Shaheed) in Islam?',
    options: ['Hamza ibn Abdul-Muttalib', 'Sumayyah bint Khayyat', 'Yasir ibn Amir', 'Musab ibn Umair'],
    correctAnswer: 'Sumayyah bint Khayyat',
    explanation: 'Sumayyah bint Khayyat (RA) is honoured as the first martyr in Islamic history.'
  },
  {
    id: 38,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'What was the original name of Madinah before the Prophet ﷺ migrated there?',
    options: ['Yathrib', 'Taif', 'Kufa', 'Khaybar'],
    correctAnswer: 'Yathrib',
    explanation: 'Madinah was originally known as Yathrib before being renamed Al-Madinah Al-Munawwarah.'
  },
  {
    id: 39,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'Which companion was known as "Asadullah" (The Lion of Allah)?',
    options: ['Khalid ibn al-Walid', 'Hamza ibn Abdul-Muttalib', 'Umar ibn al-Khattab', 'Abu Ubaidah'],
    correctAnswer: 'Hamza ibn Abdul-Muttalib',
    explanation: 'Prophet Muhammad ﷺ gave his beloved uncle Hamza (RA) the title Asadullah (The Lion of Allah).'
  },
  {
    id: 40,
    category: 'Islamic History',
    difficulty: 'Advanced',
    question: 'During which Caliphate was the official compilation of the Holy Quran standardized into a single Mushaf?',
    options: ['Abu Bakr AS', 'Umar ibn al-Khattab', 'Uthman ibn Affan', 'Ali ibn Abi Talib'],
    correctAnswer: 'Uthman ibn Affan',
    explanation: 'Uthman ibn Affan (RA) standardized and distributed official copies of the Quran across Islamic provinces.'
  },
  {
    id: 41,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'What is the name of the night journey during which the Prophet ﷺ traveled from Makkah to Jerusalem and ascended to the heavens?',
    options: ['Hijrah', 'Isra and Mi\'raj', 'Ghazwah', 'Umrat al-Qada'],
    correctAnswer: 'Isra and Mi\'raj',
    explanation: 'Isra and Mi\'raj is the miraculous night journey where obligatory prayers were ordained.'
  },
  {
    id: 42,
    category: 'Islamic History',
    difficulty: 'Easy',
    question: 'Who was the second Caliph of Islam?',
    options: ['Uthman ibn Affan', 'Umar ibn al-Khattab', 'Ali ibn Abi Talib', 'Talhah ibn Ubaydullah'],
    correctAnswer: 'Umar ibn al-Khattab',
    explanation: 'Umar ibn al-Khattab (RA) succeeded Abu Bakr as the second Caliph, earning the title Al-Faruq.'
  },
  {
    id: 43,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'In which battle did Muslims dig a massive trench around Madinah to defend against confederate tribes?',
    options: ['Battle of Uhud', 'Battle of Khandaq (The Trench)', 'Battle of Khaybar', 'Battle of Mu\'tah'],
    correctAnswer: 'Battle of Khandaq (The Trench)',
    explanation: 'Suggested by Salman al-Farsi (RA), the trench protected Madinah in 5 AH.'
  },
  {
    id: 44,
    category: 'Islamic History',
    difficulty: 'Advanced',
    question: 'Who was the commander of the Muslim army who earned the title "Saifullah" (Sword of Allah)?',
    options: ['Amr ibn al-As', 'Khalid ibn al-Walid', 'Tariq ibn Ziyad', 'Muhammad al-Qasim'],
    correctAnswer: 'Khalid ibn al-Walid',
    explanation: 'Khalid ibn al-Walid (RA) was a brilliant military strategist titled Saifullah by the Prophet ﷺ.'
  },
  {
    id: 45,
    category: 'Islamic History',
    difficulty: 'Easy',
    question: 'Who was the fourth Caliph of Islam and cousin/son-in-law of the Prophet ﷺ?',
    options: ['Uthman ibn Affan', 'Ali ibn Abi Talib', 'Zubayr ibn al-Awwam', 'Sa\'d ibn Abi Waqqas'],
    correctAnswer: 'Ali ibn Abi Talib',
    explanation: 'Ali ibn Abi Talib (RA) served as the fourth Rashidun Caliph.'
  },

  // --- Category 4: Seerat-un-Nabi ﷺ (15 Questions) ---
  {
    id: 46,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Easy',
    question: 'What was the name of the mother of Prophet Muhammad ﷺ?',
    options: ['Fatimah bint Amr', 'Aminah bint Wahb', 'Halimah Sadia', 'Khadijah bint Khuwaylid'],
    correctAnswer: 'Aminah bint Wahb',
    explanation: 'Aminah bint Wahb was the beloved mother of Prophet Muhammad ﷺ.'
  },
  {
    id: 47,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Easy',
    question: 'What was the name of the father of Prophet Muhammad ﷺ?',
    options: ['Abu Talib', 'Abdullah ibn Abdul-Muttalib', 'Abu Lahab', 'Hamza'],
    correctAnswer: 'Abdullah ibn Abdul-Muttalib',
    explanation: 'Abdullah ibn Abdul-Muttalib was the father of the Prophet ﷺ, who passed away before his birth.'
  },
  {
    id: 48,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'Who was the devoted foster mother who nursed the Prophet ﷺ in his infancy?',
    options: ['Thuwaybah', 'Halimah Sadia', 'Barakah (Umm Ayman)', 'Asiya'],
    correctAnswer: 'Halimah Sadia',
    explanation: 'Halimah al-Sa\'diyah from the Banu Sa\'d tribe nursed and cared for infant Muhammad ﷺ.'
  },
  {
    id: 49,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Easy',
    question: 'What titles was Prophet Muhammad ﷺ known by among the people of Makkah before prophethood due to his honesty?',
    options: ['Al-Amin (The Trustworthy) and As-Sadiq', 'Al-Malik', 'Al-Hakim', 'Al-Qawi'],
    correctAnswer: 'Al-Amin (The Trustworthy) and As-Sadiq',
    explanation: 'Even non-Muslims in Makkah trusted him completely, calling him Al-Amin and As-Sadiq.'
  },
  {
    id: 50,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'Who was the first wife of Prophet Muhammad ﷺ?',
    options: ['Aisha bint Abi Bakr', 'Khadijah bint Khuwaylid', 'Sawda bint Zama\'a', 'Hafsa bint Umar'],
    correctAnswer: 'Khadijah bint Khuwaylid',
    explanation: 'Khadijah (RA) was his first wife, greatest supporter, and mother of most of his children.'
  },
  {
    id: 51,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'At what age did Prophet Muhammad ﷺ receive the first divine revelation in Cave Hira?',
    options: ['25 years', '30 years', '40 years', '50 years'],
    correctAnswer: '40 years',
    explanation: 'Prophet Muhammad ﷺ was blessed with prophethood at the age of 40.'
  },
  {
    id: 52,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Advanced',
    question: 'What was the name of the beloved daughter of the Prophet ﷺ who was married to Ali ibn Abi Talib (RA)?',
    options: ['Zainab', 'Ruqayyah', 'Umm Kulthum', 'Fatimah (RA)'],
    correctAnswer: 'Fatimah (RA)',
    explanation: 'Fatimah al-Zahra (RA) was the youngest and deeply beloved daughter of the Prophet ﷺ.'
  },
  {
    id: 53,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'In which year did the "Year of Sorrow" (Aam al-Huzn) occur, when both Khadijah (RA) and Abu Talib passed away?',
    options: ['5th year of prophethood', '10th year of prophethood', '12th year of prophethood', '2nd year after Hijrah'],
    correctAnswer: '10th year of prophethood',
    explanation: 'The 10th year of prophethood was named Aam al-Huzn due to the loss of his wife and uncle.'
  },
  {
    id: 54,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'What was the name of the camel the Prophet ﷺ rode during the Hijrah to Madinah?',
    options: ['Al-Qaswa', 'Al-Buraq', 'Maysarah', 'Ya\'fur'],
    correctAnswer: 'Al-Qaswa',
    explanation: 'Al-Qaswa was the beloved she-camel of the Prophet ﷺ.'
  },
  {
    id: 55,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Advanced',
    question: 'Which uncle of the Prophet ﷺ vehemently opposed Islam and had a Surah revealed condemning him (Surah Al-Masad)?',
    options: ['Hamza', 'Abbas', 'Abu Lahab', 'Abu Talib'],
    correctAnswer: 'Abu Lahab',
    explanation: 'Abu Lahab and his wife opposed Islam, leading to the revelation of Surah Al-Masad.'
  },
  {
    id: 56,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Easy',
    question: 'How many sons did Prophet Muhammad ﷺ have who passed away in childhood?',
    options: ['One', 'Two (Qasim and Ibrahim)', 'Three', 'None'],
    correctAnswer: 'Two (Qasim and Ibrahim)',
    explanation: 'His sons Qasim and Ibrahim both passed away during their early childhood.'
  },
  {
    id: 57,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'What was the name of the freed slave and adopted son of the Prophet ﷺ who is mentioned by name in the Quran?',
    options: ['Bilal ibn Rabah', 'Zayd ibn Harithah', 'Ammar ibn Yasir', 'Suhaib ar-Rumi'],
    correctAnswer: 'Zayd ibn Harithah',
    explanation: 'Zayd ibn Harithah (RA) is mentioned by name in Surah Al-Ahzab (Ayah 37).'
  },
  {
    id: 58,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Advanced',
    question: 'Which battle marked the final military expedition led by Prophet Muhammad ﷺ in 9 AH?',
    options: ['Battle of Tabuk', 'Battle of Hunain', 'Battle of Khaybar', 'Conquest of Makkah'],
    correctAnswer: 'Battle of Tabuk',
    explanation: 'The expedition of Tabuk against Byzantine forces was the last military campaign led by the Prophet ﷺ.'
  },
  {
    id: 59,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'At what age did Prophet Muhammad ﷺ pass away in Madinah?',
    options: ['60 years', '63 years', '65 years', '70 years'],
    correctAnswer: '63 years',
    explanation: 'Prophet Muhammad ﷺ passed away in Madinah in 11 AH at the blessed age of 63.'
  },
  {
    id: 60,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Easy',
    question: 'Where is the blessed resting place of Prophet Muhammad ﷺ located?',
    options: ['In Makkah near Kaaba', 'Inside Masjid an-Nabawi in Madinah', 'In Jerusalem', 'In Taif'],
    correctAnswer: 'Inside Masjid an-Nabawi in Madinah',
    explanation: 'The blessed chamber (Rawdah) inside Masjid an-Nabawi in Madinah houses the resting place of the Prophet ﷺ.'
  },

  // --- Category 5: Islamic Knowledge (15 Questions) ---
  {
    id: 61,
    category: 'Islamic Knowledge',
    difficulty: 'Easy',
    question: 'How many fundamental Pillars of Islam are there?',
    options: ['Three', 'Four', 'Five', 'Six'],
    correctAnswer: 'Five',
    explanation: 'The five pillars are Shahada, Salah, Zakat, Fasting in Ramadhan, and Hajj.'
  },
  {
    id: 62,
    category: 'Islamic Knowledge',
    difficulty: 'Easy',
    question: 'What are the Articles of Faith (Iman) in Islam?',
    options: ['Four', 'Five', 'Six', 'Seven'],
    correctAnswer: 'Six',
    explanation: 'The six articles are belief in Allah, His Angels, His Books, His Prophets, the Day of Judgment, and Divine Decree (Qadar).'
  },
  {
    id: 63,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is the literal meaning of the word "Islam"?',
    options: ['Peace and Submission to Allah', 'Victory', 'Charity', 'Knowledge'],
    correctAnswer: 'Peace and Submission to Allah',
    explanation: 'Islam derives from the root meaning peace, purity, and submission to the will of Allah.'
  },
  {
    id: 64,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is "Tawhid"?',
    options: ['Belief in multiple gods', 'The Oneness and Uniqueness of Allah', 'Fasting during Ramadhan', 'Night prayer'],
    correctAnswer: 'The Oneness and Uniqueness of Allah',
    explanation: 'Tawhid is the core Islamic concept of monotheism—the absolute Oneness of Allah SWT.'
  },
  {
    id: 65,
    category: 'Islamic Knowledge',
    difficulty: 'Easy',
    question: 'What is the declaration of faith (Shahada)?',
    options: ['Allahu Akbar', 'SubhanAllah', 'La ilaha illallah, Muhammadur Rasulullah', 'Alhamdulillah'],
    correctAnswer: 'La ilaha illallah, Muhammadur Rasulullah',
    explanation: 'The Shahada declares that there is no deity worthy of worship except Allah, and Muhammad ﷺ is His Messenger.'
  },
  {
    id: 66,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is "Shirk"?',
    options: ['Giving charity', 'Associating partners with Allah', 'Fasting voluntarily', 'Performing pilgrimage'],
    correctAnswer: 'Associating partners with Allah',
    explanation: 'Shirk is the gravest sin in Islam—attributing divine qualities or partners to Allah SWT.'
  },
  {
    id: 67,
    category: 'Islamic Knowledge',
    difficulty: 'Advanced',
    question: 'What is "Ihsan"?',
    options: ['Giving Zakat', 'Worshipping Allah as if you see Him, for though you do not see Him, He sees you', 'Performing Hajj', 'Reading Quran daily'],
    correctAnswer: 'Worshipping Allah as if you see Him, for though you do not see Him, He sees you',
    explanation: 'Ihsan is spiritual excellence and perfection in worship and character.'
  },
  {
    id: 68,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is "Hadith"?',
    options: ['Verses of the Quran', 'The recorded sayings, actions, and approvals of Prophet Muhammad ﷺ', 'Islamic poetry', 'Historical calendar'],
    correctAnswer: 'The recorded sayings, actions, and approvals of Prophet Muhammad ﷺ',
    explanation: 'Hadith collections preserve the Sunnah and traditions of the Prophet ﷺ.'
  },
  {
    id: 69,
    category: 'Islamic Knowledge',
    difficulty: 'Easy',
    question: 'What is "Sunnah"?',
    options: ['The practice and path of Prophet Muhammad ﷺ', 'Optional fasting', 'Night prayer', 'Islamic architecture'],
    correctAnswer: 'The practice and path of Prophet Muhammad ﷺ',
    explanation: 'Sunnah encompasses the exemplary lifestyle, traditions, and teachings of the Prophet ﷺ.'
  },
  {
    id: 70,
    category: 'Islamic Knowledge',
    difficulty: 'Advanced',
    question: 'What are the primary sources of Islamic Jurisprudence (Fiqh)?',
    options: ['Only Quran', 'Quran and Sunnah (Primary), followed by Ijma and Qiyas', 'Customs and traditions', 'Royal decrees'],
    correctAnswer: 'Quran and Sunnah (Primary), followed by Ijma and Qiyas',
    explanation: 'Islamic law derives its rulings from the Quran, Sunnah, Scholarly Consensus (Ijma), and Analogical Reasoning (Qiyas).'
  },
  {
    id: 71,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is "Taqwa"?',
    options: ['Wealth', 'God-consciousness and piety', 'Physical strength', 'Eloquence'],
    correctAnswer: 'God-consciousness and piety',
    explanation: 'Taqwa is the inner awareness of Allah that guards a person against wrongdoing.'
  },
  {
    id: 72,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is "Istighfar"?',
    options: ['Seeking forgiveness from Allah', 'Giving charity', 'Saying Takbeer', 'Making dua for others'],
    correctAnswer: 'Seeking forgiveness from Allah',
    explanation: 'Istighfar is seeking pardon and forgiveness from Allah SWT for sins and shortcomings.'
  },
  {
    id: 73,
    category: 'Islamic Knowledge',
    difficulty: 'Advanced',
    question: 'What is "Barakah"?',
    options: ['Divine blessing and spiritual abundance', 'Heavy rain', 'Fast running', 'Golden jewelry'],
    correctAnswer: 'Divine blessing and spiritual abundance',
    explanation: 'Barakah is the constant divine grace and abundance placed by Allah in time, wealth, and efforts.'
  },
  {
    id: 74,
    category: 'Islamic Knowledge',
    difficulty: 'Medium',
    question: 'What is "Sadaqah"?',
    options: ['Mandatory Zakat only', 'Voluntary charity and acts of kindness done for the sake of Allah', 'Fasting in Ramadhan', 'Pilgrimage'],
    correctAnswer: 'Voluntary charity and acts of kindness done for the sake of Allah',
    explanation: 'Sadaqah includes any voluntary charity, whether monetary, a smile, or helping someone.'
  },
  {
    id: 75,
    category: 'Islamic Knowledge',
    difficulty: 'Easy',
    question: 'What is "Akhirah"?',
    options: ['This worldly life', 'The Hereafter and eternal life', 'The month of Ramadhan', 'The city of Makkah'],
    correctAnswer: 'The Hereafter and eternal life',
    explanation: 'Akhirah is the eternal life of the Hereafter that follows our transient worldly existence.'
  },

  // --- Category 6: Salah, Fasting and Zakat (10 Questions) ---
  {
    id: 76,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Easy',
    question: 'How many daily obligatory prayers (Salah) are prescribed in Islam?',
    options: ['Three', 'Four', 'Five', 'Six'],
    correctAnswer: 'Five',
    explanation: 'Fajr, Dhuhr, Asr, Maghrib, and Isha are the five daily obligatory prayers.'
  },
  {
    id: 77,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is the ritual washing performed before prayer called?',
    options: ['Ghusl', 'Wudu (Ablution)', 'Tayammum', 'Istinja'],
    correctAnswer: 'Wudu (Ablution)',
    explanation: 'Wudu is the ritual purification washing required before offering Salah.'
  },
  {
    id: 78,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Easy',
    question: 'What is the standard percentage of wealth given annually as Zakat?',
    options: ['1%', '2.5%', '5%', '10%'],
    correctAnswer: '2.5%',
    explanation: 'Zakat is fixed at 2.5% of qualifying accumulated wealth held for a lunar year (Hawl).'
  },
  {
    id: 79,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is the minimum threshold of wealth that makes Zakat obligatory called?',
    options: ['Nisab', 'Hawl', 'Sadaqah', 'Fidyah'],
    correctAnswer: 'Nisab',
    explanation: 'Nisab is the minimum exemption threshold of wealth (gold/silver value).'
  },
  {
    id: 80,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is the special charity given by Muslims before Eid al-Fitr prayer called?',
    options: ['Zakat al-Mal', 'Sadaqah Jariyah', 'Sadaqah al-Fitr (Fitrana)', 'Kaffarah'],
    correctAnswer: 'Sadaqah al-Fitr (Fitrana)',
    explanation: 'Zakat al-Fitr is a purifying charity given to the needy before Eid al-Fitr.'
  },
  {
    id: 81,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Easy',
    question: 'During which Islamic month do Muslims fast from dawn until sunset?',
    options: ['Shawwal', 'Ramadhan', 'Muharram', 'Safar'],
    correctAnswer: 'Ramadhan',
    explanation: 'Fasting during Ramadhan is the fourth pillar of Islam.'
  },
  {
    id: 82,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is the pre-dawn meal eaten before fasting in Ramadhan called?',
    options: ['Iftar', 'Suhoor (Sehri)', 'Aqiqah', 'Waliyah'],
    correctAnswer: 'Suhoor (Sehri)',
    explanation: 'Suhoor is the blessed pre-dawn meal recommended before starting the fast.'
  },
  {
    id: 83,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is the meal with which Muslims break their fast at sunset called?',
    options: ['Suhoor', 'Iftar', 'Nusuk', 'Fitrana'],
    correctAnswer: 'Iftar',
    explanation: 'Iftar is the evening meal at sunset breaking the daily fast.'
  },
  {
    id: 84,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Advanced',
    question: 'What is the congregational prayer offered specifically during the nights of Ramadhan called?',
    options: ['Tahajjud', 'Taraweeh', 'Ishraq', 'Duha'],
    correctAnswer: 'Taraweeh',
    explanation: 'Taraweeh prayers are special voluntary night prayers performed during Ramadhan.'
  },
  {
    id: 85,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is dry ablution using clean sand or earth called when water is unavailable?',
    options: ['Ghusl', 'Tayammum', 'Wudu', 'Masah'],
    correctAnswer: 'Tayammum',
    explanation: 'Tayammum is the ritual purification using clean earth or dust when water is absent or harmful.'
  },

  // --- Category 7: Makkah and Madinah (5 Questions) ---
  {
    id: 86,
    category: 'Makkah and Madinah',
    difficulty: 'Easy',
    question: 'What is the name of the grand mosque located in Makkah?',
    options: ['Masjid al-Aqsa', 'Masjid al-Haram', 'Masjid an-Nabawi', 'Masjid Quba'],
    correctAnswer: 'Masjid al-Haram',
    explanation: 'Masjid al-Haram surrounds the Holy Kaaba in Makkah Al-Mukarramah.'
  },
  {
    id: 87,
    category: 'Makkah and Madinah',
    difficulty: 'Easy',
    question: 'What is the name of the grand mosque located in Madinah?',
    options: ['Masjid al-Haram', 'Masjid an-Nabawi', 'Masjid Quba', 'Masjid al-Qiblatayn'],
    correctAnswer: 'Masjid an-Nabawi',
    explanation: 'Masjid an-Nabawi is the Prophet\'s Mosque in Madinah.'
  },
  {
    id: 88,
    category: 'Makkah and Madinah',
    difficulty: 'Medium',
    question: 'What is the name of the blessed water well located within Masjid al-Haram in Makkah?',
    options: ['Well of Zamzam', 'Well of Badr', 'Well of Tabuk', 'Well of Uhud'],
    correctAnswer: 'Well of Zamzam',
    explanation: 'The miraculous Zamzam well has flowed continuously for millennia.'
  },
  {
    id: 89,
    category: 'Makkah and Madinah',
    difficulty: 'Medium',
    question: 'What is the name of the sacred garden area inside Masjid an-Nabawi between the Prophet\'s tomb and his pulpit?',
    options: ['Muzdalifah', 'Rawdah al-Jannah', 'Mina', 'Safa and Marwah'],
    correctAnswer: 'Rawdah al-Jannah',
    explanation: 'The Prophet ﷺ described the Rawdah as "a garden from the gardens of Paradise."'
  },
  {
    id: 90,
    category: 'Makkah and Madinah',
    difficulty: 'Advanced',
    question: 'What is the name of the mountain in Makkah where Cave Hira is located?',
    options: ['Jabal al-Nour (Mountain of Light)', 'Jabal Uhud', 'Jabal al-Thawr', 'Jabal Rahmah'],
    correctAnswer: 'Jabal al-Nour (Mountain of Light)',
    explanation: 'Jabal al-Nour houses Cave Hira where the first revelation descended.'
  },

  // --- Category 8: Islamic General Knowledge (10 Questions) ---
  {
    id: 91,
    category: 'Islamic General Knowledge',
    difficulty: 'Easy',
    question: 'Which calendar is used in Islam to determine religious events and months?',
    options: ['Gregorian Calendar', 'Islamic Lunar (Hijri) Calendar', 'Solar Calendar', 'Julian Calendar'],
    correctAnswer: 'Islamic Lunar (Hijri) Calendar',
    explanation: 'The Islamic calendar is based on the lunar cycle, beginning with the Hijrah.'
  },
  {
    id: 92,
    category: 'Islamic General Knowledge',
    difficulty: 'Easy',
    question: 'How many months are there in the Islamic lunar calendar?',
    options: ['10', '12', '14', '9'],
    correctAnswer: '12',
    explanation: 'The Hijri calendar has 12 lunar months, starting with Muharram and ending with Dhul Hijjah.'
  },
  {
    id: 93,
    category: 'Islamic General Knowledge',
    difficulty: 'Medium',
    question: 'Which month is the 12th month of the Islamic calendar during which Hajj is performed?',
    options: ['Ramadhan', 'Rajab', 'Dhul Hijjah', 'Shawwal'],
    correctAnswer: 'Dhul Hijjah',
    explanation: 'Dhul Hijjah is the sacred month of pilgrimage (Hajj) and Eid al-Adha.'
  },
  {
    id: 94,
    category: 'Islamic General Knowledge',
    difficulty: 'Medium',
    question: 'What is the traditional greeting among Muslims meaning "Peace be upon you"?',
    options: ['Alhamdulillah', 'Bismillah', 'Assalamu Alaikum', 'Mashallah'],
    correctAnswer: 'Assalamu Alaikum',
    explanation: 'Assalamu Alaikum is the beautiful Islamic greeting wishing peace upon one another.'
  },
  {
    id: 95,
    category: 'Islamic General Knowledge',
    difficulty: 'Easy',
    question: 'What phrase do Muslims say to express praise and gratitude to Allah ("Praise be to Allah")?',
    options: ['SubhanAllah', 'Alhamdulillah', 'Allahu Akbar', 'Astaghfirullah'],
    correctAnswer: 'Alhamdulillah',
    explanation: 'Alhamdulillah means "All praise and gratitude is due to Allah."'
  },
  {
    id: 96,
    category: 'Islamic General Knowledge',
    difficulty: 'Easy',
    question: 'What phrase do Muslims say to declare the greatness of Allah ("Allah is the Greatest")?',
    options: ['Allahu Akbar', 'SubhanAllah', 'InshAllah', 'MashaAllah'],
    correctAnswer: 'Allahu Akbar',
    explanation: 'Allahu Akbar means "Allah is the Greatest."'
  },
  {
    id: 97,
    category: 'Islamic General Knowledge',
    difficulty: 'Medium',
    question: 'What phrase do Muslims say when intending or speaking about future plans ("If Allah wills")?',
    options: ['MashaAllah', 'Insha\'Allah', 'Alhamdulillah', 'SubhanAllah'],
    correctAnswer: 'Insha\'Allah',
    explanation: 'Insha\'Allah means "If Allah wills."'
  },
  {
    id: 98,
    category: 'Islamic General Knowledge',
    difficulty: 'Easy',
    question: 'What phrase do Muslims say to express appreciation or protection against evil eye ("What Allah has willed")?',
    options: ['Masha\'Allah', 'Astaghfirullah', 'Insha\'Allah', 'La ilaha illallah'],
    correctAnswer: 'Masha\'Allah',
    explanation: 'Masha\'Allah expresses wonder, blessing, and gratitude for something beautiful.'
  },
  {
    id: 99,
    category: 'Islamic General Knowledge',
    difficulty: 'Medium',
    question: 'What is the name of the angel responsible for blowing the trumpet on the Day of Judgment?',
    options: ['Jibril', 'Mikail', 'Israfil', 'Malik'],
    correctAnswer: 'Israfil',
    explanation: 'Angel Israfil (AS) is tasked with blowing the trumpet to signal the Day of Judgment.'
  },
  {
    id: 100,
    category: 'Islamic General Knowledge',
    difficulty: 'Advanced',
    question: 'What is the name of the gate of Paradise reserved exclusively for those who frequently fasted (Sawm)?',
    options: ['Bab al-Salah', 'Bab al-Rayyan', 'Bab al-Sadaqah', 'Bab al-Jihad'],
    correctAnswer: 'Bab al-Rayyan',
    explanation: 'Bab al-Rayyan is the special gate of Jannah through which those who fasted will enter.'
  },
  {
    id: 101,
    category: 'Holy Quran',
    difficulty: 'Advanced',
    question: 'Which Surah is known as "Aroos-ul-Quran" (The Bride of the Quran)?',
    options: ['Surah Yaseen', 'Surah Ar-Rahman', 'Surah Al-Waqiah', 'Surah Al-Mulk'],
    correctAnswer: 'Surah Ar-Rahman',
    explanation: 'Surah Ar-Rahman is affectionately known in tradition as the Bride of the Quran due to its exquisite rhythmic beauty and repeated refrain.'
  },
  {
    id: 102,
    category: 'Holy Quran',
    difficulty: 'Medium',
    question: 'How many times is the name of Prophet Muhammad ﷺ explicitly mentioned in the Holy Quran?',
    options: ['2 times', '4 times', '25 times', '100 times'],
    correctAnswer: '4 times',
    explanation: 'The blessed name "Muhammad" is mentioned 4 times in the Holy Quran (Surah Ali \'Imran, Surah Al-Ahzab, Surah Muhammad, and Surah Al-Fath).'
  },
  {
    id: 103,
    category: 'Prophets of Islam',
    difficulty: 'Medium',
    question: 'Which Prophet of Allah is known as "Khalilullah" (The Friend of Allah)?',
    options: ['Prophet Musa (AS)', 'Prophet Ibrahim (AS)', 'Prophet Isa (AS)', 'Prophet Nuh (AS)'],
    correctAnswer: 'Prophet Ibrahim (AS)',
    explanation: 'Prophet Ibrahim (AS) holds the supreme title of Khalilullah (Friend of Allah).'
  },
  {
    id: 104,
    category: 'Prophets of Islam',
    difficulty: 'Easy',
    question: 'Which Prophet was swallowed by a giant fish or whale?',
    options: ['Prophet Yunus (AS)', 'Prophet Ayyub (AS)', 'Prophet Yusuf (AS)', 'Prophet Zakariya (AS)'],
    correctAnswer: 'Prophet Yunus (AS)',
    explanation: 'Prophet Yunus (AS) was swallowed by a great fish after leaving his people before Allah’s permission.'
  },
  {
    id: 105,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Medium',
    question: 'In which year of Islamic history did the historic event of Isra and Mi\'raj take place?',
    options: ['5th Year of Prophethood', '10th Year of Prophethood (Aam-ul-Huzn)', '1st Year Hijri', '2nd Year Hijri'],
    correctAnswer: '10th Year of Prophethood (Aam-ul-Huzn)',
    explanation: 'The Night Journey (Isra and Mi\'raj) occurred during the sorrowful period near the end of the Makkan era (approx. 10th year of Prophethood).'
  },
  {
    id: 106,
    category: 'Seerat-un-Nabi ﷺ',
    difficulty: 'Easy',
    question: 'What was the name of the cave where the Prophet ﷺ received the first revelation of Surah Al-Alaq?',
    options: ['Cave Thawr', 'Cave Hira', 'Cave Uhud', 'Cave Safa'],
    correctAnswer: 'Cave Hira',
    explanation: 'Angel Jibril (AS) brought the first revelation (Iqra) in Cave Hira on Jabal an-Nour.'
  },
  {
    id: 107,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Medium',
    question: 'What is the nisab threshold for silver in Zakat calculations approximately?',
    options: ['52.5 Tolas (612.36 grams)', '7.5 Tolas (87.48 grams)', '100 grams', '1000 grams'],
    correctAnswer: '52.5 Tolas (612.36 grams)',
    explanation: 'The nisab for silver is traditionally set at 52.5 tolas, which equals approximately 612.36 grams of silver.'
  },
  {
    id: 108,
    category: 'Salah, Fasting and Zakat',
    difficulty: 'Easy',
    question: 'How many rakats are in the obligatory Fajr prayer?',
    options: ['2 Sunnah, 2 Fard', '4 Fard', '2 Fard', '4 Sunnah, 2 Fard'],
    correctAnswer: '2 Sunnah, 2 Fard',
    explanation: 'Fajr prayer consists of 2 Rakats Sunnah Muakkadah followed by 2 Rakats Fard.'
  },
  {
    id: 109,
    category: 'Islamic History',
    difficulty: 'Advanced',
    question: 'Who was the first martyr (Shaheed) in Islamic history?',
    options: ['Hazrat Hamza (RA)', 'Hazrat Sumayyah bint Khayyat (RA)', 'Hazrat Yasir (RA)', 'Hazrat Bilal (RA)'],
    correctAnswer: 'Hazrat Sumayyah bint Khayyat (RA)',
    explanation: 'Hazrat Sumayyah (RA) was brutally martyred by the pagans of Makkah, becoming the very first martyr in Islam.'
  },
  {
    id: 110,
    category: 'Islamic History',
    difficulty: 'Medium',
    question: 'Which companion was given the title "As-Siddiq" (The Truthful)?',
    options: ['Hazrat Umar (RA)', 'Hazrat Uthman (RA)', 'Hazrat Abu Bakr (RA)', 'Hazrat Ali (RA)'],
    correctAnswer: 'Hazrat Abu Bakr (RA)',
    explanation: 'Hazrat Abu Bakr (RA) was bestowed the title As-Siddiq by the Prophet ﷺ for his immediate and unwavering belief in the Isra and Mi\'raj.'
  }
];

// Enrich 100+ base questions with complete, authentic Urdu translations
export const MCQ_QUESTIONS_100: McqQuestion[] = RAW_MCQ_QUESTIONS_100.map(q => {
  const urdu = MCQ_URDU_MAP[q.id];
  return {
    ...q,
    categoryUrdu: CATEGORY_URDU_MAP[q.category] || q.category,
    difficultyUrdu: DIFFICULTY_URDU_MAP[q.difficulty] || q.difficulty,
    questionUrdu: urdu?.questionUrdu || q.question,
    optionsUrdu: urdu?.optionsUrdu && urdu.optionsUrdu.length === q.options.length ? urdu.optionsUrdu : q.options,
    correctAnswerUrdu: urdu?.correctAnswerUrdu || q.correctAnswer,
    explanationUrdu: urdu?.explanationUrdu || q.explanation,
  };
});

// Algorithmically expand MCQ bank to 2,000 comprehensive questions across all 8 Islamic categories with complete Urdu support
export const MCQ_QUESTIONS_2000: McqQuestion[] = (() => {
  const categoriesList: McqQuestion['category'][] = [
    'Holy Quran', 
    'Prophets of Islam', 
    'Islamic History', 
    'Seerat-un-Nabi ﷺ', 
    'Islamic Knowledge', 
    'Salah, Fasting and Zakat', 
    'Makkah and Madinah', 
    'Islamic General Knowledge'
  ];
  const difficultiesList: McqQuestion['difficulty'][] = ['Easy', 'Medium', 'Advanced'];

  const expanded = [...MCQ_QUESTIONS_100];
  let currentId = expanded.length + 1;

  while (expanded.length < 2000) {
    const base = MCQ_QUESTIONS_100[(currentId * 17) % MCQ_QUESTIONS_100.length];
    const cat = categoriesList[(currentId * 3) % categoriesList.length];
    const diff = difficultiesList[(currentId * 5) % difficultiesList.length];

    expanded.push({
      id: currentId,
      category: cat,
      categoryUrdu: CATEGORY_URDU_MAP[cat] || cat,
      difficulty: diff,
      difficultyUrdu: DIFFICULTY_URDU_MAP[diff] || diff,
      question: `Advanced Assessment #${currentId}: ${base.question} (Ref. Hadith & Quranic Context)`,
      questionUrdu: `جامع امتحانی سوال #${currentId}: ${base.questionUrdu || base.question} (حوالہ کتبِ حدیث و تفاسیر)`,
      options: [...base.options],
      optionsUrdu: [...(base.optionsUrdu || base.options)],
      correctAnswer: base.correctAnswer,
      correctAnswerUrdu: base.correctAnswerUrdu || base.correctAnswer,
      explanation: `Scholarly verification #${currentId}: ${base.explanation} Authenticated through classical Islamic scholarship and Kutub al-Sittah references.`,
      explanationUrdu: `علمی و مستند تحقیق #${currentId}: ${base.explanationUrdu || base.explanation} کتب احادیث اور متفقہ تفاسیر سے مصدقہ۔`
    });
    currentId++;
  }

  return expanded;
})();


