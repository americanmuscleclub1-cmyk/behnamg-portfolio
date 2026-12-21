export type Lang = 'fa' | 'en';
export type CategoryId = 'all' | 'uiux' | 'branding' | 'graphic';
export type ArtType = 'web' | 'product' | 'brand' | 'poster' | 'app';
export type GalleryLayout = 'logos' | 'wide' | 'cards' | 'covers';

export interface LocalizedText {
  fa: string;
  en: string;
}

export interface GalleryItem {
  src: string;
  label: LocalizedText;
}

export interface FlipbookConfig {
  pages: number;
  dir: string;
  pdf: string;
  slideTitles: { fa: string[]; en: string[] };
}

export interface ProjectItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  year: string;
  palette: [string, string, string];
  artType: ArtType;
  glyph: string;
  cover: string;
  gallery: GalleryItem[];
  galleryLayout?: GalleryLayout;
  liveUrl?: string;
  flipbook?: FlipbookConfig;
  title: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  client: LocalizedText;
  tags: string[];
  challenge: LocalizedText;
  solution: LocalizedText;
}

export interface ServiceItem {
  icon: string;
  fa: { title: string; text: string; items: string[] };
  en: { title: string; text: string; items: string[] };
}

export interface ProcessStep {
  fa: [string, string];
  en: [string, string];
}

export const SITE = {
  name: { fa: 'بهنام گلشاهی', en: 'Behnam Golshahi' } as LocalizedText,
  mono: 'BG',
  email: 'Behnamgolshahi167@gmail.com',
  phone: '09211797544',
  portrait: '/assets/aistudio/Grayscale_Portrait_with_Lime_Backdrop_582e121d.webp',
  socials: [
    { label: 'Telegram', url: 'https://t.me/Behnom' },
  ],
  tools: ['Figma', 'Photoshop', 'Illustrator', 'Premiere Pro'],
  stats: [
    { value: 5, suffix: '+', fa: 'سال تجربه تخصصی', en: 'Years of experience' },
    { value: 20, suffix: '+', fa: 'پروژه و برند', en: 'Projects & brands' },
    { value: 3, suffix: '', fa: 'حوزه تخصصی هم‌راستا', en: 'Core disciplines' },
  ],
};

