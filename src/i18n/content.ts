// Bilingual source of truth (English + Arabic). Edit here to update either
// language. Tech/skill names stay in English on purpose — they're proper nouns.

export type Locale = "en" | "ar";
export const locales: Locale[] = ["en", "ar"];
export const defaultLocale: Locale = "en";

// Contact details that don't get translated.
export const profileBase = {
  email: "alihushaikh@outlook.com",
  phone: "+966 59 982 5594",
  github: "mi3lix9",
  linkedin: "alihushaikh",
  telegram: "mi3lix9",
  x: "mi3lix9",
};

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  points: string[];
};

export type Highlight = {
  name: string;
  meta: string;
  period: string;
  url?: string;
  points: string[];
};

export type LocaleContent = {
  dir: "ltr" | "rtl";
  profile: { name: string; title: string; location: string; summary: string };
  ui: {
    nav: { about: string; experience: string; projects: string; repos: string; skills: string };
    getInTouch: string;
    heroGreeting: string;
    heroTagline: string;
    viewWork: string;
    location: string;
    emailLabel: string;
    sectionAbout: string;
    aboutParagraph: string;
    eduLabel: string;
    certLabel: string;
    sectionExperience: string;
    sectionProjects: string;
    visitSite: string;
    sectionGitHub: string;
    viewAll: string;
    sectionSkills: string;
    noDescription: string;
    reposFallback: string;
    whatsNext: string;
    letsBuild: string;
    contactParagraph: string;
    sayHello: string;
    footerBuilt: string;
    switchTo: string; // label of the OTHER language, for the toggle
  };
  experience: Experience[];
  highlights: Highlight[];
  education: { degree: string; school: string; year: string };
  certificates: { name: string; issuer: string; note: string }[];
  skills: { group: string; items: string[] }[];
};

// Shared, language-neutral skill items.
const SKILL_ITEMS = {
  languages: ["TypeScript", "Python", "Ruby", "JavaScript", "SQL"],
  frontend: [
    "React", "Next.js", "Vite", "React Native", "Expo", "Tauri", "Electron",
    "Tailwind CSS", "shadcn/ui", "TanStack", "Zustand", "React Hook Form", "Zod",
  ],
  backend: [
    "Node.js", "Bun", "Express", "Hono", "oRPC", "REST API design",
    "Auth & authorization", "Webhooks", "API hardening",
  ],
  data: ["PostgreSQL", "Firebase", "Data modeling", "Transactions", "Migrations"],
  ai: ["Claude Code", "Anthropic API", "MCP integrations", "Agentic dev"],
  infra: [
    "Docker", "Railway", "CI/CD", "Infrastructure as Code", "Secrets management",
    "Linux admin", "Networking", "DNS", "Self-hosted",
  ],
};

