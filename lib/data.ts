/* ─────────────────────────────────────────────
   داده‌های فروشگاه فرش دستباف «ایران‌زمین»
   Iran Zamin Carpet — نسخه ۱
────────────────────────────────────────────── */

import { withBase } from "@/lib/utils";

export type Category = {
  id: string;
  name: string;
  image: string;
  count: number;
};

export type ProductColor = { name: string; hex: string };

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
  rating: number;
  desc: string;                       /* توضیح کوتاه محصول */
  material: string;                   /* جنس پرز و تار و پود */
  knot: string;                       /* رج‌شمار بافت */
  dims: string;                       /* ابعاد */
  colors: ProductColor[];             /* رنگ‌های موجود */
};

export type Article = {
  id: string;
  title: string;
  image: string;
  minutes: number;
  excerpt: string;
  category: string;
  slug?: string;                      /* نشانی اینترنتی مقاله */
  metaDesc?: string;                  /* توضیح متا برای سئو */
  keywords?: string[];                /* کلمات کلیدی هدف */
  published?: boolean;                /* وضعیت انتشار */
  date?: string;                      /* تاریخ انتشار */
};

/* ── دسته‌بندی‌ها (گرید ۸ ستونی در لپ‌تاپ) ── */
export const categories: Category[] = [
  { id: "tabriz",  name: "فرش تبریز",    image: withBase("/images/cat-tabriz.jpg"),  count: 18 },
  { id: "kashan",  name: "فرش کاشان",    image: withBase("/images/cat-kashan.jpg"),  count: 14 },
  { id: "nain",    name: "فرش نائین",    image: withBase("/images/cat-nain.jpg"),    count: 11 },
  { id: "qom",     name: "فرش قم ابریشم", image: withBase("/images/cat-qom.jpg"),     count: 9 },
  { id: "isfahan", name: "فرش اصفهان",   image: withBase("/images/cat-isfahan.jpg"), count: 12 },
  { id: "kerman",  name: "فرش کرمان",    image: withBase("/images/cat-kerman.jpg"),  count: 10 },
  { id: "kilim",   name: "گلیم و جاجیم",  image: withBase("/images/cat-kilim.jpg"),   count: 16 },
  { id: "tableau", name: "تابلوفرش",     image: withBase("/images/cat-tableau.jpg"), count: 7 },
];

export const categoryName = (id: string) =>
  categories.find((c) => c.id === id)?.name ?? id;