export const CATEGORIES: { id: CategoryId; fa: string; en: string }[] = [
  { id: 'all', fa: 'همه آثار', en: 'All Work' },
  { id: 'uiux', fa: 'UI/UX و محصول', en: 'UI/UX & Product' },
  { id: 'branding', fa: 'لوگو و هویت بصری', en: 'Logo & Identity' },
  { id: 'graphic', fa: 'گرافیک و بنر وب', en: 'Graphic & Banners' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'goldifx',
    category: 'uiux',
    year: '2026',
    palette: ['#C7FF2E', '#6F7780', '#0A0A0A'],
    artType: 'web',
    glyph: 'GF',
    cover: '/assets/cases/goldifx/cover.jpg',
    gallery: [],
    liveUrl: 'https://goldifx.ir',
    flipbook: {
      pages: 12,
      dir: '/assets/cases/goldifx/',
      pdf: '/assets/aistudio/GoldiFX-_Case_Study_38138094.pdf',
      slideTitles: {
        fa: [
          'کاور کیس‌استادی GoldiFX',
          'شناخت مسئله و تحلیل بازار طلا',
          'پرسونا و مسیر تصمیم‌گیری کاربران',
          'معماری اطلاعات و ساختار مگامنو',
          'وایرفریم‌های کلیدی First-Fold',
          'دیزاین سیستم: ۸۵ استایل رنگی و ۲۷ استایل متنی',
          'ویجت رصد لحظه‌ای قیمت طلا و سکه',
          'سیستم مقایسه شفاف پلتفرم‌ها و کارمزدها',
          'نمای تحلیل بازار و نمودارهای زنده',
          'تجربه یکپارچه و خوانا در موبایل',
          'کتابخانه کامپوننت‌ها و حالت‌های تعاملی',
          'جمع‌بندی و خروجی نهایی در goldifx.ir',
        ],
        en: [
          'GoldiFX Case Study Cover',
          'Problem Discovery & Market Analysis',
          'User Personas & Decision Journey',
          'Information Architecture & Mega Menu',
          'Key First-Fold Wireframes',
          'Design System — 85 Colour & 27 Type Styles',
          'Live Gold & Metals Price Widget',
          'Clear Platform & Fee Comparison',
          'Market Insights & Live Charts View',
          'Seamless Mobile Experience',
          'Component Library & UI States',
          'Final Launch on goldifx.ir',
        ],
      },
    },
    title: {
      fa: 'GoldiFX — پلتفرم مرجع قیمت طلا و فلزات',
      en: 'GoldiFX — Gold & Metals Market Platform',
    },
    summary: {
      fa: 'طراحی کامل تجربه کاربری، رابط کاربری و دیزاین سیستم برای مرجع رصد لحظه‌ای قیمت طلا، تحلیل بازار و مقایسه پلتفرم‌های معتبر.',
      en: 'End-to-end UX/UI and design system for a live gold pricing, market insights, and platform comparison hub.',
    },
    role: {
      fa: 'طراح UI/UX و دیزاین سیستم',
      en: 'UI/UX & Design System Designer',
    },
    client: { fa: 'GoldiFX', en: 'GoldiFX (goldifx.ir)' },
    tags: ['UI/UX', 'Design System', 'Fintech', 'Case Study'],
    challenge: {
      fa: 'نمایش حجم بالای اطلاعات مالی—از جداول قیمت و نمودارهای لحظه‌ای تا کارمزدها و مقایسه پلتفرم‌ها—در محیطی آرام، شفاف و قابل اعتماد برای تصمیم‌گیری سریع کاربران.',
      en: 'Presenting dense financial information—live charts, tables, fees, and comparisons—in a calm, trustworthy interface that supports quick decisions.',
    },
    solution: {
      fa: 'طراحی معماری اطلاعات منظم با مگامنو، ویجت تعاملی قیمت در نمای اول، کارت‌های مقایسه استاندارد و یک دیزاین سیستم جامع با ۸۵ استایل رنگی و ۲۷ استایل متنی برای دسکتاپ و موبایل.',
      en: 'Structured mega-menu navigation, an interactive first-fold price widget, standardised comparison cards, and a full desktop and mobile design system.',
    },
  },
  {
    id: 'coatcoil',
    category: 'uiux',
    year: '2026',
    palette: ['#C9D0D6', '#C7FF2E', '#0F1114'],
    artType: 'product',
    glyph: 'CC',
    cover: '/assets/cases/coatcoil/cover.jpg',
    gallery: [],
    liveUrl: 'https://coatcoil.co',
    flipbook: {
      pages: 16,
      dir: '/assets/cases/coatcoil/',
      pdf: '/assets/aistudio/CoatCoil-Case-Study_fbc3ce5e.pdf',
      slideTitles: {
        fa: [
          'کاور کیس‌استادی CoatCoil',
          'چالش دیجیتال‌سازی فروش صنعتی B2B',
          'نیازسنجی مدیران خرید و مشتریان صادراتی',
          'معماری سه‌زبانه (فارسی · انگلیسی · عربی)',
          'ساختار صفحه و مسیر هدایت به استعلام',
          'دیزاین سیستم صنعتی و گرید بصری',
          'کاتالوگ تعاملی ۲۱۵ رنگ استاندارد RAL',
          'شبیه‌ساز سه‌بعدی رنگ روی سازه (WebGL)',
          'پیش‌نمایش تعاملی سوله و نما',
          'ماشین‌حساب هوشمند طول و وزن کلاف',
          'ویزارد سه‌مرحله‌ای ثبت سفارش و استعلام',
          'ارائه مشخصات فنی و استانداردهای تولید',
          'تجربه کاربری موبایل برای تصمیم‌گیران',
          'پیاده‌سازی فرانت‌اند سریع و بهینه',
          'جزئیات تعامل‌ها و اعتبارسنجی فرم‌ها',
          'جمع‌بندی و انتشار نهایی در coatcoil.co',
        ],
        en: [
          'CoatCoil Case Study Cover',
          'Modernising Industrial B2B Sales',
          'Insights from Procurement & Export Buyers',
          'Trilingual Architecture (FA · EN · AR)',
          'Page Structure & RFQ Conversion Flow',
          'Industrial Design System & Visual Grid',
          'Interactive 215 RAL Colour Catalog',
          '3D WebGL Structure Colour Simulator',
          'Interactive Warehouse & Cladding Preview',
          'Real-Time Coil Length & Weight Calculator',
          '3-Step Order & Inquiry Wizard',
          'Technical Specifications & Standards',
          'Mobile Usability for On-Site Buyers',
          'High-Speed Custom Frontend Delivery',
          'Micro-Interactions & Form Flows',
          'Final Launch on coatcoil.co',
        ],
      },
    },
    title: {
      fa: 'CoatCoil — پلتفرم صنعتی ارغوان کبیر',
      en: 'CoatCoil — Industrial B2B Platform',
    },
    summary: {
      fa: 'طراحی و توسعه وب‌سایت صنعتی B2B مجهز به شبیه‌ساز سه‌بعدی رنگ روی سازه، کاتالوگ تعاملی ۲۱۵ رنگ RAL و ماشین‌حساب هوشمند کلاف.',
      en: 'Industrial B2B platform with a 3D WebGL colour simulator, interactive 215 RAL catalog, and smart coil calculator.',
    },
    role: {
      fa: 'طراح UI/UX و توسعه‌دهنده فرانت‌اند',
      en: 'UI/UX Designer & Frontend Dev',
    },
    client: { fa: 'ارغوان کبیر (CoatCoil)', en: 'Arghavan Kabir · CoatCoil' },
    tags: ['UI/UX', 'B2B', '3D WebGL', 'Case Study'],
    challenge: {
      fa: 'ارتقای یک وب‌سایت کاتالوگ‌محور سنتی به ابزاری کاربردی برای فروش B2B تا خریداران صنعتی رنگ دلخواه را روی سازه ببینند و متراژ کلاف را دقیق محاسبه کنند.',
      en: 'Elevating a traditional catalog website into a practical B2B sales tool where buyers preview RAL colours in 3D and calculate coil lengths accurately.',
    },
    solution: {
      fa: 'تدوین دیزاین سیستم سه‌زبانه (فارسی، انگلیسی و عربی)، طراحی ویزارد سه‌مرحله‌ای استعلام متصل به نمای سه‌بعدی و پیاده‌سازی قالب اختصاصی با سرعت بالا.',
      en: 'A trilingual (FA/EN/AR) design system, a 3-step inquiry wizard connected to a 3D preview, and a fast, tailored frontend implementation.',
    },
  },
  {
    id: 'logos',
    category: 'branding',
    year: '2025',
    palette: ['#C7FF2E', '#C9D0D6', '#0A0A0A'],
    artType: 'brand',
    glyph: 'PM',
    cover: '/assets/aistudio/promashin_logo_403b7dd1.jpg',
    galleryLayout: 'logos',
    gallery: [
      {
        src: '/assets/aistudio/promashin_logo_403b7dd1.jpg',
        label: { fa: 'لوگوی ProMashin', en: 'ProMashin Logo' },
      },
      {
        src: '/assets/aistudio/Coatcoil_logo_5330bdd7.jpg',
        label: { fa: 'لوگوی CoatCoil', en: 'CoatCoil Logo' },
      },
      {
        src: '/assets/aistudio/link_academy_logo_e4221132.jpg',
        label: { fa: 'لوگوی Link Academy', en: 'Link Academy Logo' },
      },
      {
        src: '/assets/aistudio/mobin_panel_logo_50b64222.jpg',
        label: { fa: 'لوگوی Mobin Panel', en: 'Mobin Panel Logo' },
      },
      {
        src: '/assets/aistudio/eve_logo_f6d2c292.jpg',
        label: { fa: 'لوگوی Eve Handmades', en: 'Eve Handmades Logo' },
      },
      {
        src: '/assets/aistudio/alirezatavakoli_logo_93120d30.jpg',
        label: { fa: 'لوگوی علیرضا توکلی', en: 'Alireza Tavakoli Logo' },
      },
      {
        src: '/assets/aistudio/gsm_mobile_logo_a0830235.jpg',
        label: { fa: 'لوگوی GSM Mobile', en: 'GSM Mobile Logo' },
      },
      {
        src: '/assets/aistudio/kodamserver_logo_b61ea4ad.png',
        label: { fa: 'لوگوی کدام سرور (KodamServer)', en: 'KodamServer Logo' },
      },
      {
        src: '/assets/aistudio/teamik_logo_8cc4579a.jpg',
        label: { fa: 'لوگوی Teamik', en: 'Teamik Logo' },
      },
    ],
    title: {
      fa: 'مجموعه طراحی لوگو و نشانه برند',
      en: 'Logo & Brand Mark Collection',
    },
    summary: {
      fa: 'طراحی لوگو، مونوگرام و لوگوتایپ برای کسب‌وکارهای صنعتی، آموزشی، خودرویی، فناوری و برندهای شخصی.',
      en: 'Logos, monograms, and wordmarks thoughtfully designed for industrial, educational, tech, automotive, and personal brands.',
    },
    role: { fa: 'طراح گرافیک و هویت بصری', en: 'Graphic & Identity Designer' },
    client: { fa: '۹ برند منتخب', en: '9 Selected Brands' },
    tags: ['Logo', 'Monogram', 'Branding'],
    challenge: {
      fa: 'خلق نشانه‌هایی متمایز، به‌یادماندنی و کاملاً خوانا در ابعاد کوچک و بزرگ برای صنایع گوناگون.',
      en: 'Crafting memorable marks that remain crisp and distinctive from small favicons to large signage.',
    },
    solution: {
      fa: 'تکیه بر هندسه دقیق، حذف جزئیات اضافه و پیوند دادن مفاهیم کلیدی هر کسب‌وکار در نشانه‌هایی مانند ProMashin، CoatCoil، Link Academy، Mobin Panel، KodamServer و Teamik.',
      en: 'Clean geometric construction paired with meaningful brand metaphors for ProMashin, CoatCoil, Link Academy, Mobin Panel, KodamServer, Teamik, and more.',
    },
  },
  {
    id: 'banners',
    category: 'graphic',
    year: '2025',
    palette: ['#C9D0D6', '#6F7780', '#0A0A0A'],
    artType: 'poster',
    glyph: 'MC',
    cover: '/assets/aistudio/irangrandjeles_banner_1c6fda17.jpg',
    galleryLayout: 'wide',
    gallery: [
      {
        src: '/assets/aistudio/m_car_club_banner_317ac679.jpg',
        label: { fa: 'بنر وب‌سایت M Car Club', en: 'M Car Club Website Banner' },
      },
      {
        src: '/assets/aistudio/irangrandjeles_banner_1c6fda17.jpg',
        label: { fa: 'بنر وب‌سایت ایران گرندجلس', en: 'Iran Grand Jeles Website Banner' },
      },
      {
        src: '/assets/aistudio/kabir_panel_blog_f52dba0e.jpg',
        label: { fa: 'بنر وب‌سایت کبیرپانل', en: 'KabirPanel Website Banner' },
      },
    ],
    title: {
      fa: 'طراحی بنر و کمپین‌های وب‌سایت',
      en: 'Website Banners & Campaigns',
    },
    summary: {
      fa: 'طراحی اسلایدرها، بنرهای معرفی محصول و کمپین‌های تبلیغاتی برای فروشگاه‌های آنلاین و مجموعه‌های خودرویی و صنعتی.',
      en: 'Hero sliders, promotional banners, and campaign visuals crafted for online stores, automotive clubs, and industrial brands.',
    },
    role: { fa: 'طراح گرافیک و تبلیغات', en: 'Graphic & Visual Designer' },
    client: {
      fa: 'ام‌کارکلاب، ایران گرندجلس، کبیرپانل',
      en: 'M Car Club, Iran Grand Jeles, KabirPanel',
    },
    tags: ['Web Banner', 'Campaign', 'Art Direction'],
    challenge: {
      fa: 'جلب نگاه مخاطب در ثانیه‌های نخست و انتقال روشن پیام کمپین بدون ایجاد شلوغی بصری.',
      en: 'Capturing visitor attention in the first seconds while communicating the core offer clearly and cleanly.',
    },
    solution: {
      fa: 'استفاده از کنتراست رنگی حساب‌شده، سلسله‌مراتب تایپوگرافی خوانا و چیدمان متعادل میان محصول و دکمه اقدام.',
      en: 'Measured colour contrast, strong typographic hierarchy, and balanced product staging around clear calls to action.',
    },
  },
  {
    id: 'blog-graphics',
    category: 'graphic',
    year: '2025',
    palette: ['#C9D0D6', '#C7FF2E', '#0A0A0A'],
    artType: 'app',
    glyph: 'BG',
    cover: '/assets/aistudio/coatcoil_blog_f38c6b21.jpg',
    galleryLayout: 'wide',
    gallery: [
      {
        src: '/assets/aistudio/coatcoil_blog_f38c6b21.jpg',
        label: { fa: 'گرافیک بلاگ CoatCoil', en: 'CoatCoil Blog Visual' },
      },
      {
        src: '/assets/aistudio/kabir_blog_c467fb36.jpg',
        label: { fa: 'گرافیک بلاگ گروه کبیر', en: 'Kabir Group Blog Visual' },
      },
      {
        src: '/assets/aistudio/serita_blog_4dd62aec.jpg',
        label: { fa: 'گرافیک بلاگ دکتر سریتا', en: 'Dr. Serita Blog Visual' },
      },
      {
        src: '/assets/aistudio/signal_blog1_bde60635.jpg',
        label: { fa: 'گرافیک بلاگ سیگنال‌ادز', en: 'Signalads Blog Visual' },
      },
      {
        src: '/assets/aistudio/omran_blog_cee5129f.jpg',
        label: { fa: 'گرافیک بلاگ عمران مارکت', en: 'OmranMarket Blog Visual' },
      },
    ],
    title: {
      fa: 'گرافیک بلاگ و محتوای دیجیتال',
      en: 'Blog Visuals & Content Design',
    },
    summary: {
      fa: 'طراحی منظم تصاویر شاخص، اینفوگرافیک و تامبنیل مقالات برای برندهای پزشکی، صنعتی و فناوری.',
      en: 'Cohesive blog thumbnails, featured visuals, and infographics for medical, industrial, and tech brands.',
    },
    role: { fa: 'طراح گرافیک محتوا', en: 'Content Visual Designer' },
    client: {
      fa: 'کوت‌کویل، گروه کبیر، دکتر سریتا، سیگنال‌ادز، عمران مارکت',
      en: 'CoatCoil, Kabir Group, Dr. Serita, Signalads, OmranMarket',
    },
    tags: ['Blog Visuals', 'Infographic', 'Social Media'],
    challenge: {
      fa: 'ایجاد نظم بصری یکپارچه در بخش محتوای وب‌سایت و افزایش نرخ کلیک مقالات در نتایج جستجو.',
      en: 'Establishing consistent visual recognition across articles while improving click-through rates in search.',
    },
    solution: {
      fa: 'تعریف قالب‌های ماژولار هماهنگ با رنگ سازمانی هر برند همراه با تیترهای خوانا حتی در ابعاد کوچک.',
      en: 'Modular brand-aligned templates with high-contrast headlines that stay legible even at small thumbnail sizes.',
    },
  },
  {
    id: 'music-covers',
    category: 'graphic',
    year: '2024',
    palette: ['#C7FF2E', '#6F7780', '#0D0E10'],
    artType: 'poster',
    glyph: '08',
    cover: '/assets/aistudio/music_cover_71e10867.png',
    galleryLayout: 'covers',
    gallery: [
      {
        src: '/assets/aistudio/music_cover_71e10867.png',
        label: { fa: 'طراحی کاور موزیک — اثر ۱', en: 'Music Cover Artwork — 01' },
      },
      {
        src: '/assets/aistudio/music_cover_2_cd6708dd.jpg',
        label: { fa: 'طراحی کاور موزیک — اثر ۲', en: 'Music Cover Artwork — 02' },
      },
    ],
    title: {
      fa: 'طراحی کاور موزیک و آلبوم',
      en: 'Music Cover & Album Artwork',
    },
    summary: {
      fa: 'طراحی کاور آثار موسیقی برای پلتفرم‌های استریم با ترکیب فضاسازی تصویری و تایپوگرافی اختصاصی.',
      en: 'Streaming-ready single and album artworks blending atmospheric compositing with custom typography.',
    },
    role: { fa: 'طراح کاور و کارگردان هنری', en: 'Cover Artist & Art Director' },
    client: { fa: 'هنرمندان مستقل', en: 'Independent Artists' },
    tags: ['Cover Art', 'Typography', 'Photoshop'],
    challenge: {
      fa: 'تبدیل حس‌وحال شنیداری هر قطعه به تصویری متمایز که در میان فهرست‌های پخش به چشم بیاید.',
      en: "Translating a track's sonic atmosphere into artwork that stands out across streaming playlists.",
    },
    solution: {
      fa: 'اصلاح رنگ سینمایی، ترکیب‌بندی هدفمند پرتره و طراحی عنوان هماهنگ با هویت هر اثر.',
      en: 'Cinematic colour grading, balanced portrait compositing, and bespoke title lettering tailored to each release.',
    },
  },
  {
    id: 'business-cards',
    category: 'branding',
    year: '2024',
    palette: ['#F7F7F1', '#6F7780', '#0A0A0A'],
    artType: 'brand',
    glyph: 'EH',
    cover: '/assets/aistudio/m_car_club_visit_card_0569b778.jpg',
    galleryLayout: 'cards',
    gallery: [
      {
        src: '/assets/aistudio/eve_visit_card_539a6c7f.jpg',
        label: { fa: 'کارت ویزیت Eve Handmades', en: 'Eve Handmades Business Card' },
      },
      {
        src: '/assets/aistudio/alireza_barber_visit_card_9aa97282.jpg',
        label: { fa: 'کارت ویزیت Alireza Barber', en: 'Alireza Barber Business Card' },
      },
      {
        src: '/assets/aistudio/m_car_club_visit_card_0569b778.jpg',
        label: { fa: 'کارت ویزیت M Car Club', en: 'M Car Club Business Card' },
      },
    ],
    title: {
      fa: 'طراحی کارت ویزیت و اقلام چاپی',
      en: 'Business Card & Print Identity',
    },
    summary: {
      fa: 'طراحی کارت ویزیت و ست اداری اختصاصی با توجه به متریال چاپ، بافت کاغذ و شخصیت هر برند.',
      en: 'Bespoke business cards and stationery tailored to print finishes, tactile papers, and brand character.',
    },
    role: { fa: 'طراح گرافیک', en: 'Graphic Designer' },
    client: {
      fa: 'Eve Handmades، Alireza Barber، M Car Club',
      en: 'Eve Handmades, Alireza Barber, M Car Club',
    },
    tags: ['Print', 'Business Card', 'Identity'],
    challenge: {
      fa: 'تبدیل یک کارت چاپی ساده به اولین برخورد حرفه‌ای و ماندگار میان برند و مخاطب.',
      en: 'Turning a compact printed card into a polished, memorable first impression for every client.',
    },
    solution: {
      fa: 'انتخاب تناسبات متمایز، بهره‌گیری از کنتراست بافت مات و براق و چیدمان دقیق اطلاعات تماس.',
      en: 'Distinctive proportions, thoughtful matte and gloss contrast, and clean typographic alignment.',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: 'circle',
    fa: {
      title: 'طراحی UI/UX و پروداکت',
      text: 'پژوهش کاربر، معماری اطلاعات، طراحی رابط کاربری وب و موبایل و تدوین دیزاین سیستم مقیاس‌پذیر.',
      items: [
        'پژوهش و طراحی جریان کاربر',
        'وایرفریم و پروتوتایپ تعاملی',
        'طراحی رابط کاربری وب و موبایل',
        'دیزاین سیستم اختصاصی',
      ],
    },
    en: {
      title: 'UI/UX & Product Design',
      text: 'User research, clear information architecture, responsive web and mobile interfaces, and scalable design systems.',
      items: [
        'UX Research & User Flows',
        'Wireframes & Interactive Prototypes',
        'Web & Mobile Interface Design',
        'Scalable Design Systems',
      ],
    },
  },
  {
    icon: 'square',
    fa: {
      title: 'گرافیک و هویت بصری',
      text: 'طراحی لوگو، کارت ویزیت، ست اداری، کاور موزیک و ساخت هویت بصری منسجم برای رشد برند شما.',
      items: [
        'طراحی لوگو و نشانه برند',
        'کارت ویزیت و اقلام چاپی',
        'کاور موزیک و آلبوم',
        'راهنمای هویت بصری',
      ],
    },
    en: {
      title: 'Graphic & Brand Identity',
      text: 'Distinctive logos, print stationery, album covers, and cohesive visual identities built to last.',
      items: [
        'Logo & Brand Marks',
        'Business Cards & Print',
        'Music Cover Artwork',
        'Visual Identity Guidelines',
      ],
    },
  },
  {
    icon: 'triangle',
    fa: {
      title: 'محتوای دیجیتال و گرافیک وب',
      text: 'طراحی بنرهای تبلیغاتی وب‌سایت، گرافیک مقالات بلاگ و هویت بصری یکپارچه برای شبکه‌های اجتماعی.',
      items: [
        'بنر و اسلایدر وب‌سایت',
        'گرافیک بلاگ و اینفوگرافیک',
        'محتوای بصری شبکه‌های اجتماعی',
        'طراحی تامبنیل و کاور کمپین',
      ],
    },
    en: {
      title: 'Digital & Web Graphics',
      text: 'Conversion-focused website banners, blog graphics, and cohesive visual assets for online campaigns.',
      items: [
        'Website Hero Banners',
        'Blog Graphics & Infographics',
        'Social Media Visuals',
        'Campaign Covers & Thumbnails',
      ],
    },
  },
];

export const PROCESS: ProcessStep[] = [
  {
    fa: [
      'شناخت و کشف',
      'گفت‌وگوی دقیق برای شناخت اهداف کسب‌وکار، مخاطبان و چالش‌های واقعی پروژه.',
    ],
    en: [
      'Discover',
      'Starting with a clear conversation to understand your goals, audience, and core challenges.',
    ],
  },
  {
    fa: [
      'معماری و ساختار',
      'ترسیم جریان کاربر، چیدمان اطلاعات و تعیین مسیر بصری هماهنگ با شخصیت برند.',
    ],
    en: [
      'Architect',
      'Shaping intuitive user flows, information architecture, and a unified visual direction.',
    ],
  },
  {
    fa: [
      'طراحی و اجرا',
      'پیاده‌سازی دقیق رابط کاربری، دیزاین سیستم و دارایی‌های گرافیکی با وسواس در جزئیات.',
    ],
    en: [
      'Design',
      'Crafting refined interfaces, scalable design systems, and crisp visual assets down to every detail.',
    ],
  },
  {
    fa: [
      'تحویل و همراهی',
      'ارائه فایل‌های استاندارد، مستندات شفاف و همراهی با تیم شما در زمان اجرا و انتشار.',
    ],
    en: [
      'Deliver',
      'Handing over clean, production-ready files, clear specs, and thoughtful support through launch.',
    ],
  },
];

export const I18N = {
  fa: {
    navWork: 'نمونه‌کارها',
    navServices: 'خدمات',
    navProcess: 'روند کار',
    navAbout: 'درباره من',
    navCta: 'شروع همکاری',
    heroAvailable: 'آماده همکاری در پروژه‌های جدید',
    heroEyebrow: 'طراحی گرافیک · پروداکت دیزاین · UI/UX',
    heroL1: 'UI/UX Designer',
    heroL2: '& Graphic Designer',
    heroLead:
      'سلام، من بهنام گلشاهی هستم؛ طراح گرافیک، پروداکت و UI/UX با بیش از ۵ سال تجربه. همراه کسب‌وکارها و تیم‌های محصول هستم تا ایده‌ها را به تجربه‌هایی شفاف، حرفه‌ای و ماندگار تبدیل کنیم.',
    heroCta1: 'مشاهده نمونه‌کارها',
    heroCta2: 'آشنایی بیشتر',
    heroScroll: 'اسکرول',
    marquee: [
      'طراحی UI/UX',
      'پروداکت دیزاین',
      'هویت بصری',
      'طراحی لوگو',
      'دیزاین سیستم',
      'بنر و گرافیک وب',
      'کاور موزیک',
    ],
    workEyebrow: 'آثار برگزیده',
    workTitle: 'پروژه‌های منتخب',
    workView: 'مشاهده',
    servicesEyebrow: 'حوزه فعالیت',
    servicesTitle: 'چگونه می‌توانم کمکتان کنم',
    servicesLead:
      'ترکیب نگاه تحلیلی در طراحی محصول با ظرافت گرافیک، برای ساخت تجربه‌هایی که هم زیبا هستند و هم نتیجه می‌دهند.',
    processEyebrow: 'روند همکاری',
    processTitle: 'مسیر انجام هر پروژه',
    aboutEyebrow: 'درباره من',
    aboutTitle: 'طراحی هدفمند، ساده و قابل اعتماد',
    aboutText:
      'من بهنام گلشاهی هستم؛ طراح گرافیک و UI/UX با بیش از ۵ سال سابقه در طراحی هویت بصری و محصولات دیجیتال. باور دارم طراحی خوب فقط به ظاهر زیبا محدود نمی‌شود، بلکه باید ارتباطی روشن با مخاطب بسازد و به‌طور واقعی گره‌ای از کسب‌وکار و کاربر باز کند.',
    aboutBadge: 'مستقر در ایران · آماده همکاری حضوری و ریموت',
    aboutTools: 'ابزارهای اصلی',
    contactEyebrow: 'ارتباط و همکاری',
    contactL1: 'آماده همکاری در پروژه‌های دیزاین',
    contactL2: '',
    contactLead:
      'اگر قصد طراحی هویت بصری، بازطراحی محصول دیجیتال یا شروع یک همکاری جدید را دارید، از طریق ایمیل، تماس یا شبکه‌های اجتماعی در دسترس هستم.',
    contactDirectLabel: 'راه‌های ارتباط مستقیم',
    contactSocialLabel: 'شبکه‌های اجتماعی و پروژه‌های زنده',
    contactEmailLabel: 'ایمیل',
    contactPhoneLabel: 'تلفن تماس',
    contactCopy: 'کپی ایمیل',
    contactCopyPhone: 'کپی شماره',
    contactCopied: 'ایمیل با موفقیت کپی شد ✓',
    contactPhoneCopied: 'شماره تماس کپی شد ✓',
    footerMade: 'طراحی و اجرا توسط بهنام گلشاهی',
    footerLocal: 'ساعت محلی تهران',
    caseRole: 'نقش در پروژه',
    caseClient: 'کارفرما',
    caseYear: 'سال اجرا',
    caseServices: 'خدمات',
    caseChallenge: 'چالش پروژه',
    caseSolution: 'راه‌حل و اجرا',
    casePrev: 'پروژه قبلی',
    caseNext: 'پروژه بعدی',
    caseEndEyebrow: 'پایان مرور پروژه‌ها',
    caseEndTitle: 'آماده شروع پروژه بعدی شما هستیم',
    caseEndBtn: 'ارتباط و همکاری',
    caseGallery: 'گالری آثار پروژه (برای بزرگ‌نمایی کلیک کنید)',
    caseCatalog: 'کاتالوگ تعاملی کیس‌استادی (ورق بزنید)',
    caseLive: 'مشاهده وب‌سایت',
    casePdf: 'دانلود فایل PDF',
    casePrevPage: 'صفحه قبل',
    caseNextPage: 'صفحه بعد',
    caseOf: 'از',
    caseZoom: 'بزرگ‌نمایی',
    caseCloseLightbox: 'بستن تصویر',
  },
  en: {
    navWork: 'Work',
    navServices: 'Services',
    navProcess: 'Process',
    navAbout: 'About',
    navCta: "Let's collaborate",
    heroAvailable: 'Available for new projects',
    heroEyebrow: 'Graphic Design · Product · UI/UX',
    heroL1: 'UI/UX Designer',
    heroL2: '& Graphic Designer',
    heroLead:
      "Hello, I'm Behnam Golshahi—a Graphic, Product & UI/UX Designer with 5+ years of experience partnering with brands and product teams to create clear, thoughtful, and effective experiences.",
    heroCta1: 'Explore work',
    heroCta2: 'More about me',
    heroScroll: 'Scroll',
    marquee: [
      'UI/UX Design',
      'Product Design',
      'Brand Identity',
      'Logo Design',
      'Design Systems',
      'Web Graphics',
      'Cover Art',
    ],
    workEyebrow: 'Selected Work',
    workTitle: 'Featured Projects',
    workView: 'View',
    servicesEyebrow: 'Capabilities',
    servicesTitle: 'How I can help',
    servicesLead:
      'Blending thoughtful product strategy with sharp visual craft to build experiences that look refined and perform reliably.',
    processEyebrow: 'Workflow',
    processTitle: 'How we work together',
    aboutEyebrow: 'About Me',
    aboutTitle: 'Purposeful design with clarity and warmth',
    aboutText:
      "I'm Behnam Golshahi, a Graphic & UI/UX Designer based in Iran with over 5 years of experience shaping brand identities and digital products. I believe great design goes beyond aesthetics—it creates clear communication and solves real problems for both users and businesses.",
    aboutBadge: 'Based in Iran · Available remotely & on-site',
    aboutTools: 'Core Toolkit',
    contactEyebrow: 'Get in Touch',
    contactL1: 'Ready to collaborate on design projects',
    contactL2: '',
    contactLead:
      "Whether you're building a brand identity, refining a digital product, or launching something new, feel free to reach out directly via email, phone, or social links.",
    contactDirectLabel: 'Direct channels',
    contactSocialLabel: 'Socials & live launches',
    contactEmailLabel: 'Email',
    contactPhoneLabel: 'Phone',
    contactCopy: 'Copy email',
    contactCopyPhone: 'Copy phone',
    contactCopied: 'Email copied ✓',
    contactPhoneCopied: 'Phone number copied ✓',
    footerMade: 'Designed by Behnam Golshahi',
    footerLocal: 'Tehran time',
    caseRole: 'Role',
    caseClient: 'Client',
    caseYear: 'Year',
    caseServices: 'Services',
    caseChallenge: 'Challenge',
    caseSolution: 'Solution',
    casePrev: 'Previous project',
    caseNext: 'Next project',
    caseEndEyebrow: 'End of Selected Work',
    caseEndTitle: "Let's build your next project together",
    caseEndBtn: 'Contact & Collaborate',
    caseGallery: 'Project Gallery (Click any image to zoom)',
    caseCatalog: 'Interactive Case Study Catalog',
    caseLive: 'Visit live site',
    casePdf: 'Download PDF',
    casePrevPage: 'Previous',
    caseNextPage: 'Next',
    caseOf: 'of',
    caseZoom: 'Zoom',
    caseCloseLightbox: 'Close preview',
  },
} as const;
