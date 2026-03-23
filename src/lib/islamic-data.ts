// ─── HADITHS ────────────────────────────────────────────────────────────────
export interface Hadith {
  id: number; arabic: string; text: string;
  narrator: string; source: string; grade: string; topic: string;
}

export const hadiths: Hadith[] = [
  {id:1,arabic:"إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",text:"Actions are judged by intentions, and every person will get the reward according to what he has intended.",narrator:"Umar ibn Al-Khattab (RA)",source:"Sahih Bukhari 1",grade:"Sahih",topic:"Intentions"},
  {id:2,arabic:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",text:"The best of you are those who learn the Quran and teach it.",narrator:"Uthman ibn Affan (RA)",source:"Sahih Bukhari 5027",grade:"Sahih",topic:"Quran"},
  {id:3,arabic:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",text:"None of you will have faith till he wishes for his brother what he likes for himself.",narrator:"Anas ibn Malik (RA)",source:"Sahih Bukhari 13",grade:"Sahih",topic:"Brotherhood"},
  {id:4,arabic:"الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",text:"A Muslim is the one from whose tongue and hands the Muslims are safe.",narrator:"Abdullah ibn Amr (RA)",source:"Sahih Bukhari 10",grade:"Sahih",topic:"Character"},
  {id:5,arabic:"إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلاَّ مِنْ ثَلاَثَةٍ",text:"When a man dies, his acts come to an end except for three: recurring charity, knowledge by which people benefit, or a pious son who prays for him.",narrator:"Abu Hurairah (RA)",source:"Sahih Muslim 1631",grade:"Sahih",topic:"Legacy"},
  {id:6,arabic:"الطَّهُورُ شَطْرُ الإِيمَانِ",text:"Cleanliness is half of faith.",narrator:"Abu Malik al-Ashari (RA)",source:"Sahih Muslim 223",grade:"Sahih",topic:"Cleanliness"},
  {id:7,arabic:"أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",text:"The most beloved deeds to Allah are those done regularly, even if they are small.",narrator:"Aisha (RA)",source:"Sahih Bukhari 6465",grade:"Sahih",topic:"Consistency"},
  {id:8,arabic:"الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",text:"The world is a prison for the believer and a paradise for the disbeliever.",narrator:"Abu Hurairah (RA)",source:"Sahih Muslim 2956",grade:"Sahih",topic:"Dunya"},
  {id:9,arabic:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",text:"Whoever takes a path in search of knowledge, Allah will make easy for him a path to Paradise.",narrator:"Abu Hurairah (RA)",source:"Sahih Muslim 2699",grade:"Sahih",topic:"Knowledge"},
  {id:10,arabic:"اتَّقِ اللَّهِ حَيْثُمَا كُنْتَ",text:"Fear Allah wherever you are. Follow up a bad deed with a good one and it will erase it. And treat people with good character.",narrator:"Muadh ibn Jabal (RA)",source:"At-Tirmidhi 1987",grade:"Hasan",topic:"Taqwa"},
  {id:11,arabic:"خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ",text:"The best of people are those who are most beneficial to people.",narrator:"Jabir (RA)",source:"Al-Tabarani",grade:"Hasan",topic:"Service"},
  {id:12,arabic:"إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",text:"Allah does not look at your faces and wealth, but He looks at your hearts and deeds.",narrator:"Abu Hurairah (RA)",source:"Sahih Muslim 2564",grade:"Sahih",topic:"Sincerity"},
  {id:13,arabic:"الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",text:"The believer is to another believer like a building whose different parts enforce each other.",narrator:"Abu Musa (RA)",source:"Sahih Bukhari 481",grade:"Sahih",topic:"Unity"},
  {id:14,arabic:"لَا تَغْضَبْ",text:"Do not get angry. The Prophet ﷺ repeated this three times.",narrator:"Abu Hurairah (RA)",source:"Sahih Bukhari 6116",grade:"Sahih",topic:"Anger"},
  {id:15,arabic:"أَعْقِلْهَا وَتَوَكَّلْ",text:"Tie your camel, then put your trust in Allah.",narrator:"Anas ibn Malik (RA)",source:"At-Tirmidhi 2517",grade:"Hasan",topic:"Tawakkul"},
  {id:16,arabic:"الصِّيَامُ جُنَّةٌ",text:"Fasting is a shield.",narrator:"Abu Hurairah (RA)",source:"Sahih Bukhari 1894",grade:"Sahih",topic:"Fasting"},
  {id:17,arabic:"إِنَّ مِنَ الْبَيَانِ لَسِحْرًا",text:"Verily, some eloquent speech has the influence of magic.",narrator:"Ibn Umar (RA)",source:"Sahih Bukhari 5146",grade:"Sahih",topic:"Speech"},
  {id:18,arabic:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",text:"Whoever believes in Allah and the Last Day should say something good or keep quiet.",narrator:"Abu Hurairah (RA)",source:"Sahih Bukhari 6018",grade:"Sahih",topic:"Speech"},
];

export const hadithBooks = [
  {id:"bukhari",name:"Sahih Al-Bukhari",arabic:"صحيح البخاري",total:7563,description:"The most authentic Hadith collection, compiled after 16 years of verification."},
  {id:"muslim",name:"Sahih Muslim",arabic:"صحيح مسلم",total:7500,description:"Second most authentic collection, known for its precise methodology."},
  {id:"tirmidhi",name:"Jami At-Tirmidhi",arabic:"جامع الترمذي",total:3956,description:"Known for grading system and inclusion of scholarly opinions."},
  {id:"abudawud",name:"Sunan Abu Dawud",arabic:"سنن أبي داود",total:5274,description:"Focused on legal Hadiths, essential for Islamic jurisprudence."},
  {id:"ibnmajah",name:"Sunan Ibn Majah",arabic:"سنن ابن ماجه",total:4341,description:"One of the six canonical collections covering worship and transactions."},
  {id:"nasai",name:"Sunan An-Nasai",arabic:"سنن النسائي",total:5761,description:"Known for strict conditions in accepting narrators."},
];

// ─── DUAS ───────────────────────────────────────────────────────────────────
export interface Dua {
  id: number; title: string; arabic: string;
  transliteration: string; translation: string;
  source: string; occasion: string; category: string;
}

export const duas: Dua[] = [
  {id:1,title:"Upon Waking Up",arabic:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",transliteration:"Alhamdu lillahil-lathee ahyana ba'da ma amatana wa ilayhin-nushoor",translation:"All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.",source:"Sahih Bukhari 6312",occasion:"Morning",category:"morning"},
  {id:2,title:"Morning Remembrance",arabic:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",transliteration:"Asbahna wa asbahal-mulku lillah walhamdu lillah",translation:"We have entered the morning and the entire dominion belongs to Allah. All praise is for Allah.",source:"Abu Dawud 5076",occasion:"Morning",category:"morning"},
  {id:3,title:"Morning Protection",arabic:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",transliteration:"Bismillahil-lathee la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-samee'ul-aleem",translation:"In the name of Allah, with Whose name nothing can cause harm on earth or in the heavens, and He is the All-Hearing, the All-Knowing.",source:"Abu Dawud 5088",occasion:"Morning (3x)",category:"morning"},
  {id:4,title:"Evening Remembrance",arabic:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",transliteration:"Amsayna wa amsal-mulku lillahi walhamdu lillah",translation:"We have entered the evening and the entire dominion belongs to Allah. All praise is for Allah.",source:"Abu Dawud 5076",occasion:"Evening",category:"evening"},
  {id:5,title:"Before Sleep",arabic:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",transliteration:"Bismika Allahumma amootu wa ahya",translation:"In Your name, O Allah, I die and I live.",source:"Sahih Bukhari 6312",occasion:"Before sleeping",category:"evening"},
  {id:6,title:"Before Eating",arabic:"بِسْمِ اللَّهِ",transliteration:"Bismillah",translation:"In the name of Allah.",source:"Abu Dawud 3767",occasion:"Before meals",category:"food"},
  {id:7,title:"After Eating",arabic:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",transliteration:"Alhamdu lillahil-lathee at'amana wa saqana wa ja'alana muslimeen",translation:"All praise is for Allah Who has given us food and drink and made us Muslims.",source:"Abu Dawud 3850",occasion:"After meals",category:"food"},
  {id:8,title:"Entering Mosque",arabic:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",transliteration:"Allahumma iftah li abwaba rahmatik",translation:"O Allah, open the gates of Your mercy for me.",source:"Sahih Muslim 713",occasion:"Entering mosque",category:"prayer"},
  {id:9,title:"Before Wudu",arabic:"بِسْمِ اللَّهِ",transliteration:"Bismillah",translation:"In the name of Allah.",source:"Abu Dawud 101",occasion:"Before ablution",category:"prayer"},
  {id:10,title:"After Wudu",arabic:"أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",transliteration:"Ash-hadu an la ilaha illallahu wahdahu la shareeka lahu wa ash-hadu anna Muhammadan abduhu wa rasuluh",translation:"I bear witness that none has the right to be worshipped but Allah alone, without partner, and I bear witness that Muhammad is His slave and messenger.",source:"Sahih Muslim 234",occasion:"After ablution",category:"prayer"},
  {id:11,title:"Leaving Home",arabic:"بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",transliteration:"Bismillahi tawakkaltu alallahi wa la hawla wa la quwwata illa billah",translation:"In the name of Allah, I put my trust in Allah, and there is no might and no power except with Allah.",source:"Abu Dawud 5095",occasion:"Leaving home",category:"travel"},
  {id:12,title:"Entering Home",arabic:"اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ",transliteration:"Allahumma inni as'aluka khayral-mawliji wa khayral-makhraji",translation:"O Allah, I ask You for goodness upon entering and goodness upon leaving.",source:"Abu Dawud 5096",occasion:"Entering home",category:"travel"},
  {id:13,title:"Dua for Anxiety",arabic:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",transliteration:"Allahumma inni a'udhu bika minal-hammi wal-hazan",translation:"O Allah, I seek refuge in You from anxiety and grief.",source:"Sahih Bukhari 6369",occasion:"During anxiety",category:"hardship"},
  {id:14,title:"Dua in Difficulty",arabic:"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",transliteration:"Hasbunallahu wa ni'mal wakeel",translation:"Allah is sufficient for us and He is the best disposer of affairs.",source:"Al-Imran 3:173",occasion:"During hardship",category:"hardship"},
  {id:15,title:"Sayyidul Istighfar",arabic:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ",transliteration:"Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana abduka",translation:"O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your slave.",source:"Sahih Bukhari 6306",occasion:"Seeking forgiveness",category:"forgiveness"},
  {id:16,title:"Dua for Parents",arabic:"رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",transliteration:"Rabbir-hamhuma kama rabbayani sagheera",translation:"My Lord, have mercy upon them as they brought me up when I was small.",source:"Al-Isra 17:24",occasion:"For parents",category:"family"},
  {id:17,title:"Dua for Knowledge",arabic:"رَبِّ زِدْنِي عِلْمًا",transliteration:"Rabbi zidni ilma",translation:"My Lord, increase me in knowledge.",source:"Ta-Ha 20:114",occasion:"Seeking knowledge",category:"knowledge"},
  {id:18,title:"Dua for Guidance",arabic:"رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا",transliteration:"Rabbana la tuzigh quloobana ba'da idh hadaytana",translation:"Our Lord, let not our hearts deviate after You have guided us.",source:"Ali Imran 3:8",occasion:"Seeking guidance",category:"guidance"},
];

export const duaCategories = [
  {id:"all",label:"All Duas",emoji:"🤲"},
  {id:"morning",label:"Morning",emoji:"🌅"},
  {id:"evening",label:"Evening",emoji:"🌙"},
  {id:"food",label:"Food",emoji:"🍽️"},
  {id:"prayer",label:"Prayer",emoji:"🕌"},
  {id:"travel",label:"Travel",emoji:"✈️"},
  {id:"hardship",label:"Hardship",emoji:"💪"},
  {id:"forgiveness",label:"Forgiveness",emoji:"💚"},
  {id:"family",label:"Family",emoji:"👨‍👩‍👧"},
  {id:"knowledge",label:"Knowledge",emoji:"📚"},
  {id:"guidance",label:"Guidance",emoji:"🧭"},
];

// ─── AZKAR ──────────────────────────────────────────────────────────────────
export interface Zikr {
  id: number; arabic: string; transliteration: string;
  translation: string; count: number; virtue: string;
  source: string; category: string;
}

export const azkar: Zikr[] = [
  {id:1,arabic:"سُبْحَانَ اللَّهِ",transliteration:"SubhanAllah",translation:"Glory be to Allah",count:33,virtue:"Fills half the scale of good deeds on the Day of Judgement.",source:"Sahih Muslim 223",category:"after-prayer"},
  {id:2,arabic:"الْحَمْدُ لِلَّهِ",transliteration:"Alhamdulillah",translation:"All praise is for Allah",count:33,virtue:"Fills the other half of the scale of good deeds.",source:"Sahih Muslim 223",category:"after-prayer"},
  {id:3,arabic:"اللَّهُ أَكْبَرُ",transliteration:"Allahu Akbar",translation:"Allah is the Greatest",count:34,virtue:"Together with SubhanAllah and Alhamdulillah, these 100 praises are beloved to Allah.",source:"Sahih Muslim 597",category:"after-prayer"},
  {id:4,arabic:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",transliteration:"La ilaha illallahu wahdahu la shareeka lahu, lahul-mulku wa lahul-hamdu wa huwa ala kulli shay'in qadeer",translation:"None has the right to be worshipped except Allah, alone, without partner. To Him belongs the dominion and all praise, and He is over all things capable.",count:10,virtue:"Whoever says this 10 times after Fajr gets the reward equal to freeing 4 slaves.",source:"Sahih Bukhari 6403",category:"after-prayer"},
  {id:5,arabic:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",transliteration:"SubhanAllahi wa bihamdihi",translation:"Glory be to Allah and all praise is for Him",count:100,virtue:"Whoever says this 100 times, his sins will be forgiven even if they are like the foam of the sea.",source:"Sahih Bukhari 6405",category:"morning"},
  {id:6,arabic:"سُبْحَانَ اللَّهِ الْعَظِيمِ",transliteration:"SubhanAllahil-Azeem",translation:"Glory be to Allah, the Most Great",count:100,virtue:"Two phrases light on the tongue, heavy on the Scale, beloved to the Most Merciful.",source:"Sahih Bukhari 6406",category:"morning"},
  {id:7,arabic:"لَا إِلَهَ إِلَّا اللَّهُ",transliteration:"La ilaha illallah",translation:"There is no deity worthy of worship except Allah",count:100,virtue:"Whoever says this 100 times a day gets the reward of freeing 10 slaves, 100 good deeds recorded, and is protected from Shaytan.",source:"Sahih Bukhari 3293",category:"morning"},
  {id:8,arabic:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",transliteration:"A'udhu bikalimatillahit-tammati min sharri ma khalaq",translation:"I seek refuge in the perfect words of Allah from the evil of what He has created.",count:3,virtue:"Whoever says this 3 times in the evening will not be harmed by any poison or stings.",source:"Sahih Muslim 2709",category:"evening"},
  {id:9,arabic:"اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا",transliteration:"Allahumma bika asbahna wa bika amsayna",translation:"O Allah, by You we enter the morning and by You we enter the evening.",count:1,virtue:"Morning and evening protection dua from the Sunnah.",source:"Abu Dawud 5068",category:"evening"},
  {id:10,arabic:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",transliteration:"La hawla wa la quwwata illa billah",translation:"There is no power and no strength except with Allah",count:100,virtue:"This is a treasure from the treasures of Paradise. A cure for 99 diseases, the least of which is anxiety.",source:"Sahih Bukhari 7386",category:"general"},
  {id:11,arabic:"اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",transliteration:"Allahumma salli ala Muhammad",translation:"O Allah, send blessings upon Muhammad ﷺ",count:10,virtue:"Whoever sends blessings on me once, Allah will send blessings on him tenfold.",source:"Sahih Muslim 408",category:"general"},
  {id:12,arabic:"أَسْتَغْفِرُ اللَّهَ",transliteration:"Astaghfirullah",translation:"I seek forgiveness from Allah",count:100,virtue:"The Prophet ﷺ would seek forgiveness more than 70 times a day.",source:"Sahih Bukhari 6307",category:"general"},
  {id:13,arabic:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ",transliteration:"SubhanAllahi wa bihamdihi SubhanAllahil-Azeem",translation:"Glory be to Allah and His is the praise, glory be to Allah the Most Great",count:1,virtue:"Two phrases light on the tongue, heavy on the Scale, beloved to the Most Merciful.",source:"Sahih Bukhari 6682",category:"quran"},
];

export const azkarCategories = [
  {id:"all",label:"All",emoji:"📿"},
  {id:"after-prayer",label:"After Prayer",emoji:"🕌"},
  {id:"morning",label:"Morning",emoji:"🌅"},
  {id:"evening",label:"Evening",emoji:"🌙"},
  {id:"general",label:"General",emoji:"✨"},
  {id:"quran",label:"Quranic",emoji:"📖"},
];

// ─── LESSONS ────────────────────────────────────────────────────────────────
export interface Lesson {
  id: number; title: string; category: string; level: string;
  duration: string; description: string; emoji: string;
  points: string[]; verse?: string; verseRef?: string;
  hadith?: string; hadithSource?: string;
}

export const lessons: Lesson[] = [
  {
    id:1, title:"The Five Pillars of Islam", category:"Foundations", level:"Beginner", duration:"10 min", emoji:"🕌",
    description:"Learn the five fundamental obligations that every Muslim must fulfill — the foundation of a Muslim's faith and practice.",
    points:["Shahadah: The declaration of faith — 'There is no god but Allah and Muhammad ﷺ is His messenger'","Salah: Performing the five daily prayers facing the Qibla","Zakat: Giving 2.5% of annual savings to those in need","Sawm: Fasting during the month of Ramadan","Hajj: Pilgrimage to Mecca at least once in a lifetime if able"],
    verse:"وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ",
    verseRef:"Al-Bayyinah 98:5",
    hadith:"Islam is built upon five pillars: testifying that there is no god but Allah and that Muhammad is His messenger, establishing prayer, paying Zakat, fasting Ramadan, and making Hajj.",
    hadithSource:"Sahih Bukhari 8",
  },
  {
    id:2, title:"Understanding Tawheed (Oneness of Allah)", category:"Aqeedah", level:"Beginner", duration:"12 min", emoji:"☝️",
    description:"Tawheed — the belief in the absolute Oneness of Allah — is the most fundamental concept in Islam. Understand its three dimensions.",
    points:["Tawheed ar-Rububiyyah: Believing that Allah alone is the Creator, Sustainer and Lord of all creation","Tawheed al-Uluhiyyah: Dedicating all acts of worship exclusively to Allah","Tawheed al-Asma wa Sifat: Affirming all of Allah's beautiful names and attributes as mentioned in Quran and Sunnah","Shirk (associating partners with Allah) is the only unforgivable sin if died upon"],
    verse:"قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ",
    verseRef:"Al-Ikhlas 112:1-2",
    hadith:"The right of Allah upon His servants is that they worship Him alone and associate nothing with Him.",
    hadithSource:"Sahih Bukhari 2856",
  },
  {
    id:3, title:"How to Perform Salah (Prayer)", category:"Worship", level:"Beginner", duration:"15 min", emoji:"🙏",
    description:"A step-by-step guide to performing the five daily prayers correctly — from wudu to the final salam.",
    points:["Make Wudu (ablution): wash hands, mouth, nose, face, arms, head, ears, and feet","Face the Qibla (direction of Mecca) and make your intention (niyyah)","Begin with Takbeer: raise hands and say 'Allahu Akbar'","Recite Al-Fatiha and another surah in the standing position (Qiyam)","Perform Ruku (bowing), Sujood (prostration) and Tashahhud","End with Tasleem: turn right and left saying 'Assalamu alaykum wa rahmatullah'"],
    verse:"إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
    verseRef:"An-Nisa 4:103",
    hadith:"The first matter that the servant will be brought to account for on the Day of Judgement is the prayer.",
    hadithSource:"Sunan An-Nasai",
  },
  {
    id:4, title:"Ramadan: The Month of the Quran", category:"Worship", level:"Intermediate", duration:"10 min", emoji:"🌙",
    description:"Learn the significance of Ramadan, why we fast, and how to maximize the blessings of this sacred month.",
    points:["Ramadan is the 9th month of the Islamic calendar, when the Quran was first revealed","Fasting (Sawm) runs from Fajr (dawn) to Maghrib (sunset) — abstaining from food, drink, and intimate relations","Laylatul Qadr (Night of Power) in the last 10 nights is better than 1000 months","Taraweeh prayers and increased Quran recitation are encouraged","Zakat al-Fitr must be paid before Eid prayer","Eid al-Fitr celebrates the completion of Ramadan"],
    verse:"شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ",
    verseRef:"Al-Baqarah 2:185",
    hadith:"When the month of Ramadan starts, the gates of heaven are opened and the gates of Hell are closed and the devils are chained.",
    hadithSource:"Sahih Bukhari 1899",
  },
  {
    id:5, title:"The Beautiful Names of Allah (Al-Asma Al-Husna)", category:"Aqeedah", level:"Intermediate", duration:"20 min", emoji:"💫",
    description:"Allah has 99 beautiful names, each describing one of His perfect attributes. Knowing them deepens your love and understanding of Allah.",
    points:["Ar-Rahman (الرحمن) — The Most Gracious: encompasses all creation with mercy","Ar-Raheem (الرحيم) — The Most Merciful: special mercy for believers","Al-Malik (الملك) — The King: absolute sovereignty over all creation","Al-Quddus (القدوس) — The Pure: free from all imperfections","Al-Ghafoor (الغفور) — The Forgiving: forgives the sins of His servants","Al-Wadood (الودود) — The Loving: has great love for His believing servants","Al-Hayy (الحي) — The Ever-Living: eternal life with no beginning or end"],
    verse:"وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى فَادْعُوهُ بِهَا",
    verseRef:"Al-Araf 7:180",
    hadith:"Allah has ninety-nine names. Whoever memorizes and acts upon them will enter Paradise.",
    hadithSource:"Sahih Bukhari 2736",
  },
  {
    id:6, title:"Islamic Character & Akhlaq", category:"Character", level:"Beginner", duration:"10 min", emoji:"⭐",
    description:"The Prophet ﷺ was sent to perfect good character. Learn the key virtues every Muslim should develop.",
    points:["Truthfulness (Sidq): Always speak the truth even when it is difficult","Trustworthiness (Amanah): Fulfill all promises and trusts placed in you","Patience (Sabr): Endure hardships without complaint, knowing Allah is with the patient","Gratitude (Shukr): Thank Allah in all circumstances — this increases His blessings","Humility (Tawadu): Avoid arrogance; the humble are elevated by Allah","Generosity (Karam): Give freely; charity does not decrease wealth","Kindness to all: The Prophet ﷺ was kind to humans, animals, and all creation"],
    verse:"وَإِنَّكَ لَعَلَى خُلُقٍ عَظِيمٍ",
    verseRef:"Al-Qalam 68:4",
    hadith:"The most complete of the believers in faith are those with the best character, and the best of you are those who are best to their women.",
    hadithSource:"At-Tirmidhi 1162",
  },
  {
    id:7, title:"Zakat: Purification of Wealth", category:"Pillars", level:"Intermediate", duration:"12 min", emoji:"💰",
    description:"Zakat is the third pillar of Islam — an annual obligatory charity that purifies your wealth and helps those in need.",
    points:["Zakat is 2.5% of savings held for one lunar year above the Nisab threshold","Nisab = the value of 85 grams of gold or 595 grams of silver","Eight categories eligible for Zakat: the poor, the needy, Zakat workers, those whose hearts are to be reconciled, those in bondage, debtors, for the cause of Allah, and travelers","Zakat al-Fitr: a special charity paid at end of Ramadan, equivalent to one meal per family member","Zakat differs from Sadaqah, which is voluntary charity and can be given to anyone"],
    verse:"خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا",
    verseRef:"At-Tawbah 9:103",
    hadith:"Whoever is made wealthy by Allah and does not pay Zakat of his wealth will have it made into a baldheaded poisonous male snake.",
    hadithSource:"Sahih Bukhari 1403",
  },
  {
    id:8, title:"Death, Barzakh & The Afterlife", category:"Aqeedah", level:"Intermediate", duration:"15 min", emoji:"🌿",
    description:"Understanding death and what comes after — the grave, resurrection, judgement, and the final abode — is essential Islamic knowledge.",
    points:["Death is inevitable and can come at any moment — prepare with good deeds","Barzakh: the period between death and resurrection in the grave","The first three questions in the grave: Who is your Lord? What is your religion? Who is your prophet?","Yawm al-Qiyamah (Day of Resurrection): all will be raised and gathered","The Mizan (Scale): deeds will be weighed; the weight of good vs bad determines reward","Sirat: the bridge over Hell — the speed of crossing depends on one's deeds","Jannah (Paradise) and Jahannam (Hell) are real, eternal destinations"],
    verse:"كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ثُمَّ إِلَيْنَا تُرْجَعُونَ",
    verseRef:"Al-Ankabut 29:57",
    hadith:"Be in this world as if you were a stranger or a wayfarer.",
    hadithSource:"Sahih Bukhari 6416",
  },
  {
    id:9, title:"Tawbah: The Power of Repentance", category:"Spirituality", level:"Beginner", duration:"8 min", emoji:"💚",
    description:"No matter how many sins one has committed, Allah's mercy is greater. Learn the conditions and beauty of sincere repentance.",
    points:["Conditions of valid Tawbah: stop the sin, regret it sincerely, firm resolve not to return to it","Allah's door of repentance is open until the sun rises from the West","Tawbah must also involve restituting others' rights if they were wronged","Allah loves the oft-repenting: He described them in the Quran with love","Even the worst sinners are forgiven if they repent before death"],
    verse:"قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
    verseRef:"Az-Zumar 39:53",
    hadith:"Every son of Adam commits sins, and the best of those who commit sins are those who repent.",
    hadithSource:"At-Tirmidhi 2499",
  },
  {
    id:10, title:"The Life of Prophet Muhammad ﷺ", category:"Seerah", level:"Beginner", duration:"20 min", emoji:"🌟",
    description:"An introduction to the life of the final Prophet — his birth, the revelation, migration to Madinah, and his noble character.",
    points:["Born in Mecca in 570 CE, known as 'Al-Amin' (The Trustworthy) before prophethood","First revelation came at age 40 in the Cave of Hira — the first word revealed was 'Iqra' (Read)","Faced severe persecution in Mecca for 13 years while calling to Islam","Hijra (migration) to Madinah in 622 CE — this marks the beginning of the Islamic calendar","Built a united Islamic community (Ummah) in Madinah over 10 years","Performed one Hajj in his lifetime — the Farewell Pilgrimage in 632 CE","Passed away at age 63, leaving behind the Quran and Sunnah as guidance"],
    verse:"لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ",
    verseRef:"Al-Ahzab 33:21",
    hadith:"I was sent to perfect good character.",
    hadithSource:"Al-Muwatta",
  },
  {
    id:11, title:"Quran: The Book of Allah", category:"Quran", level:"Beginner", duration:"10 min", emoji:"📖",
    description:"Learn about the miraculous nature of the Quran — its revelation, preservation, structure, and how to connect with it daily.",
    points:["Revealed over 23 years to Prophet Muhammad ﷺ through Angel Jibreel","Divided into 114 Surahs, 30 Juz (parts), and 6,236 verses","Perfectly preserved — Allah Himself guaranteed its protection (15:9)","The Quran is a complete guide for life: belief, worship, law, ethics, and history","Reciting one letter earns 10 good deeds; Quran intercedes for its reader on Qiyamah","Tajweed: the science of correct Quran recitation with proper pronunciation and rules","The best act of worship while fasting is reciting the Quran"],
    verse:"إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ",
    verseRef:"Al-Hijr 15:9",
    hadith:"Recite the Quran, for on the Day of Resurrection it will come as an intercessor for its companions.",
    hadithSource:"Sahih Muslim 804",
  },
  {
    id:12, title:"Dua: The Weapon of the Believer", category:"Worship", level:"Beginner", duration:"8 min", emoji:"🤲",
    description:"Dua (supplication) is the most direct connection between you and Allah. Learn the etiquette and best times for dua.",
    points:["Dua is worship — it shows humility and reliance on Allah","Best times: last third of the night, between adhan and iqamah, during rain, while prostrating in prayer","Make dua with certainty that Allah will answer — doubt weakens your dua","Start with praising Allah and sending peace on the Prophet ﷺ before making your request","Dua is always answered: either granted, replaced with something better, or saved for the Hereafter","Avoid haram food and income as they are barriers to accepted duas","Make dua in all languages — Arabic is preferred but any sincere language is accepted"],
    verse:"وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
    verseRef:"Ghafir 40:60",
    hadith:"Dua is the essence of worship.",
    hadithSource:"At-Tirmidhi 3371",
  },
];

export const lessonCategories = [
  {id:"all",label:"All Lessons",emoji:"📚"},
  {id:"Foundations",label:"Foundations",emoji:"🕌"},
  {id:"Aqeedah",label:"Aqeedah",emoji:"☝️"},
  {id:"Worship",label:"Worship",emoji:"🙏"},
  {id:"Pillars",label:"Pillars",emoji:"💫"},
  {id:"Character",label:"Character",emoji:"⭐"},
  {id:"Spirituality",label:"Spirituality",emoji:"💚"},
  {id:"Seerah",label:"Seerah",emoji:"🌟"},
  {id:"Quran",label:"Quran",emoji:"📖"},
];
