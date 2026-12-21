/* =========================================================
   SITE CONTENT — Behnam Golshahi (بهنام گلشاهی)
   ========================================================= */

const SITE = {
  name: { fa: "بهنام گلشاهی", en: "Behnam Golshahi" },
  mono: "BG",
  email: "Behnamgolshahi167@gmail.com",
  phone: "09385300233",
  portrait: "assets/me.jpg",
  socials: [
    { label: "Telegram", url: "https://t.me/Behnom" },
    { label: "Instagram", url: "https://instagram.com/Behn0m" },
    { label: "GoldiFX", url: "https://goldifx.ir" },
    { label: "CoatCoil", url: "https://coatcoil.co" }
  ],
  tools: ["Figma", "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Blender", "Spline"],
  stats: [
    { value: 5, suffix: "+", fa: "سال تجربه حرفه‌ای", en: "Years of experience" },
    { value: 60, suffix: "+", fa: "پروژه و برند", en: "Projects & brands" },
    { value: 3, suffix: "", fa: "تخصص یکپارچه", en: "Core disciplines" }
  ]
};

const CATEGORIES = [
  { id: "all", fa: "همه", en: "All" },
  { id: "uiux", fa: "UI/UX & محصول", en: "UI/UX & Product" },
  { id: "branding", fa: "لوگو و هویت", en: "Logo & Identity" },
  { id: "graphic", fa: "گرافیک و بنر", en: "Graphic & Banners" }
];