/* ── محصولات ── */
export const products: Product[] = [
  {
    id: "p1", name: "فرش دستباف تبریز «شاه‌عباسی»", category: "tabriz", price: 48_500_000,
    image: withBase("/images/p-tabriz.jpg"), tag: "پرفروش", rating: 4.9,
    desc: "فرش دستباف تبریز با نقش کلاسیک شاه‌عباسی و زمینه لاکی؛ بافتی ظریف از کارگاه‌های تبریز با کرک مرغوب و گلابتون ابریشم. حاشیه سرمه‌ای آن، ترنج شاه‌عباسی را چشمگیرتر نشان می‌دهد.",
    material: "کرک مرغوب + گلابتون ابریشم",
    knot: "۵۰ رج",
    dims: "۲۰۰ × ۳۰۰ سانتی‌متر",
    colors: [
      { name: "لاکی", hex: "#6e1a26" },
      { name: "سرمه‌ای", hex: "#2e3a52" },
      { name: "کرم", hex: "#e2d5b8" },
    ],
  },
  {
    id: "p2", name: "فرش دستباف کاشان «ترنج سرخ»", category: "kashan", price: 52_000_000,
    image: withBase("/images/p-kashan.jpg"), tag: "جدید", rating: 4.8,
    desc: "فرش کاشان با ترنج مرکزی سرخ و رنگ‌رزی گیاهی با روناس؛ پشمی نرم و بافت متراکم که رنگش با گذر سال‌ها عمیق‌تر و زیباتر می‌شود. انتخابی همیشگی برای سفره‌ی خانه.",
    material: "پشم دستریس + تار و پود ابریشم",
    knot: "۴۵ رج",
    dims: "۲۰۰ × ۳۰۰ سانتی‌متر",
    colors: [
      { name: "لاکی روناسی", hex: "#8c2a35" },
      { name: "کرم", hex: "#e2d5b8" },
    ],
  },
  {
    id: "p3", name: "فرش دستباف نائین «لچک‌ترنج»", category: "nain", price: 63_000_000,
    image: withBase("/images/p-nain.jpg"), rating: 4.9,
    desc: "فرش نائین با زمینه کرم شنی و نقش لچک‌ترنج آبی سرمه‌ای؛ ترکیب ظریف کرک و ابریشم که درخشش آن زیر نور کم هم دیده می‌شود. سبکِ آرام و رسمی برای نشیمن‌های روشن.",
    material: "کرک + ابریشم طبیعی",
    knot: "۶ لا",
    dims: "۱۵۰ × ۲۰۰ سانتی‌متر",
    colors: [
      { name: "کرم شنی", hex: "#e2d5b8" },
      { name: "سرمه‌ای", hex: "#2e3a52" },
    ],
  },
  {
    id: "p4", name: "فرش ابریشم قم «گل و مرغ»", category: "qom", price: 89_000_000,
    image: withBase("/images/p-qom.jpg"), tag: "ابریشم طبیعی", rating: 5,
    desc: "فرش تمام‌ابریشم قم با نقش گل‌ومرغ و رج‌شمار بالا؛ پارچه‌ای چنان ظریف که مثل تابلوی نقاشی‌شده است. درخشش ابریشم طبیعی از هر زاویه رنگی متفاوت می‌سازد.",
    material: "صددرصد ابریشم طبیعی",
    knot: "۶۵ رج",
    dims: "۱۰۰ × ۱۵۰ سانتی‌متر",
    colors: [
      { name: "فیروزه‌ای", hex: "#3a8f8c" },
      { name: "لاکی", hex: "#6e1a26" },
      { name: "عاجی", hex: "#efe6d2" },
    ],
  },
  {
    id: "p5", name: "فرش دستباف اصفهان «گل‌فرنگ»", category: "isfahan", price: 75_500_000,
    image: withBase("/images/p-isfahan.jpg"), tag: "ممتاز", rating: 4.9,
    desc: "فرش اصفهان با نقش گل‌فرنگ و پیچک‌های ظریف؛ بافت کارگاه‌های دوباره‌جین با کرک گوسفند و ابریشم در گل‌برجسته‌ها. قطعه‌ای از هنر صفوی برای خانه‌ی امروز.",
    material: "کرک گوسفند + ابریشم",
    knot: "۵۵ رج",
    dims: "۲۰۰ × ۳۰۰ سانتی‌متر",
    colors: [
      { name: "زرشکی", hex: "#6e1a26" },
      { name: "کرم", hex: "#e2d5b8" },
    ],
  },
  {
    id: "p6", name: "فرش دستباف کرمان سیرجان", category: "kerman", price: 41_200_000,
    image: withBase("/images/p-kerman.jpg"), rating: 4.7,
    desc: "فرش کرمان-سیرجان با نقش ترنج‌دار و پشم لطیف استان؛ بافتی مقاوم و انعطاف‌پذیر که برای فضاهای پرمصرف مثل اتاق نشیمن ایده‌آل است.",
    material: "پشم دستریس",
    knot: "۳۵ رج",
    dims: "۲۰۰ × ۳۰۰ سانتی‌متر",
    colors: [
      { name: "لاکی", hex: "#6e1a26" },
      { name: "ذغالی", hex: "#33312c" },
    ],
  },
  {
    id: "p7", name: "فرش دستباف هریس «ترنج بزرگ»", category: "tabriz", price: 45_000_000,
    image: withBase("/images/p-heriz.jpg"), tag: "جدید", rating: 4.8,
    desc: "فرش هریس با ترنج بزرگ و رنگ‌های دیرپا؛ بافت روستایی منطقه‌ی هریس که به لطف پشم مرغوب، دهه‌ها زیر پا ماندگار می‌شود. نقش‌های گرافیکی و پرانرژی.",
    material: "پشم دستریس مرغوب",
    knot: "۳۰ رج",
    dims: "۲۵۰ × ۳۵۰ سانتی‌متر",
    colors: [
      { name: "لاکی آجری", hex: "#8c3a2a" },
      { name: "سرمه‌ای", hex: "#2e3a52" },
    ],
  },
  {
    id: "p8", name: "گلیم دستباف شهرضا «ترمه»", category: "kilim", price: 19_500_000,
    image: withBase("/images/p-kilim.jpg"), tag: "پرفروش", rating: 4.8,
    desc: "گلیم دستباف شهرضا با نقش ترمه و راه‌راه‌های سنتی؛ سبک و قابل شست‌وشو در خانه، مناسب پشت مبل، اتاق کار و فضاهای امروزی با روح ایرانی.",
    material: "پشم و پنبه",
    knot: "بافت تخت",
    dims: "۱۵۰ × ۲۰۰ سانتی‌متر",
    colors: [
      { name: "زرشکی", hex: "#6e1a26" },
      { name: "کرم", hex: "#e2d5b8" },
    ],
  },
  {
    id: "p9", name: "تابلوفرش دستباف «منظر تاریخی»", category: "tableau", price: 33_000_000,
    image: withBase("/images/p-tableau.jpg"), tag: "اثر هنری", rating: 4.9,
    desc: "تابلوفرش دستباف با تصویر بنای تاریخی و قاب چوبی منبت؛ هدیه‌ای ماندگار برای دیوار خانه یا دفتر کار. بافت ابریشمی با جزئیات دورنگ‌رفتنی.",
    material: "ابریشم + قاب چوب منبت",
    knot: "۶۰ رج",
    dims: "۷۰ × ۱۰۰ سانتی‌متر",
    colors: [
      { name: "چوب عسلی", hex: "#8a5a2b" },
      { name: "لاکی", hex: "#6e1a26" },
    ],
  },
  {
    id: "p10", name: "فرش دستباف کاشان «افشان»", category: "kashan", price: 38_900_000,
    image: withBase("/images/p-kashan2.jpg"), rating: 4.7,
    desc: "فرش کاشان با نقش افشانِ گل‌های ریز و زمینه کرم؛ ظاهری روشن و شاد برای اتاق‌های کم‌نور. پشم نرم و بافت یکدست، حس لطیفی زیر پا می‌سازد.",
    material: "پشم دستریس + تار و پود ابریشم",
    knot: "۴۰ رج",
    dims: "۱۵۰ × ۲۰۰ سانتی‌متر",
    colors: [
      { name: "کرم", hex: "#e2d5b8" },
      { name: "لاکی", hex: "#6e1a26" },
    ],
  },
];

