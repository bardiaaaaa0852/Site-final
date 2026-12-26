import sneakerCgiImg from '../assets/images/portfolio_sneaker_cgi_1798305391636.jpg';
import perfumeFuturisticImg from '../assets/images/portfolio_perfume_futuristic_1798305393092.jpg';
import watchLuxuryImg from '../assets/images/portfolio_watch_luxury_1798305393080.jpg';
import carEnvironmentImg from '../assets/images/portfolio_car_environment_1798305393261.jpg';
import beverageCreativeImg from '../assets/images/portfolio_beverage_creative_1798305393696.jpg';
import motion3dImg from '../assets/images/portfolio_motion_3d_1798305393664.jpg';

export interface ServiceItem {
  id: string;
  index: string;
  titleEn: string;
  titleFa: string;
  description: string;
  focus: string;
  featured?: boolean;
  iconKey:
    | 'ai'
    | 'cgi'
    | 'motion'
    | 'video'
    | 'poster'
    | 'product'
    | 'social';
}

export type PortfolioCategoryId =
  | 'all'
  | 'cgi'
  | 'product'
  | 'automotive'
  | 'motion';

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: string;
}

export interface PortfolioProject {
  id: string;
  titleFa: string;
  titleEn: string;
  category: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  aspectLabel: string;
  summary: string;
  direction: {
    lighting: string;
    camera: string;
    material: string;
  };
  tags: string[];
  featured?: boolean;
}

export interface PromptOption {
  id: string;
  labelFa: string;
  promptFragment: string;
}