const PROJECTS = [
  {
    id: "goldifx",
    category: "uiux",
    year: "2026",
    palette: ["#FAA237", "#3C1E4B", "#140B1D"],
    cover: "assets/cases/goldifx/01.jpg",
    gallery: [],
    liveUrl: "https://goldifx.ir",
    flipbook: {
      pages: 12,
      dir: "assets/cases/goldifx/",
      pdf: "assets/pdfs/goldifx-case-study.pdf"
    },
    title: {
      fa: "GoldiFX — سایت مرجع قیمت طلا و فلزات",
      en: "GoldiFX — Gold & Metals Market Platform"
    },
    summary: {
      fa: "طراحی تجربه کاربری، رابط کاربری و دیزاین سیستم پلتفرم تخصصی رصد لحظه‌ای قیمت طلا، تحلیل بازار و مقایسه پلتفرم‌های آنلاین.",
      en: "End-to-end UX/UI and design system for a live gold pricing, market analysis, and platform comparison platform."
    },
    role: {
      fa: "طراح UI/UX و دیزاین سیستم",
      en: "UI/UX & Design System Designer"
    },
    client: { fa: "GoldiFX", en: "GoldiFX (goldifx.ir)" },
    tags: ["UI/UX", "Design System", "Fintech", "Case Study"],
    challenge: {
      fa: "ارائه داده‌های پرتراکم مالی (جداول قیمت، نمودارهای زنده، کارمزدها و مقایسه پلتفرم‌ها) در فضایی آرام، خوانا و منظم بدون پیچیدگی برای کاربر.",
      en: "Present dense financial data—live charts, tables, fees, and platform comparisons—in a calm, readable, and trustworthy interface."
    },
    solution: {
      fa: "طراحی معماری اطلاعات مگامنوعی، ویجت تعاملی قیمت در First-Fold، سیستم مقایسه استاندارد و دیزاین سیستم اختصاصی با ۸۵ استایل رنگی و ۲۷ استایل متنی برای دسکتاپ و موبایل.",
      en: "Mega-menu information architecture, an interactive First-Fold price widget, standardised comparison cards, and a full desktop + mobile design system."
    }
  },
  {
    id: "coatcoil",
    category: "uiux",
    year: "2026",
    palette: ["#FFA200", "#172E7C", "#0A1129"],
    cover: "assets/cases/coatcoil/01.jpg",
    gallery: [],
    liveUrl: "https://coatcoil.co",
    flipbook: {
      pages: 16,
      dir: "assets/cases/coatcoil/",
      pdf: "assets/pdfs/coatcoil-case-study.pdf"
    },
    title: {
      fa: "CoatCoil — پلتفرم صنعتی ارغوان کبیر",
      en: "CoatCoil — Industrial B2B Platform"
    },
    summary: {
      fa: "طراحی و توسعه وب‌سایت صنعتی B2B با شبیه‌ساز سه‌بعدی رنگ روی سازه، کاتالوگ تعاملی ۲۱۵ رنگ RAL و ماشین‌حساب هوشمند کلاف.",
      en: "B2B industrial platform featuring a 3D WebGL colour simulator, interactive 215 RAL catalog, and real-time coil calculator."
    },
    role: {
      fa: "طراح UI/UX و توسعه فرانت‌اند",
      en: "UI/UX Designer & Frontend Dev"
    },
    client: { fa: "ارغوان کبیر (CoatCoil)", en: "Arghavan Kabir · CoatCoil" },
    tags: ["UI/UX", "B2B", "3D WebGL", "Case Study"],
    challenge: {
      fa: "تبدیل یک وب‌سایت سنتی کاتالوگ‌محور به ابزار فروش B2B که خریدار صنعتی رنگ را روی سوله ببیند و متراژ کلاف را دقیق محاسبه کند.",
      en: "Transform a traditional catalog site into a B2B sales tool where industrial buyers preview RAL colours in 3D and calculate coil lengths."
    },
    solution: {
      fa: "طراحی دیزاین سیستم سه‌زبانه (فارسی، انگلیسی، عربی)، ویزارد سه‌مرحله‌ای سفارش متصل به نمای سه‌بعدی کارخانه و کدنویسی قالب اختصاصی بهینه.",
      en: "A trilingual (FA/EN/AR) design system, a 3-step order & calculator wizard linked to a 3D factory preview, and a custom high-speed frontend."
    }
  },
  {
    id: "logos",
    category: "branding",
    year: "2025",
    palette: ["#FF5A36", "#FFB547", "#140A0A"],
    cover: "assets/projects/logos-2.jpg",
    gallery: [
      "assets/projects/logos-1.jpg",
      "assets/projects/logos-2.jpg",
      "assets/projects/logos-3.jpg",
      "assets/projects/logos-4.jpg"
    ],
    title: {
      fa: "مجموعه طراحی لوگو و نشانه",
      en: "Logo & Brand Mark Collection"
    },
    summary: {
      fa: "طراحی لوگو، مونوگرام و تایپ‌لوگو برای برندهای صنعتی، آموزشی، خودرویی و شخصی.",
      en: "Logos, monograms, and wordmarks crafted for industrial, tech, automotive, and personal brands."
    },
    role: { fa: "طراح گرافیک و هویت بصری", en: "Graphic & Identity Designer" },
    client: { fa: "برندهای منتخب", en: "Selected Brands" },
    tags: ["Logo", "Monogram", "Branding"],
    challenge: {
      fa: "خلق نشانه‌هایی ماندگار، خوانا در ابعاد کوچک و متمایز برای حوزه‌های متفاوت کسب‌وکار.",
      en: "Create memorable marks that scale cleanly from favicons to signage across diverse industries."
    },
    solution: {
      fa: "ساده‌سازی فرم‌ها بر پایه هندسه دقیق و ترکیب المان‌های مفهومی هر برند مثل ProMashin، Link Academy، Mobin Panel و Eye Handmades.",
      en: "Geometric reduction paired with brand-specific visual metaphors for ProMashin, Link Academy, Mobin Panel, Eye Handmades, and more."
    }
  },
  {
    id: "banners",
    category: "graphic",
    year: "2025",
    palette: ["#FF2E88", "#FF5A36", "#16070B"],
    cover: "assets/projects/banner-2.jpg",
    gallery: [
      "assets/projects/banner-1.jpg",
      "assets/projects/banner-2.jpg",
      "assets/projects/banner-3.jpg"
    ],
    title: {
      fa: "طراحی بنر و کمپین وب‌سایت",
      en: "Website Banners & Campaigns"
    },
    summary: {
      fa: "طراحی بنرهای اسلایدر، لندینگ و کمپین‌های تبلیغاتی برای فروشگاه‌های آنلاین و برندهای صنعتی.",
      en: "Hero sliders, promotional banners, and campaign visuals for e-commerce and industrial websites."
    },
    role: { fa: "طراح گرافیک و تبلیغات", en: "Graphic & Visual Designer" },
    client: { fa: "ام‌کارکلاب، گرندجلس، کبیرپانل", en: "M Car Club, Grand Eles, KabirPanel" },
    tags: ["Web Banner", "Campaign", "Art Direction"],
    challenge: {
      fa: "جلب توجه در ۳ ثانیه اول ورود کاربر و انتقال پیام کلیدی فروش بدون شلوغی بصری.",
      en: "Capture attention within 3 seconds and communicate the core offer without visual clutter."
    },
    solution: {
      fa: "کنتراست رنگی هدفمند، تایپوگرافی تبلیغاتی درشت و ترکیب‌بندی تمیز محصول و دکمه اقدام.",
      en: "Bold typographic hierarchy, focused colour contrast, and clean product staging around clear CTAs."
    }
  },
  {
    id: "business-cards",
    category: "branding",
    year: "2024",
    palette: ["#FF5A36", "#EDEBE6", "#14080A"],
    cover: "assets/projects/cards.jpg",
    gallery: ["assets/projects/cards.jpg"],
    title: {
      fa: "طراحی کارت ویزیت و ست اداری",
      en: "Business Card & Print Identity"
    },
    summary: {
      fa: "طراحی کارت ویزیت‌های اختصاصی با توجه به بافت، چاپ و شخصیت هر کسب‌وکار.",
      en: "Custom business card systems tailored to print finishes, texture, and brand personality."
    },
    role: { fa: "طراح گرافیک", en: "Graphic Designer" },
    client: { fa: "Eve Handmades، علیرضا توکلی، M Car Club", en: "Eve Handmades, A. Tavakoli, M Car Club" },
    tags: ["Print", "Business Card", "Identity"],
    challenge: {
      fa: "تبدیل یک کارت کوچک چاپی به اولین نقطه تماس به‌یادماندنی با مشتری.",
      en: "Turn a compact printed card into a memorable first touchpoint for each business."
    },
    solution: {
      fa: "استفاده از برش‌ها و فرمت‌های متمایز، کنتراست بافت مات/براق و چیدمان دقیق اطلاعات تماس.",
      en: "Distinctive die-cut proportions, matte/gloss contrast, and clean typographic hierarchy."
    }
  },
  {
    id: "music-covers",
    category: "graphic",
    year: "2024",
    palette: ["#3DF5C4", "#FF5A36", "#0A0C10"],
    cover: "assets/projects/music.jpg",
    gallery: ["assets/projects/music.jpg"],
    title: {
      fa: "طراحی کاور موزیک و آلبوم",
      en: "Music Cover & Album Artwork"
    },
    summary: {
      fa: "طراحی کاور قطعات موسیقی برای پلتفرم‌های استریم با ترکیب فتومونتاژ و تایپوگرافی احساسی.",
      en: "Streaming-ready single and album cover artworks blending photo manipulation and expressive typography."
    },
    role: { fa: "طراح کاور و کارگردان هنری", en: "Cover Artist & Art Director" },
    client: { fa: "هنرمندان مستقل", en: "Independent Artists" },
    tags: ["Cover Art", "Typography", "Photoshop"],
    challenge: {
      fa: "ترجمه حال‌وهوای صوتی هر قطعه به یک تصویر مربعی که در لیست پخش بدرخشد.",
      en: "Translate each track's sonic mood into a square cover that stands out in streaming feeds."
    },
    solution: {
      fa: "گریدینگ سینمایی رنگ، ترکیب‌بندی پرتره و طراحی تایتل اختصاصی هماهنگ با فضای موسیقی.",
      en: "Cinematic colour grading, atmospheric portrait compositing, and bespoke title lettering."
    }
  },
  {
    id: "blog-graphics",
    category: "graphic",
    year: "2025",
    palette: ["#2B7BFF", "#3DF5C4", "#090E18"],
    cover: "assets/projects/blog-1.jpg",
    gallery: [
      "assets/projects/blog-1.jpg",
      "assets/projects/blog-2.jpg",
      "assets/projects/blog-3.jpg",
      "assets/projects/blog-4.jpg"
    ],
    title: {
      fa: "گرافیک بلاگ و محتوای دیجیتال",
      en: "Blog Visuals & Content Design"
    },
    summary: {
      fa: "طراحی سیستماتیک تصاویر شاخص، اینفوگرافیک و تامبنیل مقالات برای برندهای پزشکی، صنعتی و فناوری.",
      en: "Systematic blog thumbnails, featured visuals, and infographics for medical, industrial, and tech brands."
    },
    role: { fa: "طراح گرافیک محتوا", en: "Content Visual Designer" },
    client: { fa: "دکتر سیتا، کبیرپانل، سیگنال‌ادز، عمران مارکت", en: "Dr. Sitta, KabirPanel, Signalads, OmranMarket" },
    tags: ["Blog Visuals", "Infographic", "Social Media"],
    challenge: {
      fa: "ایجاد هویت یکپارچه در نتایج جستجوی تصاویر گوگل و افزایش نرخ کلیک مقالات.",
      en: "Build consistent visual recognition in Google Image results and boost article CTR."
    },
    solution: {
      fa: "تعریف قالب‌های ماژولار بر اساس رنگ برند هر مجموعه با تیترهای درشت و خوانا در ابعاد کوچک.",
      en: "Modular brand-coded templates with high-contrast headlines legible even at thumbnail scale."
    }
  }
];

