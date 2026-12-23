import { ArrowLeft, BadgeCheck, MapPin, Phone, ShieldCheck, Droplets, Sparkles, Palette } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/anim/Reveal";
import Counter from "@/components/anim/Counter";
import { withBase } from "@/lib/utils";
import { carpetFeatures, stats } from "@/lib/data";

export const metadata = {
  title: "درباره ما | فرش ایران‌زمین",
  description: "داستان فرش ایران‌زمین؛ از بازار فرش تا فروشگاه آنلاین فرش دستباف اصیل ایرانی با ضمانت اصالت کالا",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        title="درباره فرش ایران‌زمین"
        desc="اصالت ایرانی، هنر ماندگار"
        crumbs={[{ label: "درباره ما" }]}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* ── داستان برند + شناسنامه ── */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] items-stretch">
          <Reveal className="card-soft overflow-hidden">
            <div className="relative h-64 md:h-72">
              <img
                src={withBase("/images/about-store.jpg")}
                alt="فرش دستباف ایرانی با گلدان مسی و گل‌های سفید"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute top-5 right-5 bg-burgundy text-cream text-[11px] font-bold px-3.5 py-1.5 rounded-full">
                از ۱۳۷۸ در بازار فرش ایران
              </span>
            </div>
            <div className="p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-extrabold text-wine-deep leading-relaxed">
                یک گروه دیدیم اسمش ایران‌زمین بود
              </h2>
              <p className="mt-4 text-sm leading-8 text-ink/75">
                داستان ما از راهروهای بازار فرش شروع شد؛ جایی که یاد گرفتیم هر
                فرش دستباف، فقط یک زیرانداز نیست؛ قصه‌ای است که با پشم، ابریشم
                و دستان بافنده بافته می‌شود. ما در «ایران‌زمین» بین کارگاه‌های
                اصیل تبریز، کاشان، نائین، قم و اصفهان گردش می‌کنیم و هر تخته را
                با دقت انتخاب می‌کنیم؛ بعد با ضمانت اصالت کالا و فاکتور رسمی،
                مستقیم به سفره‌ی خانه‌ی شما می‌رسانیم.
              </p>
              <p className="mt-3 text-sm leading-8 text-ink/75">
                باور ما ساده است: فرش دستباف خریدنی نیست، سرمایه‌گذاری است؛
                انتخابی که از پدربزرگ‌ها به نوه‌ها می‌رسد و با هر سال، زیباتر
                می‌شود. به همین دلیل کنار هر فرش، مشخصات کامل بافت، رج‌شمار،
                جنس پرز و رنگ‌های گیاهی آن را برایتان می‌نویسیم.
              </p>
            </div>
          </Reveal>

          {/* شناسنامه — ستون شرابی مطابق طرح */}
          <Reveal>
            <div className="relative h-full min-h-[300px] bg-burgundy text-cream overflow-hidden rounded-[2.6rem] rounded-ss-[6rem] px-8 py-10 flex flex-col justify-center">
              <svg
                className="absolute -top-8 -left-8 w-44 h-44 text-cream/10"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden
              >
                <rect x="10" y="10" width="20" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                <rect x="10" y="10" width="20" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.4" transform="rotate(45 20 20)" />
              </svg>
              <p className="text-[11px] font-bold text-cream/60">شناسنامه‌ی فروشگاه</p>
              <ul className="mt-5 space-y-4 text-sm">
                {[
                  { k: "فعالیت از سال", v: "۱۳۷۸" },
                  { k: "حوزه", v: "فرش دستباف و هنر ایرانی" },
                  { k: "نوع فروشگاه", v: "فروشگاه آنلاین فرش دستباف" },
                  { k: "خدمات", v: "فرش تبریز، کاشان، نائین، قم و گلیم" },
                ].map((r) => (
                  <li key={r.k} className="flex items-center justify-between gap-4 border-b border-cream/10 pb-3">
                    <span className="text-cream/60 text-xs">{r.k}</span>
                    <span className="font-extrabold text-cream text-[13px] text-left">{r.v}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 text-[13px] text-cream/75">
                <p className="flex items-center gap-2">
                  <MapPin size={15} className="text-gold shrink-0" />
                  تهران، خیابان فردوسی، پلاک ۱۵، واحد ۱۹۰۸
                </p>
                <p className="flex items-center gap-2" dir="ltr">
                  <Phone size={15} className="text-gold shrink-0" />
                  <span className="font-bold">۰۲۱ – ۶۶۴۶۶۹۹۸</span>
                </p>
                <p className="flex items-center gap-2">
                  <BadgeCheck size={15} className="text-gold shrink-0" />
                  همه‌روزه از ۱۱ صبح تا ۱۷ عصر پاسخ‌گوییم
                </p>
              </div>

              <Link href="/contact" className="btn-oval mt-7 w-fit bg-cream text-burgundy-deep text-sm hover:bg-white">
                مشاوره رایگان
                <span className="btn-arrow grid place-items-center w-7 h-7 rounded-full bg-gold text-burgundy-deep">
                  <ArrowLeft size={14} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* ── آمار ── */}
        <Reveal className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s) => (
            <div
              key={s.id}
              className="chip-soft rounded-[2rem] px-6 py-6 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-burgundy">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-xs md:text-sm font-semibold text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>

        {/* ── ویژگی‌های فرش دستباف ── */}
        <div className="mt-14 md:mt-20">
          <SectionHeading
            eyebrow="چرا فرش دستباف؟"
            title="ویژگی‌های فرش دستباف"
            desc="چهار دلیل که فرش دستباف را به انتخابی ماندگار تبدیل می‌کند"
          />
          <Reveal className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {carpetFeatures.map((f) => (
              <div
                key={f.id}
                className="group card-soft p-6 flex flex-col gap-3 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card"
              >
                <span className="grid place-items-center w-12 h-12 rounded-[1.2rem] bg-wine/10 text-wine transition-all duration-500 group-hover:bg-wine group-hover:text-cream group-hover:scale-110">
                  <FeatureIcon id={f.icon} />
                </span>
                <h3 className="text-[15px] font-extrabold text-ink">{f.title}</h3>
                <p className="text-xs leading-7 text-muted">{f.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </main>
  );
}

/* آیکن ویژگی‌ها */
function FeatureIcon({ id }: { id: string }) {
  const size = 22;
  const sw = 1.6;
  switch (id) {
    case "shield": return <ShieldCheck size={size} strokeWidth={sw} />;
    case "droplet": return <Droplets size={size} strokeWidth={sw} />;
    case "silk": return <Sparkles size={size} strokeWidth={sw} />;
    case "art": return <Palette size={size} strokeWidth={sw} />;
    default: return <ShieldCheck size={size} strokeWidth={sw} />;
  }
}
