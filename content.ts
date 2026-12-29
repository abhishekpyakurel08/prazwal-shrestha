export const siteContent = {
  name: "Prazwal Shrestha",
  titleName: "Prazwal Sensei",
  role: "Japanese instructor",
  promise: "Japanese made easy for everyone.",
  seo: {
    title: "Prazwal Sensei | Japanese Made Easy",
    description:
      "Friendly Japanese classes for JLPT N5, N4 and N3, plus guidance for your study or work goals in Japan.",
    socialDescription:
      "Start your Japanese journey with Prazwal Shrestha. Online and in-person classes for N5, N4 and N3."
  },
  introduction:
    "Konnichiwa! I’m Prazwal, a Japanese language instructor. I help learners build a strong foundation in Japanese, prepare for JLPT N5, N4 and N3, and find their next steps toward studying or working in Japan.",
  photo: {
    src: "/prazwal-shrestha.jpg",
    alt: "Prazwal Shrestha, Japanese language instructor"
  },
  contact: {
    whatsappNumber: "9779717318182",
    whatsappDisplay: "+977 9717318182",
    whatsappUrl: "https://wa.me/9779717318182",
    instagramUrl: "https://www.instagram.com/mr_shrestha26/",
    tiktokUrls: [
      {
        label: "@septemberboy27",
        url: "https://www.tiktok.com/@septemberboy27"
      },
      {
        label: "@prazwalsensei",
        url: "https://www.tiktok.com/@prazwalsensei"
      }
    ]
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Courses", href: "#courses" },
    { label: "Japan pathway", href: "#japan" },
    { label: "Contact", href: "#contact" }
  ],
  headerContactLabel: "Say hello",
  theme: {
    toggleLabel: "Toggle color theme",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode"
  },
  hero: {
    eyebrow: "YOUR JAPANESE JOURNEY STARTS HERE",
    description:
      "Friendly, practical classes for JLPT and your next chapter in Japan.",
    action: "Message on WhatsApp",
    audienceNote: "For N5 · N4 · N3 learners",
    scrollLabel: "Scroll to explore",
    indexLabel: "01 / はじめまして",
    visualLabel: "A little Japanese, one character at a time.",
    visualCornerTop: "日本語",
    visualCornerBottom: "LESSON 001",
    levels: [
      { level: "N5", kanji: "日", reading: "ひ · にち", meaning: "sun · day" },
      { level: "N4", kanji: "習", reading: "ならう", meaning: "to learn" },
      { level: "N3", kanji: "夢", reading: "ゆめ", meaning: "dream" }
    ]
  },
  about: {
    eyebrow: "MEET YOUR SENSEI",
    verticalLabel: "先生について",
    portraitStamp: "先生",
    portraitCaption: "PRAZWAL SHRESTHA",
    heading: "Learn at your own pace.",
    signoff: "Let’s take the first step together."
  },
  courses: {
    eyebrow: "THE CLASSROOM",
    heading: "Find your starting point.",
    description:
      "Choose the level that matches your goals. We’ll shape a study plan together when you get in touch.",
    learningLabel: "WHAT YOU’LL LEARN",
    levelLabel: "LEVEL",
    items: [
      {
        level: "N5",
        title: "Start with the basics",
        audience: "For complete beginners and first-time JLPT learners.",
        learning:
          "Hiragana and katakana, essential vocabulary, beginner grammar and everyday expressions.",
        duration: "To be discussed",
        fee: "To be discussed"
      },
      {
        level: "N4",
        title: "Build your foundation",
        audience: "For learners who have studied the basics or passed N5.",
        learning:
          "More everyday vocabulary, core grammar patterns, reading practice and listening skills.",
        duration: "To be discussed",
        fee: "To be discussed"
      },
      {
        level: "N3",
        title: "Move toward fluency",
        audience: "For learners ready to bridge beginner and intermediate Japanese.",
        learning:
          "Intermediate grammar, kanji and vocabulary, longer reading and practical listening.",
        duration: "To be discussed",
        fee: "To be discussed"
      }
    ],
    durationLabel: "Duration",
    feeLabel: "Fee",
    action: "Ask about this class"
  },
  classes: {
    eyebrow: "HOW WE CAN LEARN",
    heading: "A class that fits your life.",
    options: [
      {
        title: "Online",
        description:
          "Learn from wherever you are with guided lessons and regular practice.",
        detail: "Schedule: Discuss your preferred days and times."
      },
      {
        title: "In person",
        description:
          "Learn together face to face with space for questions and conversation.",
        detail: "Location & schedule: Confirm together before joining."
      }
    ]
  },
  japan: {
    eyebrow: "BEYOND THE CLASSROOM",
    heading: "Your Japan goals, step by step.",
    description:
      "A clear starting roadmap for exploring study or work in Japan. Requirements depend on each person and institution, so we’ll talk through your situation.",
    steps: [
      {
        title: "Talk about your goal",
        description:
          "Share whether you’re interested in study, work, or still exploring."
      },
      {
        title: "Build your Japanese",
        description:
          "Choose a suitable class level and make a steady learning plan."
      },
      {
        title: "Explore your options",
        description:
          "Research schools or work pathways that match your goals and eligibility."
      },
      {
        title: "Prepare your next steps",
        description:
          "Check current requirements directly with the relevant school or official source."
      }
    ],
    note:
      "Guidance is educational and does not guarantee admission, employment or a visa."
  },
  freeLessons: {
    eyebrow: "A LITTLE PRACTICE, FOR FREE",
    heading: "Start learning today.",
    description:
      "Follow along for bite-sized Japanese lessons and learning tips.",
    instagramLabel: "Follow on Instagram",
    tiktokLabel: "Watch on TikTok"
  },
  contactForm: {
    eyebrow: "LET’S TALK",
    heading: "Your first lesson starts with a message.",
    description:
      "Tell me a little about what you’re looking for. Your message opens directly in WhatsApp—no account or form submission needed here.",
    nameLabel: "Your name",
    namePlaceholder: "e.g. Alex",
    levelLabel: "Japanese level",
    levelPlaceholder: "Choose a level",
    classTypeLabel: "Class type",
    classTypePlaceholder: "Choose a class type",
    submitLabel: "Continue to WhatsApp",
    levels: ["N5", "N4", "N3", "Not sure yet"],
    classTypes: ["Online", "In person", "Not sure yet"],
    privacyNote: "Your details stay in this browser until you open WhatsApp.",
    quickContactLabel: "Prefer a quick hello?",
    messageTemplate:
      "Hi Prazwal Sensei! My name is {name}. I’m interested in the {level} level and would prefer {classType} classes. Could you share more details?"
  },
  footer: {
    note: "Japanese made easy for everyone.",
    location: "Nepal · Online and in-person classes"
  }
} as const;