const SERVICES = [
  {
    icon: "▢",
    fa: {
      title: "طراحی UI/UX و پروداکت",
      text: "تحقیق کاربر، معماری اطلاعات، طراحی رابط کاربری وب و موبایل و دیزاین سیستم.",
      items: ["تحقیق و جریان کاربر", "وایرفریم و پروتوتایپ", "طراحی UI وب و موبایل", "دیزاین سیستم اختصاصی"]
    },
    en: {
      title: "UI/UX & Product Design",
      text: "User research, information architecture, web & mobile interfaces, and scalable design systems.",
      items: ["UX Research & Flows", "Wireframes & Prototypes", "Web & Mobile UI", "Design Systems"]
    }
  },
  {
    icon: "◐",
    fa: {
      title: "گرافیک و هویت بصری",
      text: "لوگو، کارت ویزیت، ست اداری، کاور موزیک و هویت یکپارچه برند.",
      items: ["طراحی لوگو و نشانه", "کارت ویزیت و چاپ", "کاور موزیک و آلبوم", "راهنمای هویت بصری"]
    },
    en: {
      title: "Graphic & Brand Identity",
      text: "Logos, business cards, music cover art, and cohesive visual identity systems.",
      items: ["Logo & Brand Marks", "Print & Business Cards", "Music Cover Art", "Brand Guidelines"]
    }
  },
  {
    icon: "◇",
    fa: {
      title: "محتوای دیجیتال و موشن",
      text: "بنرهای وب‌سایت، گرافیک بلاگ و شبکه‌های اجتماعی، تامبنیل و تدوین ویدیو.",
      items: ["بنر و کمپین وب‌سایت", "گرافیک بلاگ و اینفوگرافیک", "محتوای سوشال مدیا", "تدوین و موشن ویدیو"]
    },
    en: {
      title: "Digital Content & Motion",
      text: "Website banners, blog visuals, social media graphics, thumbnails, and video editing.",
      items: ["Website Hero Banners", "Blog & Infographics", "Social Media Visuals", "Video Editing & Motion"]
    }
  }
];