export const featuredIds = ["p1", "p2", "p3", "p4"];

/* ── سفارش‌های نمونه برای پنل مدیریت و حساب کاربری ── */
export type Order = {
  id: string;
  customer: string;
  phone: string;
  items: { name: string; qty: number }[];
  total: number;
  status: "در انتظار تایید" | "در حال ارسال" | "تحویل شده";
  date: string;
};

export const sampleOrders: Order[] = [
  {
    id: "FR-1042",
    customer: "سارا محمدی",
    phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
    items: [{ name: "فرش دستباف تبریز «شاه‌عباسی»", qty: 1 }, { name: "گلیم دستباف شهرضا «ترمه»", qty: 1 }],
    total: 68_000_000,
    status: "در حال ارسال",
    date: "۱۴۰۴/۱۰/۱۲",
  },
  {
    id: "FR-1041",
    customer: "امیر رضایی",
    phone: "۰۹۳۵ ۱۱۲ ۸۸۷۶",
    items: [{ name: "فرش ابریشم قم «گل و مرغ»", qty: 1 }],
    total: 89_000_000,
    status: "در انتظار تایید",
    date: "۱۴۰۴/۱۰/۰۹",
  },
  {
    id: "FR-1040",
    customer: "نگار کریمی",
    phone: "۰۹۰۱ ۵۵۵ ۳۳۲۱",
    items: [{ name: "گلیم دستباف شهرضا «ترمه»", qty: 2 }],
    total: 39_000_000,
    status: "تحویل شده",
    date: "۱۴۰۴/۱۰/۰۲",
  },
  {
    id: "FR-1039",
    customer: "حسین احمدی",
    phone: "۰۹۱۹ ۷۴۴ ۲۰۵۸",
    items: [{ name: "فرش دستباف اصفهان «گل‌فرنگ»", qty: 1 }],
    total: 75_500_000,
    status: "تحویل شده",
    date: "۱۴۰۴/۰۹/۲۸",
  },
];