export const STUDIO_CONTACT = {
  email: 'bardiaaaaa0852@gmail.com',
  instagramHandle: '@daxo_studio',
  instagramUrl: 'https://www.instagram.com/daxo_studio/',
  purchaseSubject: 'DAXO Prompt Purchase Request',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-visual',
    index: '01',
    titleEn: 'AI Visual Production',
    titleFa: 'تولید تصویر با هوش مصنوعی',
    description:
      'خلق کانسپت‌های سینمایی، فضاهای خیال‌انگیز و تصاویر تبلیغاتی منحصربه‌فرد با ترکیب کارگردانی هنری و موتورهای نسل جدید هوش مصنوعی.',
    focus: 'کانسپت تبلیغاتی · کارگردانی بصری',
    featured: true,
    iconKey: 'ai',
  },
  {
    id: 'cgi-3d',
    index: '02',
    titleEn: '3D & CGI Advertising',
    titleFa: 'تبلیغات سه‌بعدی و CGI',
    description:
      'طراحی صحنه‌های فوق‌واقع‌گرایانه، متریال‌های فیزیکی دقیق و نورپردازی دراماتیک برای کمپین‌های بصری که در ذهن مخاطب ماندگار می‌شوند.',
    focus: 'رندر سینمایی · شبیه‌سازی نور',
    featured: true,
    iconKey: 'cgi',
  },
  {
    id: 'motion-graphics',
    index: '03',
    titleEn: 'Motion Graphics',
    titleFa: 'موشن گرافیک',
    description:
      'جان‌بخشی به هویت بصری برندها از طریق تایپوگرافی متحرک، فرم‌های هندسی سه‌بعدی و تدوین ریتمیک با استاندارد جهانی.',
    focus: 'موشن سه‌بعدی · تایپوگرافی متحرک',
    iconKey: 'motion',
  },
  {
    id: 'video-production',
    index: '04',
    titleEn: 'Video Production',
    titleFa: 'تولید ویدیو و تیزر',
    description:
      'ساخت تیزرهای معرفی محصول و ویدیوهای برند با نگاه سینمایی، رنگ‌پردازی دقیق و تمرکز بر روایت بصری قدرتمند.',
    focus: 'تیزر تبلیغاتی · اصلاح رنگ',
    iconKey: 'video',
  },
  {
    id: 'poster-design',
    index: '05',
    titleEn: 'Creative Poster Design',
    titleFa: 'طراحی پوستر خلاقانه',
    description:
      'پوسترهای کمپین و آثار گرافیکی پرانرژی با ترکیب‌بندی جسورانه، بافت‌های مدرن و هویت بصری متمایز.',
    focus: 'کمپین چاپی و دیجیتال · کانسپت‌آرت',
    iconKey: 'poster',
  },
  {
    id: 'product-visualization',
    index: '06',
    titleEn: 'Product Visualization',
    titleFa: 'بصری‌سازی محصول',
    description:
      'نمایش دقیق جزئیات صنعتی، انعکاس شیشه و فلز و معرفی محصول در بهترین زاویه نور پیش از ورود به بازار.',
    focus: 'رندر محصول · جزئیات ماکرو',
    iconKey: 'product',
  },
  {
    id: 'social-content',
    index: '07',
    titleEn: 'Social Media Content',
    titleFa: 'تولید محتوای شبکه‌های اجتماعی',
    description:
      'خلق ریلزها، استوری‌ها و فریم‌های چشم‌گیر با هویت یکپارچه تا حضور برند در شبکه‌های اجتماعی متفاوت و حرفه‌ای دیده شود.',
    focus: 'ریلز سینمایی · هویت بصری پیج',
    iconKey: 'social',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'all', label: 'همه پروژه‌ها' },
  { id: 'cgi', label: 'CGI & 3D' },
  { id: 'product', label: 'تبلیغات محصول' },
  { id: 'automotive', label: 'خودرو و فضا' },
  { id: 'motion', label: 'موشن گرافیک' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'sneaker-cgi',
    titleFa: 'تبلیغ CGI کفش اسپرت پریمیوم',
    titleEn: 'Premium Sneaker CGI Concept',
    category: 'cgi',
    categoryLabel: 'CGI & 3D',
    image: sneakerCgiImg,
    alt: 'طرح مفهومی تبلیغ سه‌بعدی کفش مشکی مات با جزئیات نارنجی در فضای تاریک استودیویی',
    aspectLabel: 'پروژه مفهومی',
    summary:
      'مطالعه بصری برای نمایش بافت مش فنی و فیبر کربن کفش اسپرت در حالت معلق. تمرکز اصلی روی لبه‌های نور نارنجی گرم و ذرات معلق برای ایجاد حس انرژی و حرکت است.',
    direction: {
      lighting: 'نور ریم نارنجی حجمی در برابر پس‌زمینه ابسیدین',
      camera: 'لنز ۸۵ میلی‌متری تبلیغاتی با عمق میدان کم',
      material: 'مش فنی، فیبر کربن و لاستیک مات با کنتراست بالا',
    },
    tags: ['تبلیغ CGI', 'نورپردازی استودیویی', 'شبیه‌سازی ذرات'],
    featured: true,
  },
  {
    id: 'perfume-futuristic',
    titleFa: 'تبلیغ عطر آینده‌نگر',
    titleEn: 'Futuristic Perfume Concept',
    category: 'product',
    categoryLabel: 'تبلیغات محصول',
    image: perfumeFuturisticImg,
    alt: 'طرح مفهومی بطری عطر شیشه‌ای دودی با هسته نورانی کهربایی روی سنگ بازالت',
    aspectLabel: 'پروژه مفهومی',
    summary:
      'کانسپت تبلیغاتی برای عطر لوکس با تمرکز بر شکست نور در شیشه دودی و درخشش درونی مایع کهربایی روی پایه سنگی بازالت تیره و منشورهای هندسی.',
    direction: {
      lighting: 'پرتو نور حجمی گرم و انعکاس‌های کاستیک روی سنگ',
      camera: 'زاویه هم‌سطح چشم با پرسپکتیو معماری متقارن',
      material: 'شیشه ضخیم دودی، درپوش فلزی آنودایز مشکی و سنگ خام',
    },
    tags: ['بصری‌سازی محصول', 'کاستیک شیشه', 'کارگردانی نور'],
  },
  {
    id: 'watch-luxury',
    titleFa: 'تجسم تبلیغاتی ساعت لوکس',
    titleEn: 'Luxury Watch Commercial Visual',
    category: 'product',
    categoryLabel: 'تبلیغات محصول',
    image: watchLuxuryImg,
    alt: 'نمای ماکرو مفهومی از ساعت مکانیکی اسکلتون تیتانیوم مشکی با جزئیات نارنجی',
    aspectLabel: 'پروژه مفهومی',
    summary:
      'تمرین ماکرو در نمایش ظرافت چرخ‌دنده‌های نمایان و تیتانیوم برس‌خورده مشکی با تأکیدهای یاقوت نارنجی. این پروژه مفهومی برای نشان دادن توان نمایش جزئیات صنعتی طراحی شده است.',
    direction: {
      lighting: 'سافت‌باکس جهت‌دار استودیویی روی سطح فلز برس‌خورده',
      camera: 'نمای ماکرو دقیق با وضوح بالا روی موتور ساعت',
      material: 'تیتانیوم تیره برس‌خورده، شیشه یاقوتی و اکسان نارنجی',
    },
    tags: ['رندر ماکرو', 'متریال فلزی', 'تبلیغات لوکس'],
  },
  {
    id: 'car-environment',
    titleFa: 'فضاسازی سینمایی خودروی آینده‌نگر',
    titleEn: 'Cinematic Futuristic Car Environment',
    category: 'automotive',
    categoryLabel: 'خودرو و فضا',
    image: carEnvironmentImg,
    alt: 'رندر مفهومی خودروی اسپرت آینده‌نگر مشکی مات در تونل بتنی با انعکاس نور نارنجی',
    aspectLabel: 'پروژه مفهومی',
    summary:
      'طراحی اتمسفر معماری بروتالیستی برای معرفی مفهومی یک هایپرکار مشکی مات. تضاد میان بتن سرد، کف خیس و نوارهای نوری نارنجی، حس سرعت و وقار سینمایی می‌آفریند.',
    direction: {
      lighting: 'خطوط نوری سقفی گرم و انعکاس کامل روی کف خیس',
      camera: 'لنز واید آنامورفیک با قاب‌بندی سینمایی کم‌ارتفاع',
      material: 'بدنه کربن مشکی مات، بتن خام و سنگ بازالت مرطوب',
    },
    tags: ['طراحی محیط', 'تبلیغات خودرو', 'نورپردازی سینمایی'],
    featured: true,
  },
  {
    id: 'beverage-creative',
    titleFa: 'تبلیغ خلاقانه نوشیدنی',
    titleEn: 'Creative Beverage Advertising',
    category: 'cgi',
    categoryLabel: 'CGI & 3D',
    image: beverageCreativeImg,
    alt: 'طرح مفهومی قوطی نوشیدنی مشکی مات در میان پاشش مایع کهربایی و قطعات یخ معلق',
    aspectLabel: 'پروژه مفهومی',
    summary:
      'انجماد لحظه برخورد و پاشش سیالات با نور پس‌زمینه گرم برای جان بخشیدن به قطرات روی قوطی آلومینیومی مات و تکه‌های شفاف یخ.',
    direction: {
      lighting: 'نور پس‌زمینه نارنجی شفاف برای درخشش قطرات مایع',
      camera: 'شاتر پرسرعت مفهومی با تمرکز روی بافت شبنم سطح',
      material: 'آلومینیوم مات مرطوب، مایع گازدار کهربایی و یخ شفاف',
    },
    tags: ['شبیه‌سازی مایع', 'عکاسی تبلیغاتی CGI', 'کنترل نور'],
  },
  {
    id: 'motion-3d',
    titleFa: 'پروژه موشن گرافیک سه‌بعدی',
    titleEn: '3D Motion Graphics Concept',
    category: 'motion',
    categoryLabel: 'موشن گرافیک',
    image: motion3dImg,
    alt: 'فریم مفهومی موشن گرافیک سه‌بعدی با حلقه‌های مشکی ابسیدین و روبان‌های شیشه‌ای نارنجی',
    aspectLabel: 'پروژه مفهومی',
    summary:
      'یک فریم کلیدی از مجموعه حرکتی سه‌بعدی مبتنی بر تقابل وزن فلز تیره و سیالیت روبان‌های شیشه‌ای نارنجی در فضای بی‌وزنی استودیو.',
    direction: {
      lighting: 'نور حاشیه‌ای گرم با بوکه نرم ذرات در عمق فضا',
      camera: 'حرکت آهسته مداری در فضای تاریک با عمق میدان لایه‌ای',
      material: 'ابسیدین مات، تیغه تیتانیوم و شیشه کهربایی نیمه‌شفاف',
    },
    tags: ['موشن سه‌بعدی', 'فرم‌های انتزاعی', 'هویت بصری'],
  },
];

