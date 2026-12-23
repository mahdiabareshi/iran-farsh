/* ─────────────────────────────────────────────
   داده‌های نمایشی پنل مدیریت فرش ایران‌زمین
   (کاربران، آمار سایت، آمار سئو و تنظیمات سئو)
────────────────────────────────────────────── */

import { withBase } from "@/lib/utils";

/* ── کاربران نمونه فروشگاه ── */
export type AdminUser = {
  id: string;
  name: string;
  phone: string;
  email: string;
  joined: string;      /* تاریخ عضویت */
  orders: number;      /* تعداد سفارش */
  spent: number;       /* مجموع خرید (تومان) */
  blocked: boolean;
};

export const sampleUsers: AdminUser[] = [
  { id: "u1", name: "سارا محمدی",   phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹", email: "sara@example.com",  joined: "۱۴۰۴/۰۸/۱۲", orders: 4, spent: 214_500_000, blocked: false },
  { id: "u2", name: "امیر رضایی",    phone: "۰۹۳۵ ۱۱۲ ۸۸۷۶", email: "amir@example.com",  joined: "۱۴۰۴/۰۹/۰۳", orders: 2, spent: 96_400_000,  blocked: false },
  { id: "u3", name: "نگار کریمی",    phone: "۰۹۰۱ ۵۵۵ ۳۳۲۱", email: "negar@example.com", joined: "۱۴۰۴/۰۶/۲۷", orders: 6, spent: 342_800_000, blocked: false },
  { id: "u4", name: "حسین احمدی",    phone: "۰۹۱۹ ۷۴۴ ۲۰۵۸", email: "hossein@example.com", joined: "۱۴۰۴/۰۵/۱۹", orders: 1, spent: 118_000_000, blocked: false },
  { id: "u5", name: "مریم صادقی",    phone: "۰۹۱۳ ۸۲۲ ۴۱۹۶", email: "maryam@example.com", joined: "۱۴۰۴/۰۷/۳۰", orders: 3, spent: 87_900_000,  blocked: false },
  { id: "u6", name: "علی کاظمی",     phone: "۰۹۲۱ ۶۱۷ ۷۳۴۰", email: "ali@example.com",   joined: "۱۴۰۴/۱۰/۰۲", orders: 0, spent: 0,            blocked: false },
  { id: "u7", name: "شیرین مرادی",   phone: "۰۹۳۸ ۹۹۰ ۱۲۴۵", email: "shirin@example.com", joined: "۱۴۰۴/۰۴/۱۱", orders: 2, spent: 63_200_000,  blocked: true },
  { id: "u8", name: "رضا نیک‌پور",    phone: "۰۹۱۷ ۴۵۳ ۸۸۱۲", email: "reza@example.com",  joined: "۱۴۰۴/۱۰/۱۵", orders: 1, spent: 14_200_000,  blocked: false },
];

/* ── آمار بازدید ۷ روز اخیر ── */
export const weeklyVisits = [
  { day: "شنبه",    visits: 820 },
  { day: "یکشنبه",  visits: 640 },
  { day: "دوشنبه",  visits: 700 },
  { day: "سه‌شنبه", visits: 910 },
  { day: "چهارشنبه", visits: 860 },
  { day: "پنجشنبه", visits: 1180 },
  { day: "جمعه",    visits: 690 },
];

/* ── فروش هفتگی (میلیون تومان) ── */
export const weeklySales = [
  { day: "شنبه",    sales: 180 },
  { day: "یکشنبه",  sales: 96 },
  { day: "دوشنبه",  sales: 240 },
  { day: "سه‌شنبه", sales: 320 },
  { day: "چهارشنبه", sales: 210 },
  { day: "پنجشنبه", sales: 480 },
  { day: "جمعه",    sales: 150 },
];

/* ── منابع ورودی ترافیک ── */
export const trafficSources = [
  { label: "جست‌وجوی گوگل", value: 46, color: "#7a1f2b" },
  { label: "اینستاگرام",     value: 24, color: "#4d1019" },
  { label: "ورود مستقیم",    value: 18, color: "#bd9455" },
  { label: "لینک‌های خارجی", value: 12, color: "#8a7a5e" },
];

/* ── پر‌بازدیدترین صفحات ── */
export const topPages = [
  { path: "/ (خانه)",     share: 48 },
  { path: "/products",    share: 32 },
  { path: "/about",       share: 11 },
  { path: "/blog",        share: 9 },
];

/* ── روند سئو ۱۴ روز اخیر (نمایش و کلیک از گوگل) ── */
export const seoTrend = [
  { day: "۱", impressions: 4200, clicks: 190 },
  { day: "۲", impressions: 4800, clicks: 230 },
  { day: "۳", impressions: 5100, clicks: 210 },
  { day: "۴", impressions: 4600, clicks: 250 },
  { day: "۵", impressions: 5800, clicks: 310 },
  { day: "۶", impressions: 6300, clicks: 340 },
  { day: "۷", impressions: 5900, clicks: 300 },
  { day: "۸", impressions: 6400, clicks: 360 },
  { day: "۹", impressions: 7100, clicks: 390 },
  { day: "۱۰", impressions: 6800, clicks: 370 },
  { day: "۱۱", impressions: 7400, clicks: 420 },
  { day: "۱۲", impressions: 7900, clicks: 450 },
  { day: "۱۳", impressions: 8200, clicks: 470 },
  { day: "۱۴", impressions: 8600, clicks: 500 },
];

/* ── عبارت‌های برتر جست‌وجو (Search Console نمایشی) ── */
export const seoQueries = [
  { q: "خرید فرش دستباف",        impressions: 12400, clicks: 860, ctr: 6.9, pos: 3.2 },
  { q: "فرش تبریز دستباف",       impressions: 9800,  clicks: 640, ctr: 6.5, pos: 4.1 },
  { q: "فروشگاه فرش ایران‌زمین",  impressions: 7200,  clicks: 980, ctr: 13.6, pos: 1.4 },
  { q: "فرش ابریشم قم",          impressions: 6100,  clicks: 310, ctr: 5.1, pos: 6.8 },
  { q: "قیمت فرش نائین",         impressions: 4900,  clicks: 280, ctr: 5.7, pos: 5.5 },
  { q: "گلیم دستباف شهرضا",      impressions: 3800,  clicks: 150, ctr: 3.9, pos: 8.3 },
];

/* ── وضعیت فنی سئو سایت ── */
export const seoChecklist = [
  { label: "توضیحات متای صفحات",     ok: true },
  { label: "متن جایگزین (alt) تصاویر", ok: true },
  { label: "ساختار عنوان‌ها (H1-H3)", ok: true },
  { label: "نسخه‌ی موبایل (Responsive)", ok: true },
  { label: "نقشه‌ی سایت (sitemap.xml)", ok: true },
  { label: "سرعت بارگذاری صفحات",    ok: false },
  { label: "لینک‌سازی داخلی مقالات", ok: false },
] as const;

/* ── متای پیش‌فرض صفحات (قابل ویرایش از پنل) ── */
export type PageMeta = { title: string; desc: string; keywords: string };

export const defaultMeta: Record<string, PageMeta> = {
  "/": {
    title: "فرش ایران‌زمین | فروشگاه فرش دستباف ایرانی",
    desc: "فرش ایران‌زمین — فروشگاه آنلاین فرش دستباف اصیل؛ فرش تبریز، کاشان، نائین، قم ابریشم، اصفهان و گلیم با ضمانت اصالت و ارسال سراسری.",
    keywords: "خرید فرش دستباف، فرش تبریز، فرش کاشان، فرش نائین",
  },
  "/products": {
    title: "محصولات | فرش ایران‌زمین",
    desc: "خرید فرش دستباف تبریز، کاشان، نائین، قم ابریشم، اصفهان، کرمان، گلیم و تابلوفرش از فروشگاه فرش ایران‌زمین",
    keywords: "قیمت فرش دستباف، فرش اصفهان، تابلوفرش، گلیم",
  },
  "/about": {
    title: "درباره ما | فرش ایران‌زمین",
    desc: "داستان فرش ایران‌زمین؛ از بازار فرش تا فروشگاه آنلاین فرش دستباف اصیل با ضمانت اصالت کالا.",
    keywords: "درباره فرش ایران‌زمین، ویژگی فرش دستباف",
  },
  "/blog": {
    title: "وبلاگ فرش و هنر ایرانی | فرش ایران‌زمین",
    desc: "مقالات آموزشی درباره فرش دستباف؛ راهنمای خرید، نگه‌داری، رنگ‌های گیاهی و نقش‌های بومی.",
    keywords: "وبلاگ فرش، آموزش فرش دستباف، رنگ‌های گیاهی",
  },
  "/contact": {
    title: "تماس با ما | فرش ایران‌زمین",
    desc: "راه‌های ارتباط با پشتیبانی فروشگاه فرش دستباف ایران‌زمین؛ مشاوره رایگان خرید فرش.",
    keywords: "تماس با ایران‌زمین، پشتیبانی فرش",
  },
};

/* ── محتوای robots.txt و sitemap.xml نمایشی ── */
export const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: https://iranzamin-carpet.ir/sitemap.xml`;

export const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://iranzamin-carpet.ir/</loc><priority>1.0</priority></url>
  <url><loc>https://iranzamin-carpet.ir/products</loc><priority>0.9</priority></url>
  <url><loc>https://iranzamin-carpet.ir/about</loc><priority>0.8</priority></url>
  <url><loc>https://iranzamin-carpet.ir/blog</loc><priority>0.7</priority></url>
  <url><loc>https://iranzamin-carpet.ir/contact</loc><priority>0.5</priority></url>
</urlset>`;

/* ── عکس‌های آماده‌ی مقالات برای انتخاب در پنل ── */
export const articleImageOptions = [
  withBase("/images/blog-1.jpg"),
  withBase("/images/blog-2.jpg"),
  withBase("/images/blog-3.jpg"),
  withBase("/images/blog-4.jpg"),
  withBase("/images/blog-5.jpg"),
  withBase("/images/blog-6.jpg"),
];
