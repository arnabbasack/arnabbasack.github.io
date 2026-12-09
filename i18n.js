/* =========================================================
   Graminova AI - All Indian Languages (8th Schedule + English)
   23 Languages: English + all 22 Scheduled Languages of India
   ========================================================= */

(function () {
  "use strict";

  const LANG_STORAGE_KEY = "gramskill-lang";

  const LANGUAGES = [
    { code: "en", nativeName: "English", englishName: "English", script: "Latin", region: "Pan-India", dir: "ltr", bcp47: "en-IN" },
    { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", script: "Devanagari", region: "North & Central India", dir: "ltr", bcp47: "hi-IN" },
    { code: "bn", nativeName: "বাংলা", englishName: "Bengali", script: "Bengali-Assamese", region: "West Bengal, Tripura", dir: "ltr", bcp47: "bn-IN" },
    { code: "te", nativeName: "తెలుగు", englishName: "Telugu", script: "Telugu", region: "Andhra Pradesh, Telangana", dir: "ltr", bcp47: "te-IN" },
    { code: "mr", nativeName: "मराठी", englishName: "Marathi", script: "Devanagari", region: "Maharashtra, Goa", dir: "ltr", bcp47: "mr-IN" },
    { code: "ta", nativeName: "தமிழ்", englishName: "Tamil", script: "Tamil", region: "Tamil Nadu, Puducherry", dir: "ltr", bcp47: "ta-IN" },
    { code: "ur", nativeName: "اردو", englishName: "Urdu", script: "Perso-Arabic", region: "Pan-India, J&K, UP, Telangana", dir: "rtl", bcp47: "ur-IN" },
    { code: "gu", nativeName: "ગુજરાતી", englishName: "Gujarati", script: "Gujarati", region: "Gujarat, DNH & DD", dir: "ltr", bcp47: "gu-IN" },
    { code: "kn", nativeName: "ಕನ್ನಡ", englishName: "Kannada", script: "Kannada", region: "Karnataka", dir: "ltr", bcp47: "kn-IN" },
    { code: "or", nativeName: "ଓଡ଼ିଆ", englishName: "Odia", script: "Odia", region: "Odisha", dir: "ltr", bcp47: "or-IN" },
    { code: "ml", nativeName: "മലയാളം", englishName: "Malayalam", script: "Malayalam", region: "Kerala, Lakshadweep", dir: "ltr", bcp47: "ml-IN" },
    { code: "pa", nativeName: "ਪੰਜਾਬੀ", englishName: "Punjabi", script: "Gurmukhi", region: "Punjab, Chandigarh", dir: "ltr", bcp47: "pa-IN" },
    { code: "as", nativeName: "অসমীয়া", englishName: "Assamese", script: "Bengali-Assamese", region: "Assam", dir: "ltr", bcp47: "as-IN" },
    { code: "mai", nativeName: "मैथिली", englishName: "Maithili", script: "Devanagari", region: "Bihar, Jharkhand", dir: "ltr", bcp47: "hi-IN" },
    { code: "sat", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", englishName: "Santali", script: "Ol Chiki", region: "Jharkhand, Odisha, WB", dir: "ltr", bcp47: "sat-IN" },
    { code: "ks", nativeName: "کٲشُر / कश्मीरी", englishName: "Kashmiri", script: "Perso-Arabic / Devanagari", region: "Jammu & Kashmir", dir: "rtl", bcp47: "ks-IN" },
    { code: "ne", nativeName: "नेपाली", englishName: "Nepali", script: "Devanagari", region: "Sikkim, Darjeeling", dir: "ltr", bcp47: "ne-IN" },
    { code: "kok", nativeName: "कोंकणी", englishName: "Konkani", script: "Devanagari", region: "Goa, Coastal Karnataka", dir: "ltr", bcp47: "kok-IN" },
    { code: "sd", nativeName: "سنڌي / सिन्धी", englishName: "Sindhi", script: "Perso-Arabic / Devanagari", region: "Gujarat, Maharashtra, Rajasthan", dir: "rtl", bcp47: "sd-IN" },
    { code: "doi", nativeName: "डोगरी", englishName: "Dogri", script: "Devanagari", region: "Jammu, Himachal Pradesh", dir: "ltr", bcp47: "doi-IN" },
    { code: "mni", nativeName: "ꯃꯩꯇꯩꯂꯣꯟ", englishName: "Manipuri (Meitei)", script: "Meitei Mayek", region: "Manipur", dir: "ltr", bcp47: "mni-IN" },
    { code: "brx", nativeName: "बड़ो", englishName: "Bodo", script: "Devanagari", region: "Assam (Bodoland)", dir: "ltr", bcp47: "brx-IN" },
    { code: "sa", nativeName: "संस्कृतम्", englishName: "Sanskrit", script: "Devanagari", region: "Classical Heritage (Pan-India)", dir: "ltr", bcp47: "sa-IN" }
  ];

  // Core UI translation strings for all 23 languages (missing keys safely fall back to English)
  const TRANSLATIONS = {
    en: {
      "nav.home": "Home",
      "nav.dashboard": "Dashboard",
      "nav.courses": "Courses",
      "nav.profile": "Profile",
      "nav.security": "Security",
      "nav.allLangs": "All 23 Languages",
      "brand.tagline": "Learning to Livelihood · 23 Indian Languages",
      "hero.eyebrow": "SkillSetu · Skill India · NEP 2020 · SDG 4 & 8",
      "hero.title": "From Local-Language Micro-Learning to Verified Livelihood",
      "hero.subtitle": "SkillSetu delivers 5–7 minute offline-first lessons in Odia, Hindi, English, and all 22 Scheduled Indian Languages — with a Skill-Gap Mapper, grounded AI tutor, QR Skill Passport, and local job connect.",
      "hero.ctaPrimary": "Open Student Dashboard",
      "hero.ctaSecondary": "Browse Courses",
      "hero.statLangs": "Indian Languages",
      "hero.statCourses": "Interactive Courses",
      "hero.statSecurity": "Encrypted & Offline",
      "sec.centerTitle": "Security & Privacy Center",
      "sec.lockTitle": "Student Session Locked",
      "sec.lockDesc": "Enter your PIN or password to unlock your learning dashboard.",
      "sec.pinLabel": "Student PIN / Password",
      "sec.unlockBtn": "Unlock Session",
      "sec.unlockedToast": "Session unlocked securely",
      "home.whyTitle": "Why Graminova AI?",
      "home.whySub": "Built for rural students who need secure, multilingual and practical digital learning.",
      "home.featuredTitle": "Featured Courses",
      "home.featuredSub": "Interactive lessons, verified quizzes, and downloadable offline packs.",
      "home.viewAll": "View all courses",
      "home.langBannerTitle": "Learn in Every Scheduled Indian Language",
      "home.langBannerSub": "Switch instantly between all 22 Constitution-recognized Indian languages and English.",
      "home.ctaTitle": "Start learning with the secure student dashboard",
      "home.ctaSub": "Track progress, take quizzes, ask the AI tutor, and earn verified certificates.",
      "home.ctaBtn": "Go to Dashboard",
      "dash.welcome": "Welcome back",
      "dash.continue": "Continue Learning",
      "dash.recommended": "Recommended Courses",
      "dash.activity": "Recent Activity",
      "dash.aiTitle": "AI Learning Assistant",
      "dash.aiBtn": "Ask AI Tutor",
      "courses.title": "Course Catalogue",
      "courses.sub": "Explore skill courses designed for rural students and young learners.",
      "courses.searchPlaceholder": "Search courses (e.g., python, safety, marketing)",
      "profile.title": "Student Profile",
      "profile.edit": "Edit Profile",
      "profile.certs": "Verified Certificates"
    },
    hi: {
      "nav.home": "होम",
      "nav.dashboard": "डैशबोर्ड",
      "nav.courses": "कोर्स",
      "nav.profile": "प्रोफ़ाइल",
      "nav.security": "सुरक्षा",
      "nav.allLangs": "सभी 23 भाषाएँ",
      "brand.tagline": "कहीं भी सीखें। कौशल बढ़ाएँ।",
      "hero.eyebrow": "KIIT हैकाथॉन 2027 · स्वस्थ और सशक्त गाँव",
      "hero.title": "ग्रामीण विद्यार्थियों के लिए डिजिटल शिक्षा और कौशल विकास",
      "hero.subtitle": "भारत की सभी 22 अनुसूचित भाषाओं और अंग्रेज़ी में कंप्यूटर, AI, साइबर सुरक्षा और रोजगार-कौशल सीखें — इंटरैक्टिव पाठ, क्विज़, प्रमाणपत्र और ऑफलाइन पैक के साथ।",
      "hero.ctaPrimary": "छात्र डैशबोर्ड खोलें",
      "hero.ctaSecondary": "कोर्स देखें",
      "hero.statLangs": "भारतीय भाषाएँ",
      "hero.statCourses": "इंटरैक्टिव कोर्स",
      "hero.statSecurity": "सुरक्षित व ऑफलाइन",
      "home.whyTitle": "ग्रामीनोवा AI क्यों?",
      "home.whySub": "ग्रामीण छात्रों के लिए सरल, बहुभाषी, सुरक्षित और व्यावहारिक डिजिटल शिक्षा।",
      "home.featuredTitle": "प्रमुख कोर्स",
      "home.featuredSub": "इंटरैक्टिव पाठ, क्विज़ और ऑफलाइन अध्ययन सामग्री।",
      "home.viewAll": "सभी कोर्स देखें",
      "home.langBannerTitle": "हर भारतीय भाषा में सीखें",
      "home.langBannerSub": "संविधान की सभी 22 अनुसूचित भारतीय भाषाओं और अंग्रेज़ी में तुरंत बदलें।",
      "home.ctaTitle": "सुरक्षित छात्र डैशबोर्ड के साथ सीखना शुरू करें",
      "home.ctaBtn": "डैशबोर्ड पर जाएँ",
      "dash.welcome": "पुनः स्वागत है",
      "dash.continue": "सीखना जारी रखें",
      "dash.recommended": "अनुशंसित कोर्स",
      "dash.activity": "हाल की गतिविधि",
      "dash.aiTitle": "AI शिक्षण सहायक",
      "dash.aiBtn": "AI शिक्षक से पूछें",
      "courses.title": "कोर्स सूची",
      "courses.sub": "ग्रामीण छात्रों और युवाओं के लिए व्यावहारिक कौशल पाठ्यक्रम।",
      "courses.searchPlaceholder": "कोर्स खोजें (जैसे: python, सुरक्षा)",
      "profile.title": "छात्र प्रोफ़ाइल",
      "profile.edit": "प्रोफ़ाइल संपादित करें",
      "profile.certs": "सत्यापित प्रमाणपत्र"
    },
    bn: {
      "nav.home": "হোম",
      "nav.dashboard": "ড্যাশবোর্ড",
      "nav.courses": "কোর্সসমূহ",
      "nav.profile": "প্রোফাইল",
      "nav.security": "সুরক্ষা",
      "nav.allLangs": "সব ২৩টি ভাষা",
      "brand.tagline": "যেকোনো জায়গায় শিখুন। দক্ষতা গড়ুন।",
      "hero.eyebrow": "KIIT হ্যাকাথন ২০২৭ · সুস্থ ও ক্ষমতায়িত গ্রাম",
      "hero.title": "গ্রামীণ শিক্ষার্থীদের জন্য ডিজিটাল শিক্ষা ও দক্ষতা উন্নয়ন",
      "hero.subtitle": "ভারতের সব ২২টি স্বীকৃত ভাষা ও ইংরেজিতে পড়াশোনা, সাইবার সুরক্ষা ও কর্মমুখী দক্ষতা শিখুন — ইন্টারঅ্যাক্টিভ পাঠ, কুইজ, সার্টিফিকেট ও অফলাইন প্যাকসহ।",
      "hero.ctaPrimary": "স্টুডেন্ট ড্যাশবোর্ড খুলুন",
      "hero.ctaSecondary": "কোর্স দেখুন",
      "hero.statLangs": "ভারতীয় ভাষা",
      "hero.statCourses": "ইন্টারঅ্যাক্টিভ কোর্স",
      "hero.statSecurity": "সুরক্ষিত ও অফলাইন",
      "home.whyTitle": "কেন গ্রামীনোভা AI?",
      "home.whySub": "গ্রামীণ শিক্ষার্থীদের জন্য নিরাপদ, বহুভাষিক ও ব্যবহারিক ডিজিটাল শিক্ষা।",
      "home.featuredTitle": "জনপ্রিয় কোর্স",
      "home.viewAll": "সব কোর্স দেখুন",
      "home.langBannerTitle": "প্রতিটি ভারতীয় ভাষায় শিখুন",
      "home.ctaTitle": "সুরক্ষিত ড্যাশবোর্ড দিয়ে শেখা শুরু করুন",
      "home.ctaBtn": "ড্যাশবোর্ডে যান",
      "dash.welcome": "স্বাগতম",
      "dash.continue": "শেখা চালিয়ে যান",
      "dash.recommended": "প্রস্তাবিত কোর্স",
      "dash.activity": "সাম্প্রতিক কার্যকলাপ",
      "dash.aiTitle": "AI শিক্ষা সহায়ক",
      "dash.aiBtn": "AI-কে প্রশ্ন করুন",
      "courses.title": "কোর্স ক্যাটালগ",
      "courses.searchPlaceholder": "কোর্স খুঁজুন...",
      "profile.title": "শিক্ষার্থীর প্রোফাইল",
      "profile.edit": "প্রোফাইল সম্পাদনা",
      "profile.certs": "যাচাইকৃত সার্টিফিকেট"
    },
    te: {
      "nav.home": "హోమ్",
      "nav.dashboard": "డాష్‌బోర్డ్",
      "nav.courses": "కోర్సులు",
      "nav.profile": "ప్రొఫైల్",
      "nav.security": "భద్రత",
      "nav.allLangs": "అన్ని 23 భాషలు",
      "hero.title": "గ్రామీణ విద్యార్థుల కోసం డిజిటల్ విద్య మరియు నైపుణ్య అభివృద్ధి",
      "hero.ctaPrimary": "విద్యార్థి డాష్‌బోర్డ్ తెరవండి",
      "hero.ctaSecondary": "కోర్సులు చూడండి",
      "home.whyTitle": "గ్రామినోవా AI ఎందుకు?",
      "home.featuredTitle": "ప్రముఖ కోర్సులు",
      "dash.welcome": "తిరిగి స్వాగతం",
      "dash.continue": "నేర్చుకోవడం కొనసాగించండి",
      "dash.aiTitle": "AI అభ్యాస సహాయకుడు",
      "courses.title": "కోర్సుల జాబితా",
      "profile.title": "విద్యార్థి ప్రొఫైల్"
    },
    mr: {
      "nav.home": "मुख्यपृष्ठ",
      "nav.dashboard": "डॅशबोर्ड",
      "nav.courses": "अभ्यासक्रम",
      "nav.profile": "प्रोफाइल",
      "nav.security": "सुरक्षा",
      "nav.allLangs": "सर्व २३ भाषा",
      "hero.title": "ग्रामीण विद्यार्थ्यांसाठी डिजिटल शिक्षण आणि कौशल्य विकास",
      "hero.ctaPrimary": "विद्यार्थी डॅशबोर्ड उघडा",
      "hero.ctaSecondary": "अभ्यासक्रम पहा",
      "home.whyTitle": "ग्रामिनोव्हा AI का?",
      "home.featuredTitle": "लोकप्रिय अभ्यासक्रम",
      "dash.welcome": "पुन्हा स्वागत आहे",
      "dash.continue": "शिकणे सुरू ठेवा",
      "dash.aiTitle": "AI शिक्षण सहाय्यक",
      "courses.title": "अभ्यासक्रम सूची",
      "profile.title": "विद्यार्थी प्रोफाइल"
    },
    ta: {
      "nav.home": "முகப்பு",
      "nav.dashboard": "டாஷ்போர்டு",
      "nav.courses": "பாடங்கள்",
      "nav.profile": "சுயவிவரம்",
      "nav.security": "பாதுகாப்பு",
      "nav.allLangs": "அனைத்து 23 மொழிகள்",
      "hero.title": "கிராமப்புற மாணவர்களுக்கான டிஜிட்டல் கல்வி மற்றும் திறன் மேம்பாடு",
      "hero.ctaPrimary": "மாணவர் டாஷ்போர்டு",
      "hero.ctaSecondary": "பாடங்களைப் பார்க்க",
      "home.whyTitle": "ஏன் கிராமினோவா AI?",
      "home.featuredTitle": "சிறப்பு பாடங்கள்",
      "dash.welcome": "மீண்டும் வரவேற்கிறோம்",
      "dash.continue": "தொடர்ந்து கற்கவும்",
      "dash.aiTitle": "AI கற்றல் உதவியாளர்",
      "courses.title": "பாடப் பட்டியல்",
      "profile.title": "மாணவர் சுயவிவரம்"
    },
    ur: {
      "nav.home": "ہوم",
      "nav.dashboard": "ڈیش بورڈ",
      "nav.courses": "کورسز",
      "nav.profile": "پروفائل",
      "nav.security": "سیکیورٹی",
      "nav.allLangs": "تمام 23 زبانیں",
      "hero.title": "دیہی طلباء کے لیے ڈیجیٹل تعلیم اور مہارت کی ترقی",
      "hero.ctaPrimary": "اسٹوڈنٹ ڈیش بورڈ کھولیں",
      "hero.ctaSecondary": "کورسز دیکھیں",
      "home.whyTitle": "گرامینووا AI کیوں؟",
      "home.featuredTitle": "نمایاں کورسز",
      "dash.welcome": "خوش آمدید",
      "dash.continue": "سیکھنا جاری رکھیں",
      "dash.aiTitle": "AI تعلیمی معاون",
      "courses.title": "کورس کی فہرست",
      "profile.title": "طالب علم کی پروفائل"
    },
    gu: {
      "nav.home": "હોમ",
      "nav.dashboard": "ડેશબોર્ડ",
      "nav.courses": "કોર્સ",
      "nav.profile": "પ્રોફાઇલ",
      "nav.security": "સુરક્ષા",
      "nav.allLangs": "બધી ૨૩ ભાષાઓ",
      "hero.title": "ગ્રામીણ વિદ્યાર્થીઓ માટે ડિજિટલ શિક્ષણ અને કૌશલ્ય વિકાસ",
      "hero.ctaPrimary": "વિદ્યાર્થી ડેશબોર્ડ ખોલો",
      "hero.ctaSecondary": "કોર્સ જુઓ",
      "home.whyTitle": "ગ્રામિનોવા AI શા માટે?",
      "home.featuredTitle": "મુખ્ય કોર્સ",
      "dash.welcome": "ફરી સ્વાગત છે",
      "dash.continue": "શીખવાનું ચાલુ રાખો",
      "courses.title": "કોર્સ કેટલોગ",
      "profile.title": "વિદ્યાર્થી પ્રોફાઇલ"
    },
    kn: {
      "nav.home": "ಮುಖಪುಟ",
      "nav.dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      "nav.courses": "ಕೋರ್ಸ್‌ಗಳು",
      "nav.profile": "ಪ್ರೊಫೈಲ್",
      "nav.security": "ಭದ್ರತೆ",
      "nav.allLangs": "ಎಲ್ಲಾ 23 ಭಾಷೆಗಳು",
      "hero.title": "ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಡಿಜಿಟಲ್ ಶಿಕ್ಷಣ ಮತ್ತು ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ",
      "hero.ctaPrimary": "ವಿದ್ಯಾರ್ಥಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ",
      "hero.ctaSecondary": "ಕೋರ್ಸ್‌ಗಳನ್ನು ನೋಡಿ",
      "home.whyTitle": "ಗ್ರಾಮಿನೋವಾ AI ಏಕೆ?",
      "dash.welcome": "ಮರಳಿ ಸ್ವಾಗತ",
      "courses.title": "ಕೋರ್ಸ್ ಪಟ್ಟಿ",
      "profile.title": "ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್"
    },
    or: {
      "nav.home": "ହୋମ୍",
      "nav.dashboard": "ଡ୍ୟାସବୋର୍ଡ",
      "nav.courses": "କୋର୍ସ",
      "nav.profile": "ପ୍ରୋଫାଇଲ୍",
      "nav.security": "ସୁରକ୍ଷା",
      "nav.allLangs": "ସମସ୍ତ ୨୩ଟି ଭାଷା",
      "brand.tagline": "ଶିକ୍ଷାରୁ ଜୀବିକା · ସ୍କିଲ୍‌ସେତୁ",
      "hero.eyebrow": "SkillSetu · Skill India · NEP 2020 · SDG 4 ଓ 8",
      "hero.title": "ଆଞ୍ଚଳିକ ଭାଷାରେ ୫–୭ ମିନିଟ୍ ଶିକ୍ଷା ଓ ଯାଞ୍ଚିତ ସ୍କିଲ୍ ପାସପୋର୍ଟ",
      "hero.subtitle": "ଓଡ଼ିଆ, ହିନ୍ଦୀ, ଇଂରାଜୀ ସମେତ ସମସ୍ତ ୨୨ଟି ଭାରତୀୟ ଭାଷାରେ ଅଫଲାଇନ୍ ମାଇକ୍ରୋ-ପାଠ, AI ଶିକ୍ଷକ, ଏବଂ ସ୍ଥାନୀୟ ରୋଜଗାର ସଂଯୋଗ।",
      "hero.ctaPrimary": "ଛାତ୍ର ଡ୍ୟାସବୋର୍ଡ ଖୋଲନ୍ତୁ",
      "hero.ctaSecondary": "କୋର୍ସ ଦେଖନ୍ତୁ",
      "home.whyTitle": "SkillSetu କାହିଁକି?",
      "dash.welcome": "ସ୍ୱାଗତମ୍",
      "dash.continue": "ଶିଖିବା ଜାରି ରଖନ୍ତୁ",
      "dash.aiTitle": "ଭର୍ଣ୍ଣାକୁଲାର୍ AI ଶିକ୍ଷକ",
      "courses.title": "କୋର୍ସ ତାଲିକା",
      "profile.title": "ଛାତ୍ର ପ୍ରୋଫାଇଲ୍"
    },
    ml: {
      "nav.home": "ഹോം",
      "nav.dashboard": "ഡാഷ്ബോർഡ്",
      "nav.courses": "കോഴ്സുകൾ",
      "nav.profile": "പ്രൊഫൈൽ",
      "nav.security": "സുരക്ഷ",
      "nav.allLangs": "എല്ലാ 23 ഭാഷകളും",
      "hero.title": "ഗ്രാമീണ വിദ്യാർത്ഥികൾക്കായി ഡിജിറ്റൽ വിദ്യാഭ്യാസവും നൈപുണ്യ വികസനവും",
      "hero.ctaPrimary": "സ്റ്റുഡന്റ് ഡാഷ്ബോർഡ് തുറക്കുക",
      "hero.ctaSecondary": "കോഴ്സുകൾ കാണുക",
      "home.whyTitle": "എന്തുകൊണ്ട് ഗ്രാമിനോവ AI?",
      "dash.welcome": "സ്വാഗതം",
      "courses.title": "കോഴ്സ് പട്ടിക",
      "profile.title": "വിദ്യാർത്ഥി പ്രൊഫൈൽ"
    },
    pa: {
      "nav.home": "ਹੋਮ",
      "nav.dashboard": "ਡੈਸ਼ਬੋਰਡ",
      "nav.courses": "ਕੋਰਸ",
      "nav.profile": "ਪ੍ਰੋਫਾਈਲ",
      "nav.security": "ਸੁਰੱਖਿਆ",
      "nav.allLangs": "ਸਾਰੀਆਂ 23 ਭਾਸ਼ਾਵਾਂ",
      "hero.title": "ਪੇਂਡੂ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਡਿਜੀਟਲ ਸਿੱਖਿਆ ਅਤੇ ਹੁਨਰ ਵਿਕਾਸ",
      "hero.ctaPrimary": "ਵਿਦਿਆਰਥੀ ਡੈਸ਼ਬੋਰਡ ਖੋਲ੍ਹੋ",
      "hero.ctaSecondary": "ਕੋਰਸ ਦੇਖੋ",
      "home.whyTitle": "ਗ੍ਰਾਮੀਨੋਵਾ AI ਕਿਉਂ?",
      "dash.welcome": "ਜੀ ਆਇਆਂ ਨੂੰ",
      "courses.title": "ਕੋਰਸ ਸੂਚੀ",
      "profile.title": "ਵਿਦਿਆਰਥੀ ਪ੍ਰੋਫਾਈਲ"
    },
    as: {
      "nav.home": "হোম",
      "nav.dashboard": "ডেশ্বব'ৰ্ড",
      "nav.courses": "কোৰ্চসমূহ",
      "nav.profile": "প্ৰ'ফাইল",
      "nav.security": "সুৰক্ষা",
      "nav.allLangs": "সকলো ২৩টা ভাষা",
      "hero.title": "গ্ৰাম্য শিক্ষাৰ্থীসকলৰ বাবে ডিজিটেল শিক্ষা আৰু দক্ষতা বিকাশ",
      "hero.ctaPrimary": "ছাত্ৰ ডেশ্বব'ৰ্ড খোলক",
      "hero.ctaSecondary": "কোৰ্চ চাওক",
      "home.whyTitle": "গ্ৰামিনোভা AI কিয়?",
      "dash.welcome": "স্বাগতম",
      "courses.title": "কোৰ্চ তালিকা",
      "profile.title": "ছাত্ৰ প্ৰ'ফাইল"
    },
    mai: {
      "nav.home": "मुख्य पृष्ठ",
      "nav.dashboard": "डैशबोर्ड",
      "nav.courses": "पाठ्यक्रम",
      "nav.profile": "प्रोफ़ाइल",
      "nav.security": "सुरक्षा",
      "hero.title": "ग्रामीण विद्यार्थी सभक लेल डिजिटल शिक्षा आ कौशल विकास",
      "hero.ctaPrimary": "छात्र डैशबोर्ड खोलू",
      "hero.ctaSecondary": "पाठ्यक्रम देखू"
    },
    sat: {
      "nav.home": "ᱚᱲᱟᱜ",
      "nav.dashboard": "ᱰᱮᱥᱵᱳᱨᱰ",
      "nav.courses": "ᱠᱳᱨᱥ",
      "nav.profile": "ᱯᱨᱳᱯᱷᱟᱭᱤᱞ",
      "nav.security": "ᱥੁਰᱠᱷᱤᱭᱟᱹ",
      "hero.title": "ᱟᱹᱛᱩ ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱰᱤᱡᱤᱴᱟᱞ ᱥᱮᱪᱮᱫ ᱟᱨ ᱫᱟᱲᱮ ᱩᱛᱱᱟᱹᱣ",
      "hero.ctaPrimary": "ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱰᱮᱥᱵᱳᱨᱰ ᱡᱷᱤᱡᱽ ᱢᱮ"
    },
    ks: {
      "nav.home": "گھر",
      "nav.dashboard": "ڈیش بورڈ",
      "nav.courses": "کورس",
      "nav.profile": "پروفائل",
      "nav.security": "حفاظت",
      "hero.title": "دیہی طالب علمن خٲطرٕ ڈیجیٹل تعلیم تہٕ مہارت",
      "hero.ctaPrimary": "ڈیش بورڈ کھولِو"
    },
    ne: {
      "nav.home": "गृहपृष्ठ",
      "nav.dashboard": "ड्यासबोर्ड",
      "nav.courses": "पाठ्यक्रम",
      "nav.profile": "प्रोफाइल",
      "nav.security": "सुरक्षा",
      "hero.title": "ग्रामीण विद्यार्थीहरूका लागि डिजिटल शिक्षा र सीप विकास",
      "hero.ctaPrimary": "विद्यार्थी ड्यासबोर्ड खोल्नुहोस्",
      "hero.ctaSecondary": "पाठ्यक्रम हेर्नुहोस्"
    },
    kok: {
      "nav.home": "मुखेल पान",
      "nav.dashboard": "डॅशबोर्ड",
      "nav.courses": "अभ्यासक्रम",
      "nav.profile": "प्रोफायल",
      "nav.security": "सुरक्षा",
      "hero.title": "ग्रामीण विद्यार्थ्यांखातीर डिजिटल शिक्षण आनी कौशल्य विकास",
      "hero.ctaPrimary": "विद्यार्थी डॅशबोर्ड उघडात"
    },
    sd: {
      "nav.home": "گهر",
      "nav.dashboard": "ڊيش بورڊ",
      "nav.courses": "ڪورس",
      "nav.profile": "پروفائيل",
      "nav.security": "سيڪيورٽي",
      "hero.title": "ڳوٺاڻن شاگردن لاءِ ڊجيٽل تعليم ۽ هنر جي ترقي",
      "hero.ctaPrimary": "شاگرد ڊيش بورڊ کوليو"
    },
    doi: {
      "nav.home": "होम",
      "nav.dashboard": "डैशबोर्ड",
      "nav.courses": "कोर्स",
      "nav.profile": "प्रोफाइल",
      "nav.security": "सुरक्षा",
      "hero.title": "ग्रामीण विद्यार्थियें आस्तै डिजिटल शिक्षा ते कौशल विकास",
      "hero.ctaPrimary": "छात्र डैशबोर्ड खोल्हो"
    },
    mni: {
      "nav.home": "ꯃꯔꯨꯑꯣꯏꯕ",
      "nav.dashboard": "ꯗꯦꯁꯕꯣꯔꯗ",
      "nav.courses": "ꯀꯣꯔꯁ",
      "nav.profile": "ꯄ꯭ꯔꯣꯐꯥꯏꯜ",
      "nav.security": "ꯉꯥꯛꯁꯦꯜ",
      "hero.title": "ꯈꯨꯡꯒꯪꯒꯤ ꯃꯍꯩꯔꯣꯏꯁꯤꯡꯒꯤ ꯗꯤꯖꯤꯇꯦꯜ ꯃꯍꯩ ꯑꯃꯁꯨꯡ ꯍꯩꯁꯤꯡꯕꯥ",
      "hero.ctaPrimary": "ꯃꯍꯩꯔꯣꯏ ꯗꯦꯁꯕꯣꯔꯗ ꯍꯥꯡꯗꯣꯛꯎ"
    },
    brx: {
      "nav.home": "गिबि बिलाइ",
      "nav.dashboard": "डेसबर्ड",
      "nav.courses": "फरायमुं",
      "nav.profile": "प्रफाइल",
      "nav.security": "रैखा",
      "hero.title": "गामि फरायसाफोरनि थाखाय डिजिटेल सोलोंथाइ आरो रोंगौथि जौगानाय",
      "hero.ctaPrimary": "फरायसा डेसबर्ड खेव"
    },
    sa: {
      "nav.home": "मुख्यपृष्ठम्",
      "nav.dashboard": "नियन्त्रणफलकम्",
      "nav.courses": "पाठ्यक्रमाः",
      "nav.profile": "परिचयपत्रम्",
      "nav.security": "सुरक्षा",
      "nav.allLangs": "सर्वाः २३ भाषाः",
      "hero.title": "ग्रामीणछात्रेभ्यः डिजिटलशिक्षा कौशलविकासश्च",
      "hero.ctaPrimary": "छात्रनियन्त्रणफलकं उद्घाटयतु",
      "hero.ctaSecondary": "पाठ्यक्रमान् पश्यतु",
      "home.whyTitle": "किमर्थं ग्रामीनोवा AI?",
      "dash.welcome": "सुस्वागतम्",
      "courses.title": "पाठ्यक्रमसूची",
      "profile.title": "छात्रपरिचयः"
    }
  };

  function getLangMeta(codeOrName) {
    const val = String(codeOrName || "").trim();
    return (
      LANGUAGES.find((l) => l.code === val) ||
      LANGUAGES.find((l) => l.nativeName === val) ||
      LANGUAGES.find((l) => l.englishName.toLowerCase() === val.toLowerCase()) ||
      LANGUAGES[0]
    );
  }

  function getCurrentLang() {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) || "en";
    return getLangMeta(saved).code;
  }

  function setLanguage(codeOrName) {
    const meta = getLangMeta(codeOrName);
    localStorage.setItem(LANG_STORAGE_KEY, meta.code);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    applyTranslations();
    document.dispatchEvent(new CustomEvent("graminova:lang-changed", { detail: meta }));
    return meta;
  }

  function t(key, fallback) {
    const code = getCurrentLang();
    const dict = TRANSLATIONS[code] || TRANSLATIONS.en;
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    if (TRANSLATIONS.en && Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key)) {
      return TRANSLATIONS.en[key];
    }
    return fallback !== undefined ? fallback : key;
  }

  function populateSelect(selectEl) {
    if (!selectEl) return;
    const current = getCurrentLang();
    selectEl.innerHTML = "";
    LANGUAGES.forEach((lang) => {
      const opt = document.createElement("option");
      opt.value = lang.code;
      opt.textContent = lang.code === "en"
        ? "English"
        : `${lang.nativeName} (${lang.englishName})`;
      if (lang.code === current) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  function applyTranslations() {
    const code = getCurrentLang();
    const meta = getLangMeta(code);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key, null);
      if (val !== null && val !== key) {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key, null);
      if (val !== null && val !== key) {
        el.setAttribute("placeholder", val);
      }
    });

    const select = document.getElementById("language-select");
    if (select && select.value !== meta.code) {
      select.value = meta.code;
    }

    const activePill = document.getElementById("active-lang-badge");
    if (activePill) {
      activePill.textContent = meta.nativeName;
    }
  }

  function openLanguagePicker() {
    const esc = window.GramSkillSecurity
      ? window.GramSkillSecurity.escapeHTML
      : (s) => String(s || "");

    let modal = document.getElementById("lang-picker-backdrop");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lang-picker-backdrop";
      modal.className = "sec-modal-backdrop";
      document.body.appendChild(modal);
    }

    const current = getCurrentLang();
    const cardsHtml = LANGUAGES.map((lang) => `
      <button type="button" class="lang-card ${lang.code === current ? "active" : ""}" data-pick-lang="${esc(lang.code)}" data-search="${esc((lang.nativeName + " " + lang.englishName + " " + lang.region + " " + lang.script).toLowerCase())}">
        <div class="lang-card-top">
          <strong>${esc(lang.nativeName)}</strong>
          <span class="chip ${lang.dir === "rtl" ? "warn" : "success"}">${esc(lang.script)}</span>
        </div>
        <div class="lang-card-sub">${esc(lang.englishName)} · ${esc(lang.region)}</div>
      </button>
    `).join("");

    modal.innerHTML = `
      <div class="sec-modal sec-modal-lg" role="dialog" aria-modal="true" aria-labelledby="lang-modal-title">
        <div class="sec-modal-header">
          <div>
            <span class="chip success">8th Schedule · 22 Indian Languages + English</span>
            <h2 id="lang-modal-title" style="margin-top:.4rem">🌐 Choose Your Indian Language</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="lang-modal-close">✕</button>
        </div>

        <div class="search-box" style="margin-bottom:1rem">
          <input id="lang-search-input" type="search" placeholder="Search language, script or state (e.g., Tamil, Odia, Santali, Bihar...)" />
        </div>

        <div class="lang-grid" id="lang-picker-grid">
          ${cardsHtml}
        </div>
      </div>
    `;

    modal.classList.add("open");

    const closeBtn = document.getElementById("lang-modal-close");
    closeBtn.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    const searchInput = document.getElementById("lang-search-input");
    setTimeout(() => searchInput && searchInput.focus(), 50);

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      modal.querySelectorAll("[data-pick-lang]").forEach((btn) => {
        const hay = btn.getAttribute("data-search") || "";
        btn.style.display = !q || hay.includes(q) ? "" : "none";
      });
    });

    modal.querySelectorAll("[data-pick-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-pick-lang");
        const chosen = setLanguage(code);
        modal.classList.remove("open");
        if (window.GramSkillUI && window.GramSkillUI.showToast) {
          window.GramSkillUI.showToast(`Language: ${chosen.nativeName} (${chosen.englishName})`);
        }
      });
    });
  }

  function initI18n() {
    const select = document.getElementById("language-select");
    if (select) {
      populateSelect(select);
      select.addEventListener("change", () => {
        const chosen = setLanguage(select.value);
        if (window.GramSkillUI && window.GramSkillUI.showToast) {
          window.GramSkillUI.showToast(`Language: ${chosen.nativeName} (${chosen.englishName})`);
        }
      });
    }
    setLanguage(getCurrentLang());

    document.querySelectorAll("[data-open-lang-picker]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openLanguagePicker();
      });
    });
  }

  window.GramI18n = {
    LANGUAGES,
    getLangMeta,
    getCurrentLang,
    setLanguage,
    t,
    applyTranslations,
    openLanguagePicker,
    initI18n
  };
})();