export const PROMPT_STYLES: PromptOption[] = [
  {
    id: 'cinematic',
    labelFa: 'سینمایی',
    promptFragment: 'ultra-cinematic commercial photography, high contrast filmic grading',
  },
  {
    id: 'cgi',
    labelFa: 'رندر CGI',
    promptFragment: 'photorealistic 3D CGI octane render, studio-grade PBR materials',
  },
  {
    id: 'editorial',
    labelFa: 'ادیتوریال',
    promptFragment: 'high-fashion avant-garde editorial frame, minimalist luxury composition',
  },
  {
    id: 'macro',
    labelFa: 'ماکرو لوکس',
    promptFragment: 'precision luxury macro product shot, crisp micro-texture detail',
  },
];

export const PROMPT_LENSES: PromptOption[] = [
  {
    id: '85mm',
    labelFa: '85mm f/1.4',
    promptFragment: '85mm prime lens at f/1.4, shallow depth of field',
  },
  {
    id: '35mm',
    labelFa: '35mm Anamorphic',
    promptFragment: '35mm anamorphic cinema lens, subtle atmospheric perspective',
  },
  {
    id: '100mm',
    labelFa: '100mm Macro',
    promptFragment: '100mm macro commercial lens, razor-sharp focal plane',
  },
];

export const PROMPT_LIGHTING: PromptOption[] = [
  {
    id: 'orange-rim',
    labelFa: 'ریم نارنجی',
    promptFragment: 'dramatic warm orange volumetric rim light on deep matte obsidian',
  },
  {
    id: 'softbox',
    labelFa: 'سافت‌باکس تاریک',
    promptFragment: 'sculptural dark studio softbox key light with controlled reflections',
  },
  {
    id: 'caustic',
    labelFa: 'نور حجمی و کاستیک',
    promptFragment: 'warm amber volumetric beam casting crisp glass caustics through haze',
  },
];