const en: LocaleContent = {
  dir: "ltr",
  profile: {
    name: "Ali Al-Shaikh",
    title: "Full-Stack Software Engineer",
    location: "Dhahran, Saudi Arabia",
    summary:
      "Full-stack Software Engineer who builds and ships production SaaS platforms end to end — backend, web, mobile, and infrastructure. Strong in scalable system design, shared platform services, and complex payments and commerce integrations, including ZATCA e-invoicing compliance. Owns features from architecture through customer-facing delivery on both B2C and B2B platforms.",
  },
  ui: {
    nav: { about: "About", experience: "Experience", projects: "Projects", repos: "Open Source", skills: "Skills" },
    getInTouch: "Get in touch",
    heroGreeting: "Hi, my name is",
    heroTagline: "I build production SaaS, end to end.",
    viewWork: "View my work",
    location: "Dhahran, Saudi Arabia",
    emailLabel: "Email",
    sectionAbout: "About",
    aboutParagraph:
      "I'm a full-stack engineer based in Dhahran. I lead architecture and ship features across backend, web, mobile, and infrastructure — currently as Tech Lead at Jaicome, building a shared platform that powers POS, ordering, and kitchen-display products for live paying businesses. I care about clean system boundaries, secure APIs, and getting real software into customers' hands.",
    eduLabel: "Education",
    certLabel: "Certificate",
    sectionExperience: "Experience",
    sectionProjects: "Featured Projects",
    visitSite: "Visit site",
    sectionGitHub: "From GitHub",
    viewAll: "View all →",
    sectionSkills: "Skills & Tools",
    noDescription: "No description provided.",
    reposFallback: "Live repositories couldn't be loaded at build time. Browse them directly on",
    whatsNext: "What's next?",
    letsBuild: "Let's build something.",
    contactParagraph:
      "I'm open to interesting full-stack and platform work. The fastest way to reach me is email.",
    sayHello: "Say hello",
    footerBuilt: "Built with Astro.",
    switchTo: "العربية",
  },
  experience: [
    {
      role: "Tech Lead & Full-Stack Engineer",
      company: "Jaicome",
      companyUrl: "https://www.jaicome.sa",
      period: "2024 – Present",
      points: [
        "Built a production SaaS platform from scratch as Tech Lead, leading a 5-engineer team and owning architecture across backend, web, and mobile.",
        "Architected a single shared backend powering all Jaicome applications — POS, Ordering System, and KDS — designed for extensibility to future products and eliminating duplicated logic across surfaces.",
        "Implemented ZATCA e-invoicing compliance from scratch for the B2C platform and hardened backend APIs for security.",
        "Drove technical design decisions and partnered directly with customers to translate requirements into roadmap, shaping the platform now serving live paying businesses.",
      ],
    },
    {
      role: "Full-Stack Software Engineer",
      company: "Autobia",
      period: "Mar 2026 – Jun 2026",
      points: [
        "Integrated multiple Buy Now, Pay Later providers — Tabby, Tamara, and others — into a B2B platform, working across a Python and Ruby backend.",
        "Enhanced ZATCA e-invoicing compliance and hardened the platform's APIs for security and reliability.",
      ],
    },
    {
      role: "Part-Time Full-Stack Developer",
      company: "StudiApp",
      period: "Nov 2025 – Present",
      points: [
        "Drive feature development across backend and mobile, including AI integration for automated quiz generation and related product enhancements, in collaboration with the product team.",
      ],
    },
  ],
  highlights: [
    {
      name: "Jaicome Ordering System",
      meta: "web & mobile",
      period: "Apr 2025 – Present",
      url: "https://www.jaicome.sa",
      points: [
        "Built a modular, subsystem-based ordering platform for web and mobile with 7 third-party integrations: 2 POS systems, 3 delivery providers, Moyasar payment gateway, and bank payout processing.",
        "Designed each integration as an isolated subsystem, allowing new providers to be added without touching core ordering logic.",
      ],
    },
    {
      name: "Jaicome KDS",
      meta: "Kitchen Display System · tablet",
      period: "Jan 2025 – Mar 2025",
      url: "https://www.jaicome.sa",
      points: [
        "Engineered a tablet Kitchen Display System that emulates real printer behavior, supporting 3+ POS providers without building or maintaining a direct integration per POS.",
      ],
    },
    {
      name: "EduLink",
      meta: "iOS · Android · Web",
      period: "2024",
      points: [
        "Built a cross-platform tutoring app for iOS, Android, and Web with AI-driven personalization for university students.",
      ],
    },
  ],
  education: {
    degree: "Bachelor of Software Engineering",
    school: "King Fahd University of Petroleum and Minerals (KFUPM)",
    year: "2024",
  },
  certificates: [
    {
      name: "Entrepreneurial Emerging Leaders Acceleration Program",
      issuer: "KFUPM",
      note: "Entrepreneurship accelerator focused on startup development and technical leadership.",
    },
  ],
  skills: [
    { group: "Languages", items: SKILL_ITEMS.languages },
    { group: "Frontend & Mobile", items: SKILL_ITEMS.frontend },
    { group: "Backend", items: SKILL_ITEMS.backend },
    { group: "Data", items: SKILL_ITEMS.data },
    { group: "AI & Agents", items: SKILL_ITEMS.ai },
    { group: "Infrastructure & DevOps", items: SKILL_ITEMS.infra },
  ],
};