/* ── مجله فرش و هنر ایرانی ── */
export const articles: Article[] = [
  {
    id: "a1", title: "ویژگی‌های فرش دستباف؛ هنری که عمر می‌کند", image: withBase("/images/blog-1.jpg"),
    minutes: 7, category: "شناخت فرش",
    excerpt: "از دوام چندنسلی تا رنگ‌های گیاهی؛ چرا فرش دستباف یک سرمایه‌گذاری واقعی است؟",
    slug: "carpet-features", keywords: ["فرش دستباف", "ویژگی فرش ایرانی", "دوام فرش"],
    metaDesc: "آشنایی با ویژگی‌های فرش دستباف ایرانی؛ از دوام و ماندگاری تا رنگ‌های طبیعی، ابریشم و کرک و فن رنگرزی سنتی.",
    published: true, date: "۱۴۰۴/۱۰/۰۸",
  },
  {
    id: "a2", title: "راهنمای نگه‌داری و شست‌وشوی فرش دستباف", image: withBase("/images/blog-2.jpg"),
    minutes: 6, category: "راهنمای نگه‌داری",
    excerpt: "با چند عادت ساده، فرش شما دهه‌ها تازه می‌ماند؛ از چرخاندن تا شست‌وشوی درست.",
    slug: "carpet-care", keywords: ["شست‌وشوی فرش", "نگه‌داری فرش دستباف"],
    metaDesc: "راهنمای عملی نگه‌داری از فرش دستباف؛ چرخش سالانه، خواب‌اندن زیر نور، برس‌زدن و شست‌وشوی اصولی.",
    published: true, date: "۱۴۰۴/۱۰/۰۱",
  },
  {
    id: "a3", title: "رنگ‌های گیاهی؛ راز جاودانگی رنگ فرش ایرانی", image: withBase("/images/blog-3.jpg"),
    minutes: 5, category: "رنگ و رنگرزی",
    excerpt: "روناس، اسپرک و نیل؛ چطور از طبیعت، رنگ‌هایی جاودانه ساخته می‌شود.",
    slug: "natural-dyes", keywords: ["رنگرزی گیاهی", "روناس", "رنگ فرش"],
    metaDesc: "آشنایی با رنگرزی سنتی فرش با روناس، اسپرک، نیل و پوست گردو و تفاوت آن با رنگ‌های شیمیایی.",
    published: true, date: "۱۴۰۴/۰۹/۲۲",
  },
  {
    id: "a4", title: "تشخیص فرش دستباف از ماشینی؛ ۶ نشانه ساده", image: withBase("/images/blog-4.jpg"),
    minutes: 8, category: "راهنمای خرید",
    excerpt: "پشت فرش، گره‌ها و حاشیه‌ها؛ نشانه‌هایی که اصالت را لو می‌دهند.",
    slug: "handmade-vs-machine", keywords: ["فرش دستباف", "فرش ماشینی", "تشخیص اصالت فرش"],
    metaDesc: "شش نشانه‌ی ساده برای تشخیص فرش دستباف از ماشینی؛ از ظاهر پشت فرش تا نقش‌های نامتقارن.",
    published: true, date: "۱۴۰۴/۰۹/۱۵",
  },
  {
    id: "a5", title: "نقش‌های بومی؛ زبان پنهان فرش ایران", image: withBase("/images/blog-5.jpg"),
    minutes: 6, category: "فرهنگ و هنر",
    excerpt: "هر ترنج و بته‌جقه‌ای یک قصه دارد؛ از نمادهای عشایری تا نقش‌های شهری.",
    slug: "carpet-motifs", keywords: ["نقش فرش", "بته جقه", "نقش‌های بومی"],
    metaDesc: "سفر در دنیای نقش‌های فرش ایرانی؛ معنی ترنج، بته‌جقه، اسلیمی و نقش‌های عشایری در هنر بافت.",
    published: true, date: "۱۴۰۴/۰۹/۱۰",
  },
  {
    id: "a6", title: "فرش تبریز؛ پایتخت بافتِ جهان", image: withBase("/images/blog-6.jpg"),
    minutes: 7, category: "معرفی شهرها",
    excerpt: "چرا تبریز برای سال‌ها میزبان نمایشگاه جهانی فرش بوده است؟",
    slug: "tabriz-city", keywords: ["فرش تبریز", "شهر فرش", "بازار تبریز"],
    metaDesc: "تاریخ فرش بافی تبریز؛ از بازار تاریخی و کارگاه‌های تبریز تا ثبت جهانی این شهر به‌عنوان شهر جهانی فرش دستباف.",
    published: false, date: "۱۴۰۴/۰۹/۰۵",
  },
];

