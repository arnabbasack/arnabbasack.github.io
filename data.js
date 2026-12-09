/* =========================================================
   SkillSetu / Graminova AI - Course Data, Skill-Gap Pathways,
   Local Jobs & Mentors, Roadmap & Integrity-Signed Store
   ========================================================= */

(function () {
  "use strict";

  const STATE_KEY = "graminova_state_v2";

  const DEFAULT_STUDENT = {
    id: "STU-2027-014",
    name: "Aarav Mondal",
    email: "aarav.mondal@example.com",
    phone: "+91 98765 43210",
    location: "Bankura, West Bengal / Odisha Cluster",
    school: "Rural Higher Secondary & ITI Partner Center",
    language: "Odia / Bengali",
    joined: "August 2026",
    bio: "First-generation rural learner building job-ready digital, electrical safety, and Python skills through 5–7 min offline micro-lessons and a verified Skill Passport.",
    studyHours: 28,
    baseQuizAvg: 84
  };

  const DEFAULT_COURSES = [
    {
      id: "c1",
      title: "Data Entry & Computer Fundamentals",
      category: "Digital Literacy",
      roleMatch: "Data Entry & Office Assistant",
      level: "Beginner",
      duration: "4 weeks",
      lessons: 5,
      offlineSize: "1.4 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Priya Sen",
      enrolled: true,
      rating: 4.8,
      students: 1280,
      description:
        "5–7 min micro-lessons on computer basics, spreadsheets, document formatting, internet safety, and email for local office and CSC data-entry roles.",
      color: "linear-gradient(135deg, #16a34a, #0ea5e9)",
      outcomes: [
        "Operate desktop/mobile office tools confidently",
        "Organize client records, folders, and backups",
        "Verify safe websites and spot phishing links",
        "Prepare clean emails and official attachments"
      ],
      syllabus: [
        {
          title: "Introduction to Computers",
          time: "6 min",
          done: true,
          notes: "A computer takes input (keyboard, mouse, touch), processes it via CPU & RAM, stores files, and produces output. Even budget Android phones follow this same model.",
          takeaways: ["Input → Process → Storage → Output", "Task: List 3 input & 3 output devices around you"]
        },
        {
          title: "Hardware & Software Basics",
          time: "6 min",
          done: true,
          notes: "Hardware is physical components; Software is the OS (Windows/Android/Linux) and practical apps like spreadsheets and browsers.",
          takeaways: ["RAM holds active tasks temporarily", "Practice: Check available storage on your device"]
        },
        {
          title: "Files, Folders & Data Entry",
          time: "7 min",
          done: true,
          notes: "Clean folder naming (Year_Village_Records) prevents lost documents. Use Ctrl+C, Ctrl+V, and Ctrl+S shortcuts to work twice as fast.",
          takeaways: ["Always keep backups of certificates", "Check extensions like .pdf, .csv, .jpg"]
        },
        {
          title: "Safe Browsing & Govt Portals",
          time: "6 min",
          done: false,
          notes: "Before entering Aadhaar or phone details, verify the HTTPS padlock and official .gov.in / .nic.in domain ending.",
          takeaways: ["Never install unknown .apk files", "Bookmark trusted Skill India & scholarship sites"]
        },
        {
          title: "Email & Project Task",
          time: "7 min",
          done: false,
          notes: "Project: Draft a job application email with a clear subject line and attach a sample PDF bio-data.",
          takeaways: ["Clear subject + polite greeting", "Never share OTPs or PINs via email"]
        }
      ],
      quiz: [
        {
          q: "Which part of a computer executes instructions and calculations?",
          options: ["Monitor", "CPU (Central Processing Unit)", "Keyboard", "Printer"],
          answer: 1,
          explanation: "The CPU processes instructions and coordinates tasks."
        },
        {
          q: "Which keyboard shortcut copies selected text or files?",
          options: ["Ctrl + X", "Ctrl + V", "Ctrl + C", "Ctrl + Z"],
          answer: 2,
          explanation: "Ctrl + C copies, Ctrl + V pastes, and Ctrl + Z undoes."
        },
        {
          q: "What should you verify before entering personal data on any portal?",
          options: ["Bright colours", "HTTPS padlock & exact domain spelling", "Pop-up banners", "Font style"],
          answer: 1,
          explanation: "HTTPS and exact domain verification protect against phishing."
        }
      ]
    },
    {
      id: "c2",
      title: "Basic Coding with Python",
      category: "Programming",
      roleMatch: "Junior Coding & Automation Assistant",
      level: "Beginner",
      duration: "6 weeks",
      lessons: 5,
      offlineSize: "2.1 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Rahul Das",
      enrolled: true,
      rating: 4.7,
      students: 980,
      description:
        "Short, offline-friendly Python micro-lessons covering variables, conditions, loops, and a practical village shop billing project.",
      color: "linear-gradient(135deg, #0284c7, #22c55e)",
      outcomes: [
        "Write clean beginner Python scripts",
        "Store numbers & text in variables",
        "Use if-else decisions and loops",
        "Build a mini local shop bill calculator"
      ],
      syllabus: [
        {
          title: "What is Programming?",
          time: "5 min",
          done: true,
          notes: "Programming is writing clear step-by-step instructions. Python reads close to plain English and works well on modest hardware.",
          takeaways: ["Algorithms are step-by-step recipes", "Python powers web, data, and automation"]
        },
        {
          title: "First Script & Output",
          time: "6 min",
          done: true,
          notes: "Use print('Namaskar!') to show text. Save scripts with the .py extension.",
          takeaways: ["print() displays text", "Keep indentation consistent (4 spaces)"]
        },
        {
          title: "Variables & Shop Math",
          time: "7 min",
          done: false,
          notes: "Variables hold values like price = 120 or item = 'Rice'. Convert user input using int() before multiplying quantity.",
          takeaways: ["Strings use quotes; numbers do not", "Practice: Compute total = price * qty"]
        },
        {
          title: "Decisions (if / else)",
          time: "6 min",
          done: false,
          notes: "if total >= 500: discount = 50 else: discount = 0. Conditions let apps apply rules automatically.",
          takeaways: ["Use == to compare values", "Colon : starts an indented block"]
        },
        {
          title: "Loops & Mini Billing Project",
          time: "7 min",
          done: false,
          notes: "Project: Use a for-loop over 3 shop items to print an itemized receipt with total.",
          takeaways: ["for i in range(5) repeats 5 times", "Test edge cases like quantity = 0"]
        }
      ],
      quiz: [
        {
          q: "What is the output of print(2 + 3 * 2) in Python?",
          options: ["10", "8", "12", "Error"],
          answer: 1,
          explanation: "Multiplication runs before addition: 3 * 2 = 6, then 2 + 6 = 8."
        },
        {
          q: "Which keyword starts a conditional check in Python?",
          options: ["loop", "check", "if", "when"],
          answer: 2,
          explanation: "Python uses if, elif, and else for conditional logic."
        },
        {
          q: "Which function displays output in Python?",
          options: ["echo()", "show()", "print()", "write()"],
          answer: 2,
          explanation: "print() outputs values to the screen."
        }
      ]
    },
    {
      id: "c7",
      title: "Cyber Hygiene & UPI Digital Safety",
      category: "Cyber Security",
      roleMatch: "Digital Mitra / Safe Banking Learner",
      level: "Beginner",
      duration: "3 weeks",
      lessons: 4,
      offlineSize: "1.2 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Inspector Vikram Nair",
      enrolled: true,
      rating: 4.9,
      students: 1840,
      description:
        "Protect yourself and your community from fake UPI collect requests, OTP fraud, phishing links, and unsafe shared devices.",
      color: "linear-gradient(135deg, #0f766e, #0284c7)",
      outcomes: [
        "Spot fake UPI 'receive money' PIN scams immediately",
        "Create strong passphrases & lock shared sessions",
        "Verify official .gov.in & scholarship portals",
        "Report fraud quickly on helpline 1930"
      ],
      syllabus: [
        {
          title: "How UPI & OTP Scams Work",
          time: "5 min",
          done: true,
          notes: "Golden Rule of UPI: You NEVER enter your UPI PIN to RECEIVE money. Entering a PIN always sends money OUT of your bank account.",
          takeaways: ["PIN is only for paying", "Never share OTP with anyone calling for KYC"]
        },
        {
          title: "Phishing Links & Fake Job Ads",
          time: "6 min",
          done: false,
          notes: "Urgent WhatsApp messages promising free smartphones or instant jobs often lead to fake forms. Check the domain carefully.",
          takeaways: ["Urgency + prize = red flag", "Official Indian govt sites end in .gov.in or .nic.in"]
        },
        {
          title: "Shared Device & Lab Safety",
          time: "6 min",
          done: false,
          notes: "On school or CSC computers, enable Privacy Mode, never save passwords in the browser, and lock/log out before leaving.",
          takeaways: ["Use SkillSetu Privacy Masking on shared PCs", "Clear session before stepping away"]
        },
        {
          title: "Reporting Fraud (1930 Helpline)",
          time: "5 min",
          done: false,
          notes: "Call national cyber helpline 1930 or report at cybercrime.gov.in immediately with transaction reference numbers.",
          takeaways: ["Fast reporting in the golden hour helps freeze funds"]
        }
      ],
      quiz: [
        {
          q: "To RECEIVE ₹500 via UPI, should you enter your UPI PIN?",
          options: ["Yes, always", "No, NEVER — PIN is only for sending money", "Only for new contacts", "Only above ₹100"],
          answer: 1,
          explanation: "UPI PIN only authorizes outgoing payments."
        },
        {
          q: "What is India's national cyber financial fraud helpline?",
          options: ["100", "1930", "108", "181"],
          answer: 1,
          explanation: "1930 is India's national cybercrime reporting helpline."
        }
      ]
    },
    {
      id: "c3",
      title: "Tailoring-to-E-Commerce & Digital Marketing",
      category: "Business Skills",
      roleMatch: "Tailoring-to-E-Commerce & Local Seller",
      level: "Beginner",
      duration: "5 weeks",
      lessons: 4,
      offlineSize: "1.6 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Ananya Roy",
      enrolled: true,
      rating: 4.6,
      students: 920,
      description:
        "Built for women artisans, tailors, and rural MSMEs: photograph handmade products, set up WhatsApp Business catalogues, and reach local & regional buyers.",
      color: "linear-gradient(135deg, #059669, #38bdf8)",
      outcomes: [
        "Set up a WhatsApp Business & Google Maps listing",
        "Photograph garments & crafts in natural daylight",
        "Write clear product descriptions in regional languages",
        "Price products fairly including packaging & delivery"
      ],
      syllabus: [
        {
          title: "Selling Local Crafts Online",
          time: "5 min",
          done: true,
          notes: "Tailors, weavers, and SHG groups can turn local word-of-mouth into steady regional orders using phone catalogues.",
          takeaways: ["List exact measurements, fabric & price", "Regional language captions build trust"]
        },
        {
          title: "WhatsApp Business Catalogue",
          time: "6 min",
          done: false,
          notes: "Add 5 clear items with shop timings, UPI business receipt info, and quick reply templates.",
          takeaways: ["Use clean plain backgrounds", "Confirm delivery timeline clearly"]
        },
        {
          title: "Daylight Product Photography",
          time: "6 min",
          done: false,
          notes: "Shoot near a window in morning daylight without flash so fabric colours look true and sharp.",
          takeaways: ["Show 1 full view + 1 close-up stitch photo"]
        },
        {
          title: "Pricing & Order Tracking Task",
          time: "7 min",
          done: false,
          notes: "Project: Calculate fabric + tailoring + packaging cost and list 3 items in a digital ledger.",
          takeaways: ["Track inquiries & repeat customers"]
        }
      ],
      quiz: [
        {
          q: "What helps tailoring/craft photos look clearest on a budget phone?",
          options: ["Dark room flash", "Natural daylight and clean background", "Heavy filters", "Blurred zoom"],
          answer: 1,
          explanation: "Natural daylight preserves accurate colours and stitch detail."
        },
        {
          q: "Which metric matters most for a rural seller's online post?",
          options: ["Real customer inquiries and orders", "Random views", "Long jargon", "Hidden prices"],
          answer: 0,
          explanation: "Genuine buyer inquiries and repeat orders grow livelihoods."
        }
      ]
    },
    {
      id: "c4",
      title: "Communication & Workplace Readiness",
      category: "Soft Skills",
      roleMatch: "Retail, Hospitality & Office Support",
      level: "Beginner",
      duration: "3 weeks",
      lessons: 4,
      offlineSize: "1.1 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Meera Kapoor",
      enrolled: true,
      rating: 4.9,
      students: 1540,
      description:
        "Build interview confidence, clear spoken introductions, customer politeness, and structured workplace messages.",
      color: "linear-gradient(135deg, #0d9488, #16a34a)",
      outcomes: [
        "Deliver a confident 60-second self-introduction",
        "Write polite workplace messages & emails",
        "Answer interview questions using STAR",
        "Handle customer questions calmly"
      ],
      syllabus: [
        { title: "60-Second Self Introduction", time: "5 min", done: true, notes: "Share Name, District/Trade, Verified Skills, and Role Goal clearly.", takeaways: ["Keep pace steady and polite"] },
        { title: "Message & Email Etiquette", time: "6 min", done: true, notes: "State purpose in the first sentence and double-check dates and phone numbers.", takeaways: ["Clear subject line saves time"] },
        { title: "Interview STAR Method", time: "7 min", done: true, notes: "Situation, Task, Action, Result helps employers see real work you completed.", takeaways: ["Use concrete project examples"] },
        { title: "Customer Service Practice", time: "6 min", done: true, notes: "Listen fully, confirm the request, and provide an honest timeline.", takeaways: ["Respectful tone builds trust"] }
      ],
      quiz: [
        {
          q: "What does 'R' stand for in the STAR interview method?",
          options: ["Repeat", "Result", "Random", "Read"],
          answer: 1,
          explanation: "STAR stands for Situation, Task, Action, Result."
        }
      ]
    },
    {
      id: "c5",
      title: "Electrician & Solar Safety Basics",
      category: "ITI & Trade Skills",
      roleMatch: "Electrician & Solar Technician Assistant",
      level: "Beginner",
      duration: "5 weeks",
      lessons: 4,
      offlineSize: "1.8 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Er. Subash Panda",
      enrolled: false,
      rating: 4.8,
      students: 1120,
      description:
        "Ideal for ITI students and rural technicians: household wiring safety, MCB/earthing checks, multimeter basics, and solar home-system upkeep.",
      color: "linear-gradient(135deg, #2563eb, #10b981)",
      outcomes: [
        "Follow LOTO isolation & PPE safety before touching circuits",
        "Understand MCB, RCCB, and proper earthing",
        "Measure AC/DC voltage safely with a multimeter",
        "Inspect rural solar panels, batteries & charge controllers"
      ],
      syllabus: [
        { title: "Electrical PPE & Isolation", time: "6 min", done: false, notes: "Always turn off the main isolator, test with a line tester/multimeter, and wear insulated gloves and rubber-soled shoes.", takeaways: ["Never work on live wires bare-handed"] },
        { title: "MCB, RCCB & Earthing", time: "7 min", done: false, notes: "MCB protects against overload/short-circuit; RCCB trips on earth leakage within milliseconds to save lives.", takeaways: ["Test RCCB button monthly"] },
        { title: "Using a Digital Multimeter", time: "6 min", done: false, notes: "Select V~ for AC mains and V= for solar battery DC checks before touching probes.", takeaways: ["Verify dial mode before probing"] },
        { title: "Solar Home System Maintenance", time: "7 min", done: false, notes: "Clean dust off solar panels early morning and check charge controller LED indicators and terminal tightness.", takeaways: ["Dust reduces solar output significantly"] }
      ],
      quiz: [
        {
          q: "Which protective device trips immediately when current leaks to earth/body?",
          options: ["Resistor", "RCCB / ELCB", "Capacitor", "Switchboard cover"],
          answer: 1,
          explanation: "RCCB detects earth leakage current and disconnects power rapidly."
        }
      ]
    },
    {
      id: "c6",
      title: "Rural Entrepreneurship & MSME Basics",
      category: "Career Guidance",
      roleMatch: "Self-Employed Micro-Entrepreneur",
      level: "Intermediate",
      duration: "4 weeks",
      lessons: 4,
      offlineSize: "1.5 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Dr. Amit Ghosh",
      enrolled: false,
      rating: 4.7,
      students: 510,
      description:
        "Spot local village needs, plan a lean budget, separate business/home cash, and explore verified Udyam & Mudra portals.",
      color: "linear-gradient(135deg, #15803d, #0369a1)",
      outcomes: [
        "Validate a local service idea with 10 neighbours",
        "Calculate break-even cost and monthly profit",
        "Maintain a daily digital ledger",
        "Use verified .gov.in MSME resources safely"
      ],
      syllabus: [
        { title: "Spotting Local Demand", time: "5 min", done: false, notes: "Look for services villagers currently travel 15+ km to access.", takeaways: ["Listen to 10 local customers first"] },
        { title: "Lean Budget & Break-Even", time: "6 min", done: false, notes: "Separate fixed tools from recurring materials and keep a clear margin.", takeaways: ["Track every expense daily"] },
        { title: "Digital Payments & Receipts", time: "6 min", done: false, notes: "Keep business UPI statements organized for easy bank credit history.", takeaways: ["Separate personal and shop money"] },
        { title: "Udyam & Govt Support", time: "7 min", done: false, notes: "Register only on official udyamregistration.gov.in (free of fee).", takeaways: ["Avoid paid middleman fake sites"] }
      ],
      quiz: [
        {
          q: "What is the best first step before investing savings in a new local shop?",
          options: ["Print 5,000 posters", "Talk to local buyers to validate real demand", "Buy luxury furniture", "Ignore costs"],
          answer: 1,
          explanation: "Validating demand lowers financial risk."
        }
      ]
    },
    {
      id: "c8",
      title: "Smart Agriculture & Weather Tech",
      category: "Rural Tech",
      roleMatch: "Agri-Tech & Krishi Sakhi Support",
      level: "Beginner",
      duration: "4 weeks",
      lessons: 4,
      offlineSize: "1.7 MB",
      language: "Odia, Hindi, English + 20 Languages",
      instructor: "Dr. Kavita Deshmukh",
      enrolled: false,
      rating: 4.8,
      students: 890,
      description:
        "Use mobile rainfall alerts, Soil Health Cards, e-NAM mandi prices, and water-saving drip tips for resilient village farming.",
      color: "linear-gradient(135deg, #65a30d, #0d9488)",
      outcomes: [
        "Read IMD 5-day weather & rain alerts",
        "Interpret Soil Health Card NPK & pH values",
        "Compare e-NAM mandi rates before transport",
        "Schedule drip irrigation efficiently"
      ],
      syllabus: [
        { title: "Weather Alerts for Sowing", time: "5 min", done: false, notes: "Avoid spraying fertilizer/pesticide right before heavy rainfall.", takeaways: ["Check 5-day wind and rain forecast"] },
        { title: "Reading Soil Health Cards", time: "6 min", done: false, notes: "Use N-P-K and pH reports to apply only needed nutrients.", takeaways: ["Balanced fertilizer cuts cost & protects soil"] },
        { title: "Checking e-NAM Mandi Prices", time: "6 min", done: false, notes: "Compare rates across 3 nearby mandis before hiring transport.", takeaways: ["Price transparency boosts farmer income"] },
        { title: "Water Conservation & Solar Pumps", time: "6 min", done: false, notes: "Drip irrigation cuts water loss by 40–60% and targets roots directly.", takeaways: ["Water early morning or evening"] }
      ],
      quiz: [
        {
          q: "What do N, P, K stand for on a Soil Health Card?",
          options: ["North, East, West", "Nitrogen, Phosphorus, Potassium", "Nature, Plant, Crop", "None"],
          answer: 1,
          explanation: "Nitrogen, Phosphorus, and Potassium are primary crop macronutrients."
        }
      ]
    }
  ];

  const DEFAULT_ACTIVITIES = [
    { title: "Completed Quiz: Data Entry & Computer Basics", time: "Today, 10:20 AM", tag: "Quiz" },
    { title: "Synced Offline Micro-Lesson (6 min): Hardware Basics", time: "Yesterday", tag: "Offline" },
    { title: "Earned Skill Passport: Communication & Workplace Readiness", time: "2 days ago", tag: "Passport" },
    { title: "Started: Cyber Hygiene & UPI Digital Safety", time: "4 days ago", tag: "Course" }
  ];

  // SkillSetu structured solution & ecosystem data
  window.SkillSetuBlueprint = {
    barriers: [
      { icon: "भा", title: "Language Barrier", desc: "Most quality courses are only in English/Hindi, leaving regional learners like Odia speakers behind." },
      { icon: "📶", title: "Connectivity & Devices", desc: "Unreliable internet, limited data, and low-end Android phones break video-heavy platforms." },
      { icon: "🎯", title: "Skill-Job Mismatch", desc: "Learners don't know which skills local MSMEs and employers actually need." },
      { icon: "🪪", title: "No Trusted Proof", desc: "ITI students, dropouts, and returning women lack portable, verifiable credentials." },
      { icon: "📉", title: "Low Completion", desc: "Long, passive video lectures with no guidance lead to high dropout rates." }
    ],
    innovations: [
      "Offline-first + Voice-first + Vernacular (Odia, Hindi, English + 20 Indian languages) in one flow",
      "Local labour-market alignment driven by nearby employer & ITI demand signals",
      "Grounded AI tutoring restricted to curated content with confidence fallback to human mentors",
      "Portable SHA-256 / QR-verifiable Skill Passport recognizing informal & non-degree learning",
      "Adaptive pacing across 5–7 min micro-lessons based on learner performance & available time"
    ],
    impacts: [
      { stakeholder: "Rural & Semi-Urban Learners", impact: "Relevant 5–7 min skill pathways in their native language, even offline" },
      { stakeholder: "Women & First-Gen Learners", impact: "Flexible self-paced learning from home with a trusted, portable credential" },
      { stakeholder: "Local Employers & MSMEs", impact: "Instant QR verification & discovery of job-ready local talent" },
      { stakeholder: "ITIs, Training Institutes & NGOs", impact: "Low-cost digital layer to extend reach and measure learner outcomes" },
      { stakeholder: "Government Skilling Missions", impact: "District-level visibility into skill gaps, completions, and placements" }
    ],
    risks: [
      { risk: "AI gives wrong answers", mitigation: "Grounded RAG retrieval over curated lessons, confidence threshold, and human mentor fallback" },
      { risk: "Low digital literacy", mitigation: "Voice-guided audio lessons, simple UI, and local community facilitators" },
      { risk: "Regional content quality", mitigation: "Review by native-language educators & ITI subject experts" },
      { risk: "Credential trust", mitigation: "SHA-256 / W3C-style QR verification & local employer partnerships" },
      { risk: "Data privacy on shared phones", mitigation: "Minimal PII collection, consent-based sharing, PII masking & PBKDF2 lock" }
    ],
    techStack: [
      { layer: "Frontend", detail: "PWA / Mobile-first HTML5, CSS3, Vanilla JS (Flutter / React Native Android-first roadmap)" },
      { layer: "Backend & Sync", detail: "FastAPI / Node.js, PostgreSQL, Redis + Offline Local Sync Queue / SQLite" },
      { layer: "Grounded AI & Speech", detail: "Curated RAG over vector store (pgvector/FAISS) + Speech-to-Text / TTS for Odia, Hindi & English" },
      { layer: "Lite & Credentials", detail: "WhatsApp Business / SMS Lite Mode + W3C QR Verifiable Skill Passport (SHA-256)" }
    ],
    roadmap: [
      { phase: "1. Prototype", timeline: "Hackathon (Live Now)", deliverables: "Skill-gap mapper, offline micro-lessons, grounded AI tutor demo, QR Skill Passport" },
      { phase: "2. Pilot", timeline: "Months 1–3", deliverables: "2–3 skill tracks, 200–500 learners in 1 district (Odisha/WB), ITI & NGO onboarding" },
      { phase: "3. Scale", timeline: "Months 4–9", deliverables: "More regional languages, employer job-matching integration, community mentor network" },
      { phase: "4. Sustain", timeline: "Year 1+", deliverables: "Institutional licences, Skill India / CSR partnerships, state-wide rollout" }
    ],
    localOpportunities: [
      { title: "Solar & Wiring Trainee", org: "Gramin Urja MSME · Cuttack / Bankura", type: "Apprenticeship", matchCourse: "c5" },
      { title: "CSC Data Entry & Digital Mitra", org: "Jan Seva Kendra Cluster", type: "Local Job", matchCourse: "c1" },
      { title: "SHG Apparel Catalog Partner", org: "Utkal Women Craft Collective", type: "Micro-Enterprise", matchCourse: "c3" },
      { title: "Community Mentor Office Hour", org: "ITI & NGO Volunteer Network", type: "Mentor Connect", matchCourse: "c4" }
    ]
  };

  let integrityState = { verified: true, message: "Verified" };
  let runtimeState = null;

  function buildInitialState() {
    const enrolledIds = DEFAULT_COURSES.filter((c) => c.enrolled).map((c) => c.id);
    const completedLessons = {};
    DEFAULT_COURSES.forEach((c) => {
      completedLessons[c.id] = c.syllabus
        .map((s, idx) => (s.done ? idx : -1))
        .filter((idx) => idx !== -1);
    });
    return {
      student: Object.assign({}, DEFAULT_STUDENT),
      enrolledIds,
      completedLessons,
      quizScores: { c1: 85, c4: 92 },
      offlinePacks: ["c1", "c7"],
      lowDataMode: false,
      whatsappLite: false,
      skillGapResult: null,
      activities: DEFAULT_ACTIVITIES.slice()
    };
  }

  function hydrateRuntimeToWindow() {
    if (!runtimeState) runtimeState = buildInitialState();

    const courses = DEFAULT_COURSES.map((baseCourse) => {
      const enrolled = runtimeState.enrolledIds.includes(baseCourse.id);
      const doneIndices = runtimeState.completedLessons[baseCourse.id] || [];
      const syllabus = baseCourse.syllabus.map((lesson, idx) =>
        Object.assign({}, lesson, { done: doneIndices.includes(idx) })
      );
      const total = syllabus.length || 1;
      const doneCount = syllabus.filter((l) => l.done).length;
      const progress = Math.round((doneCount / total) * 100);
      return Object.assign({}, baseCourse, {
        enrolled,
        syllabus,
        progress,
        lessons: syllabus.length,
        quizHighScore: runtimeState.quizScores[baseCourse.id] || null,
        offlineSaved: runtimeState.offlinePacks.includes(baseCourse.id)
      });
    });

    const enrolledList = courses.filter((c) => c.enrolled);
    const completedList = enrolledList.filter((c) => c.progress === 100);
    const scoreValues = Object.values(runtimeState.quizScores || {});
    const quizScoreAvg = scoreValues.length
      ? Math.round(scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length)
      : runtimeState.student.baseQuizAvg;

    const student = Object.assign({}, runtimeState.student, {
      enrolledCourses: enrolledList.length,
      completedCourses: completedList.length,
      certificates: completedList.length,
      quizScoreAvg
    });

    window.GramSkillData = {
      student,
      courses,
      activities: runtimeState.activities,
      skillGapResult: runtimeState.skillGapResult || null,
      whatsappLite: Boolean(runtimeState.whatsappLite)
    };
  }

  async function persistState() {
    if (!runtimeState) return;
    if (window.GramSkillSecurity && window.GramSkillSecurity.signPayload) {
      const envelope = await window.GramSkillSecurity.signPayload(runtimeState);
      localStorage.setItem(STATE_KEY, JSON.stringify(envelope));
      integrityState = { verified: true, message: "SHA-256 Verified" };
    } else {
      localStorage.setItem(STATE_KEY, JSON.stringify({ payload: runtimeState }));
    }
    hydrateRuntimeToWindow();
    document.dispatchEvent(new CustomEvent("graminova:data-updated"));
  }

  async function loadState() {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) {
      runtimeState = buildInitialState();
      hydrateRuntimeToWindow();
      await persistState();
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.payload && window.GramSkillSecurity && window.GramSkillSecurity.verifySignedPayload) {
        const res = await window.GramSkillSecurity.verifySignedPayload(parsed);
        if (res.valid && res.payload) {
          runtimeState = res.payload;
          integrityState = { verified: true, message: "SHA-256 Verified" };
        } else {
          integrityState = { verified: false, message: "Tamper detected; safe defaults restored" };
          window.GramSkillSecurity.logEvent("Integrity Alert", "localStorage signature mismatch detected", "danger");
          runtimeState = buildInitialState();
        }
      } else if (parsed && parsed.payload) {
        runtimeState = parsed.payload;
      } else {
        runtimeState = buildInitialState();
      }
    } catch (_e) {
      runtimeState = buildInitialState();
    }
    hydrateRuntimeToWindow();
  }

  function addActivity(title, tag) {
    const clean = window.GramSkillSecurity ? window.GramSkillSecurity.sanitizeInput : (s) => String(s);
    runtimeState.activities.unshift({
      title: clean(title, 90),
      time: "Just now",
      tag: clean(tag, 20)
    });
    runtimeState.activities = runtimeState.activities.slice(0, 12);
  }

  async function enrollCourse(courseId) {
    if (!runtimeState.enrolledIds.includes(courseId)) {
      runtimeState.enrolledIds.push(courseId);
      const c = DEFAULT_COURSES.find((x) => x.id === courseId);
      if (c) addActivity("Enrolled: " + c.title, "Course");
      await persistState();
      return true;
    }
    return false;
  }

  async function toggleLessonDone(courseId, lessonIndex, forceDone) {
    if (!runtimeState.completedLessons[courseId]) {
      runtimeState.completedLessons[courseId] = [];
    }
    const list = runtimeState.completedLessons[courseId];
    const idxPos = list.indexOf(lessonIndex);
    const shouldBeDone = typeof forceDone === "boolean" ? forceDone : idxPos === -1;

    if (shouldBeDone && idxPos === -1) {
      list.push(lessonIndex);
      runtimeState.student.studyHours = Number((runtimeState.student.studyHours + 0.1).toFixed(1));
      const c = DEFAULT_COURSES.find((x) => x.id === courseId);
      if (c && c.syllabus[lessonIndex]) {
        addActivity("Completed micro-lesson: " + c.syllabus[lessonIndex].title, "Lesson");
      }
    } else if (!shouldBeDone && idxPos !== -1) {
      list.splice(idxPos, 1);
    }
    await persistState();
  }

  async function recordQuizResult(courseId, pct) {
    const prev = runtimeState.quizScores[courseId] || 0;
    runtimeState.quizScores[courseId] = Math.max(prev, Math.round(pct));
    const c = DEFAULT_COURSES.find((x) => x.id === courseId);
    if (c) addActivity(`Assessment (${Math.round(pct)}%): ${c.title}`, "Quiz");
    await persistState();
  }

  async function toggleOfflinePack(courseId) {
    const idx = runtimeState.offlinePacks.indexOf(courseId);
    let saved = false;
    if (idx === -1) {
      runtimeState.offlinePacks.push(courseId);
      saved = true;
      const c = DEFAULT_COURSES.find((x) => x.id === courseId);
      if (c) addActivity("Downloaded offline pack: " + c.title, "Offline");
    } else {
      runtimeState.offlinePacks.splice(idx, 1);
      saved = false;
    }
    await persistState();
    return saved;
  }

  async function saveSkillGapResult(result) {
    runtimeState.skillGapResult = result;
    addActivity("Skill-Gap Mapped: " + result.recommendedRole, "Pathway");
    await persistState();
  }

  async function setWhatsappLite(enabled) {
    runtimeState.whatsappLite = Boolean(enabled);
    addActivity(enabled ? "Enabled WhatsApp/SMS Lite Sync" : "Disabled WhatsApp/SMS Lite", "Sync");
    await persistState();
  }

  async function updateStudentProfile(patch) {
    const san = window.GramSkillSecurity
      ? window.GramSkillSecurity.sanitizeInput
      : (v, n) => String(v || "").trim().slice(0, n || 120);
    if (patch.name) runtimeState.student.name = san(patch.name, 60);
    if (patch.email) runtimeState.student.email = san(patch.email, 80);
    if (patch.phone) runtimeState.student.phone = san(patch.phone, 25);
    if (patch.location) runtimeState.student.location = san(patch.location, 80);
    if (patch.school) runtimeState.student.school = san(patch.school, 90);
    if (patch.bio) runtimeState.student.bio = san(patch.bio, 280);
    if (patch.language) runtimeState.student.language = san(patch.language, 40);
    addActivity("Updated profile details", "Account");
    await persistState();
  }

  function isLowDataMode() {
    return Boolean(runtimeState && runtimeState.lowDataMode);
  }

  async function setLowDataMode(enabled) {
    runtimeState.lowDataMode = Boolean(enabled);
    await persistState();
  }

  runtimeState = buildInitialState();
  hydrateRuntimeToWindow();

  const readyPromise = loadState();

  window.GramSkillStore = {
    ready: () => readyPromise,
    enrollCourse,
    toggleLessonDone,
    recordQuizResult,
    toggleOfflinePack,
    saveSkillGapResult,
    setWhatsappLite,
    updateStudentProfile,
    isLowDataMode,
    setLowDataMode,
    getIntegrityStatus: () => integrityState
  };
})();