const ar: LocaleContent = {
  dir: "rtl",
  profile: {
    name: "علي الشيخ",
    title: "مهندس برمجيات متكامل",
    location: "الظهران، المملكة العربية السعودية",
    summary:
      "مهندس برمجيات متكامل يبني ويطلق منصّات SaaS إنتاجية من البداية إلى النهاية — الواجهات الخلفية والويب والتطبيقات والبنية التحتية. متمكّن في تصميم الأنظمة القابلة للتوسّع، والخدمات المشتركة للمنصّات، وتكاملات المدفوعات والتجارة المعقّدة، بما في ذلك الامتثال للفوترة الإلكترونية (زاتكا). يتولّى المسؤولية الكاملة عن الميزات من التصميم المعماري حتى التسليم للعملاء على منصّات B2C وB2B.",
  },
  ui: {
    nav: { about: "نبذة", experience: "الخبرات", projects: "المشاريع", repos: "مفتوح المصدر", skills: "المهارات" },
    getInTouch: "تواصل معي",
    heroGreeting: "مرحباً، اسمي",
    heroTagline: "أبني منصّات SaaS إنتاجية، من البداية إلى النهاية.",
    viewWork: "شاهد أعمالي",
    location: "الظهران، المملكة العربية السعودية",
    emailLabel: "البريد",
    sectionAbout: "نبذة",
    aboutParagraph:
      "أنا مهندس برمجيات متكامل مقيم في الظهران. أقود البنية المعمارية وأطلق الميزات عبر الواجهة الخلفية والويب والتطبيقات والبنية التحتية — حالياً بصفتي قائداً تقنياً في Jaicome، حيث أبني منصّة مشتركة تشغّل منتجات نقاط البيع والطلبات وشاشات المطبخ لأنشطة تجارية فعلية. يهمّني وضوح حدود الأنظمة، وأمان واجهات البرمجة، وإيصال برمجيات حقيقية إلى أيدي العملاء.",
    eduLabel: "التعليم",
    certLabel: "شهادة",
    sectionExperience: "الخبرات",
    sectionProjects: "أبرز المشاريع",
    visitSite: "زيارة الموقع",
    sectionGitHub: "من GitHub",
    viewAll: "عرض الكل ←",
    sectionSkills: "المهارات والأدوات",
    noDescription: "لا يوجد وصف.",
    reposFallback: "تعذّر تحميل المستودعات أثناء البناء. تصفّحها مباشرة على",
    whatsNext: "ما التالي؟",
    letsBuild: "لنبنِ شيئاً معاً.",
    contactParagraph:
      "أنا منفتح للعمل على مشاريع متكاملة ومنصّات مثيرة للاهتمام. أسرع طريقة للوصول إليّ هي البريد الإلكتروني.",
    sayHello: "قل مرحباً",
    footerBuilt: "بُني باستخدام Astro.",
    switchTo: "English",
  },
  experience: [
    {
      role: "قائد تقني ومهندس برمجيات متكامل",
      company: "Jaicome",
      companyUrl: "https://www.jaicome.sa",
      period: "2024 – الآن",
      points: [
        "بنيت منصّة SaaS إنتاجية من الصفر بصفتي قائداً تقنياً، حيث قُدت فريقاً من 5 مهندسين وتولّيت ملكية البنية المعمارية عبر الواجهة الخلفية والويب والتطبيقات.",
        "صمّمت واجهة خلفية مشتركة واحدة تشغّل جميع تطبيقات Jaicome — نقاط البيع ونظام الطلبات وشاشة عرض المطبخ (KDS) — مبنية للتوسّع نحو منتجات مستقبلية ولإزالة المنطق المكرّر عبر الواجهات المختلفة.",
        "نفّذت الامتثال للفوترة الإلكترونية (زاتكا) من الصفر لمنصّة B2C وعزّزت أمان واجهات برمجة التطبيقات الخلفية.",
        "قُدت قرارات التصميم التقني وتعاونت مباشرة مع العملاء لتحويل المتطلبات إلى خارطة طريق، مما شكّل المنصّة التي تخدم اليوم أنشطة تجارية تدفع فعلياً.",
      ],
    },
    {
      role: "مهندس برمجيات متكامل",
      company: "Autobia",
      period: "مارس 2026 – يونيو 2026",
      points: [
        "دمجت عدّة مزوّدي خدمة «اشترِ الآن وادفع لاحقاً» — تابي وتمارا وغيرهما — في منصّة B2B، بالعمل عبر واجهة خلفية مبنية بلغتَي Python وRuby.",
        "حسّنت الامتثال للفوترة الإلكترونية (زاتكا) وعزّزت أمان واجهات المنصّة وموثوقيتها.",
      ],
    },
    {
      role: "مطوّر متكامل بدوام جزئي",
      company: "StudiApp",
      period: "نوفمبر 2025 – الآن",
      points: [
        "أقود تطوير الميزات عبر الواجهة الخلفية والتطبيقات، بما في ذلك دمج الذكاء الاصطناعي لإنشاء الاختبارات تلقائياً وتحسينات أخرى على المنتج، بالتعاون مع فريق المنتج.",
      ],
    },
  ],
  highlights: [
    {
      name: "نظام طلبات Jaicome",
      meta: "ويب وتطبيقات",
      period: "أبريل 2025 – الآن",
      url: "https://www.jaicome.sa",
      points: [
        "بنيت منصّة طلبات معيارية قائمة على الأنظمة الفرعية للويب والتطبيقات مع 7 تكاملات خارجية: نظامَي نقاط بيع، و3 مزوّدي توصيل، وبوابة الدفع «ميسر»، ومعالجة التحويلات البنكية.",
        "صمّمت كل تكامل كنظام فرعي معزول، مما يتيح إضافة مزوّدين جدد دون المساس بمنطق الطلبات الأساسي.",
      ],
    },
    {
      name: "شاشة عرض المطبخ Jaicome KDS",
      meta: "نظام عرض المطبخ · جهاز لوحي",
      period: "يناير 2025 – مارس 2025",
      url: "https://www.jaicome.sa",
      points: [
        "طوّرت نظام عرض مطبخ على جهاز لوحي يحاكي سلوك الطابعات الحقيقية، ويدعم أكثر من 3 مزوّدي نقاط بيع دون بناء أو صيانة تكامل مباشر لكل نظام.",
      ],
    },
    {
      name: "EduLink",
      meta: "iOS · أندرويد · ويب",
      period: "2024",
      points: [
        "بنيت تطبيق دروس خصوصية متعدّد المنصّات لأنظمة iOS وأندرويد والويب مع تخصيص مدعوم بالذكاء الاصطناعي لطلاب الجامعات.",
      ],
    },
  ],
  education: {
    degree: "بكالوريوس هندسة البرمجيات",
    school: "جامعة الملك فهد للبترول والمعادن",
    year: "2024",
  },
  certificates: [
    {
      name: "برنامج تسريع القادة الناشئين في ريادة الأعمال",
      issuer: "جامعة الملك فهد للبترول والمعادن",
      note: "مسرّعة لريادة الأعمال تركّز على تطوير الشركات الناشئة والقيادة التقنية.",
    },
  ],
  skills: [
    { group: "لغات البرمجة", items: SKILL_ITEMS.languages },
    { group: "الواجهات الأمامية والتطبيقات", items: SKILL_ITEMS.frontend },
    { group: "الواجهات الخلفية", items: SKILL_ITEMS.backend },
    { group: "البيانات", items: SKILL_ITEMS.data },
    { group: "الذكاء الاصطناعي والوكلاء", items: SKILL_ITEMS.ai },
    { group: "البنية التحتية وDevOps", items: SKILL_ITEMS.infra },
  ],
};

export const content: Record<Locale, LocaleContent> = { en, ar };

export function getContent(lang: Locale): LocaleContent {
  return content[lang];
}

// Path of the same page in the other locale, for the language toggle.
export function altPath(lang: Locale): string {
  return lang === "en" ? "/ar/" : "/";
}