/* ── خدمات فروشگاه ── */
export const services = [
  { id: "consult", icon: "headset",  title: "مشاوره تخصصی",        desc: "انتخاب فرش متناسب با فضای شما" },
  { id: "shipping", icon: "truck",   title: "ارسال سراسری",       desc: "به همه‌ی شهرها، با بسته‌بندی ایمن" },
  { id: "quality",  icon: "shield",  title: "ضمانت اصالت کالا",    desc: "فرش دستباف اصل با فاکتور رسمی" },
  { id: "return",   icon: "calendar",title: "۷ روز ضمانت بازگشت",  desc: "با خیال راحت خرید کنید" },
] as const;

/* ── آمار ── */
export const stats = [
  { id: "sold",   label: "فرش دستباف فروخته‌شده", value: 8600, suffix: "+" },
  { id: "happy",  label: "رضایت مشتریان",        value: 97,   suffix: "٪" },
  { id: "design", label: "طرح بومی و اصیل",      value: 120,  suffix: "+" },
  { id: "years",  label: "سال تجربه بافندگی",    value: 40,   suffix: "" },
];

/* ── اسلایدهای بنر «مجموعه‌ی ویژه» (شروع سایت) ── */
export const heroSlides = [
  {
    id: "s1",
    badge: "مجموعه‌ی ویژه",
    titleA: "فرش دستباف تبریز",
    titleB: "هنر ماندگار ایرانی",
    desc: "ترکیبی از نقش‌های اصیل، درخشش ابریشم و رنگ‌های گیاهی برای خانه‌ی شما",
    cta: "مشاهده محصولات",
    href: "/products",
    image: withBase("/images/hero-1.jpg"),
  },
  {
    id: "s2",
    badge: "کالکشن ابریشم",
    titleA: "ظرافت ابریشم قم",
    titleB: "درخششی که تمام نمی‌شود",
    desc: "فرش‌های تمام‌ابریشم با رج‌شمار بالا؛ انتخابی لوکس برای سفره‌ی خانه",
    cta: "مشاهده کالکشن",
    href: "/products",
    image: withBase("/images/hero-2.jpg"),
  },
  {
    id: "s3",
    badge: "سبک سنتی",
    titleA: "نقش‌های کاشان",
    titleB: "ترنجِ سرخ، سفره‌ی گرم",
    desc: "طرح‌های کلاسیک با رنگ روناس و پشم طبیعی برای نشیمن‌های گرم",
    cta: "مشاهده محصولات",
    href: "/products",
    image: withBase("/images/hero-3.jpg"),
  },
];

/* ── ویژگی‌های فرش دستباف (صفحه درباره ما) ── */
export const carpetFeatures = [
  {
    id: "durability",
    icon: "shield",
    title: "دوام و ماندگاری",
    desc: "با بافت متراکم و گره‌های محکم، فرش دستباف با مراقبتی درست چندنسلی می‌ماند و از پدربزرگ به نوه‌ها می‌رسد.",
  },
  {
    id: "dyes",
    icon: "droplet",
    title: "رنگ‌های طبیعی و گیاهی",
    desc: "رنگ روناس، اسپرک و نیل با ثبات بالا؛ رنگی که در برابر نور و شست‌وشو، کم‌رنگ نمی‌شود و کهن‌سالی‌اش زیباست.",
  },
  {
    id: "silk",
    icon: "silk",
    title: "ابریشم و کرک مرغوب",
    desc: "پرزهای ابریشم و کرک گوسفند کوهستان، لطیفی و درخششی می‌سازند که فرش ماشینی هرگز به آن نمی‌رسد.",
  },
  {
    id: "art",
    icon: "art",
    title: "فن رنگرزی و نقش سنتی",
    desc: "هر نقش، امضای یک منطقه است؛ از ترنج کاشان تا لچک‌ترنج نائین، قصه‌ای که با پشم و ابریشم بافته می‌شود.",
  },
] as const;