export const PROMPT_COMPOSITIONS: PromptOption[] = [
  {
    id: 'floating',
    labelFa: 'سوژه معلق',
    promptFragment: 'dynamic zero-gravity hero angle, floating dust embers',
  },
  {
    id: 'monolith',
    labelFa: 'پایه سنگی',
    promptFragment: 'minimalist basalt stone plinth, balanced rule-of-thirds framing',
  },
  {
    id: 'low-angle',
    labelFa: 'زاویه پایین',
    promptFragment: 'bold low-angle heroic perspective, clean negative space',
  },
];

export const DAXO_PROMPT_FEATURES = [
  {
    title: 'ساخت هوشمند پرامپت',
    detail: 'ساختاردهی دقیق ایده خام شما به دستورهای شفاف و حرفه‌ای تولید تصویر.',
  },
  {
    title: 'سبک‌های خلاقانه متنوع',
    detail: 'انتخاب سریع میان سبک‌های سینمایی، رندر سه‌بعدی CGI، ادیتوریال و ماکرو تبلیغاتی.',
  },
  {
    title: 'تنظیمات دوربین و لنز',
    detail: 'کنترل فاصله کانونی، عمق میدان و حس پرسپکتیو دقیق متناسب با نوع سوژه.',
  },
  {
    title: 'کنترل نورپردازی و ترکیب‌بندی',
    detail: 'مدیریت نور ریم، سافت‌باکس استودیویی، نور حجمی و زاویه قاب‌بندی سوژه.',
  },
  {
    title: 'خروجی بصری استاندارد',
    detail: 'تولید متن آماده و بهینه برای موتورهای مدرن تولید تصویر بدون ابهام و شلوغی.',
  },
  {
    title: 'رابط کاربری ساده و روان',
    detail: 'طراحی تمیز و قابل استفاده روی گوشی‌های اندروید برای سرعت عمل در ایده‌پردازی.',
  },
];