const PROCESS = [
  { fa: ["کشف", "شناخت برند، مخاطب و اهداف کسب‌وکار از طریق تحقیق و گفت‌وگو."], en: ["Discover", "Understanding the brand, audience, and business goals through research."] },
  { fa: ["معماری", "تدوین جریان کاربر، ساختار اطلاعات و جهت‌گیری بصری یکپارچه."], en: ["Architect", "Mapping user flows, information architecture, and visual direction."] },
  { fa: ["طراحی", "اجرای دقیق رابط کاربری، دیزاین سیستم، المان‌های گرافیکی و موشن."], en: ["Design", "Crafting interfaces, design systems, graphic assets, and motion."] },
  { fa: ["تحویل", "آماده‌سازی فایل‌های استاندارد، کیس‌استادی و پشتیبانی در اجرا."], en: ["Deliver", "Handing off production-ready files, specs, and launch support."] }
];

const I18N = {
  fa: {
    "nav.work": "آثار", "nav.services": "خدمات", "nav.process": "فرآیند", "nav.about": "درباره من", "nav.cta": "شروع همکاری",
    "hero.available": "آماده پذیرش پروژه جدید", "hero.eyebrow": "گرافیک · پروداکت دیزاین · UI/UX",
    "hero.l1": "هویت‌هایی می‌سازم", "hero.l2": "که دیده می‌شوند", "hero.l3": "و محصولاتی", "hero.l4": "که حس می‌شوند.",
    "hero.lead": "بهنام گلشاهی — طراح گرافیک، پروداکت و UI/UX با بیش از ۵ سال تجربه؛ برندها و محصولات دیجیتال را به تجربه‌هایی دقیق، زیبا و نتیجه‌محور تبدیل می‌کنم.",
    "hero.cta1": "مشاهده آثار", "hero.cta2": "درباره من", "hero.scroll": "اسکرول",
    "marquee": ["UI/UX دیزاین", "پروداکت دیزاین", "هویت بصری", "لوگو", "دیزاین سیستم", "بنر و کمپین", "کاور موزیک"],
    "work.eyebrow": "نمونه کارها", "work.title": "پروژه‌های منتخب", "work.view": "مشاهده",
    "services.eyebrow": "خدمات", "services.title": "آنچه انجام می‌دهم", "services.lead": "ترکیب تفکر محصول و زیبایی‌شناسی گرافیک برای خلق تجربه‌های ماندگار.",
    "process.eyebrow": "فرآیند", "process.title": "چطور کار می‌کنم",
    "about.eyebrow": "درباره من", "about.title": "طراحی با هدف، نه فقط زیبایی",
    "about.text": "من بهنام گلشاهی هستم؛ طراح گرافیک و UI/UX مستقر در ایران با بیش از ۵ سال تجربه در خلق هویت‌های بصری و محصولات دیجیتال. هدف من ترکیب خلاقیت با کارایی است تا هر طراحی علاوه‌بر زیبایی، دقیقاً مسئله کسب‌وکار و کاربر را حل کند.",
    "about.badge": "مستقر در ایران · همکاری حضوری و ریموت", "about.tools": "ابزارها",
    "contact.eyebrow": "تماس", "contact.l1": "بیایید با هم", "contact.l2": "چیزی بی‌نظیر بسازیم", "contact.copy": "کپی ایمیل", "contact.copied": "ایمیل کپی شد ✓",
    "footer.made": "طراحی شده توسط بهنام گلشاهی", "footer.local": "ساعت محلی",
    "case.role": "نقش", "case.client": "کارفرما", "case.year": "سال", "case.services": "خدمات",
    "case.challenge": "چالش", "case.solution": "راه‌حل", "case.next": "پروژه بعدی", "case.gallery": "گالری پروژه",
    "case.catalog": "کاتالوگ کیس‌استادی (ورق بزنید)", "case.live": "مشاهده سایت", "case.pdf": "دانلود PDF",
    "case.prevPage": "صفحه قبل", "case.nextPage": "صفحه بعد", "case.of": "از"
  },
  en: {
    "nav.work": "Work", "nav.services": "Services", "nav.process": "Process", "nav.about": "About", "nav.cta": "Let's talk",
    "hero.available": "Available for new projects", "hero.eyebrow": "Graphic · Product · UI/UX",
    "hero.l1": "Crafting identities", "hero.l2": "people remember", "hero.l3": "& products", "hero.l4": "people feel.",
    "hero.lead": "Behnam Golshahi — Graphic, Product & UI/UX designer with 5+ years of experience turning brands and digital products into clear, memorable experiences.",
    "hero.cta1": "View work", "hero.cta2": "About me", "hero.scroll": "Scroll",
    "marquee": ["UI/UX Design", "Product Design", "Brand Identity", "Logo Design", "Design Systems", "Web Banners", "Cover Art"],
    "work.eyebrow": "Selected work", "work.title": "Featured Projects", "work.view": "View",
    "services.eyebrow": "Services", "services.title": "What I do", "services.lead": "Combining product thinking with graphic craft to build cohesive, impactful experiences.",
    "process.eyebrow": "Process", "process.title": "How I work",
    "about.eyebrow": "About", "about.title": "Design with purpose, not just polish",
    "about.text": "I'm Behnam Golshahi, a Graphic & UI/UX Designer based in Iran with over 5 years of experience crafting visual identities and digital products. My goal is to combine creativity with purpose—ensuring every design communicates effectively and drives results.",
    "about.badge": "Based in Iran · Working worldwide", "about.tools": "Toolkit",
    "contact.eyebrow": "Contact", "contact.l1": "Let's create", "contact.l2": "something remarkable", "contact.copy": "Copy email", "contact.copied": "Email copied ✓",
    "footer.made": "Designed by Behnam Golshahi", "footer.local": "Local time",
    "case.role": "Role", "case.client": "Client", "case.year": "Year", "case.services": "Services",
    "case.challenge": "Challenge", "case.solution": "Solution", "case.next": "Next project", "case.gallery": "Project Gallery",
    "case.catalog": "Interactive Case Study Catalog", "case.live": "Visit live site", "case.pdf": "Download PDF",
    "case.prevPage": "Previous", "case.nextPage": "Next", "case.of": "of"
  }
};
