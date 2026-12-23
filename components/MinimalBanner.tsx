import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { withBase } from "@/lib/utils";
import Magnetic from "./anim/Magnetic";

/**
 * بنر «ویژگی‌های فرش دستباف» — عکس فرش آویزان + حباب‌های شناور با انیمیشن CSS
 */
export default function MinimalBanner() {
  return (
    <div className="relative">
      <div className="relative card-soft overflow-hidden md:h-[340px] grid md:grid-cols-[1fr_1.05fr]">
        {/* متن — در RTL سمت راست */}
        <div className="relative order-2 md:order-1 px-7 md:px-12 py-8 md:py-0 flex flex-col justify-center items-start gap-3 text-right">
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-wine" />
            اصالت ایرانی
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-wine-deep">ویژگی‌های فرش دستباف</h2>
          <p className="text-sm md:text-[15px] text-muted leading-7 max-w-sm">
            از دوام چندنسلی تا رنگ‌های گیاهی و درخشش ابریشم؛ فرش دستباف انتخابی
            است که با هر سال، زیباتر و ارزشمندتر می‌شود.
          </p>
          <Magnetic className="mt-2 w-fit">
            <Link
              href="/about"
              className="btn-oval bg-wine text-cream hover:bg-wine-deep"
            >
              درباره فرش دستباف
              <span className="btn-arrow grid place-items-center w-8 h-8 rounded-full bg-cream text-wine">
                <ArrowLeft size={15} />
              </span>
            </Link>
          </Magnetic>
        </div>

        {/* تصویر — در RTL سمت چپ؛ فرش سرخ آویزان */}
        <div className="relative order-1 md:order-2 h-64 md:h-full overflow-hidden md:rounded-se-[5rem]">
          <div className="absolute inset-0">
            <img
              src={withBase("/images/feature-carpet.jpg")}
              alt="فرش دستباف سرخ آویزان با حاشیه کرم و نقش سنتی ایرانی"
              loading="lazy"
              decoding="async"
              className="mb-img w-full h-full object-cover"
            />
          </div>
          {/* حباب بیضی جزئیات — شناور با انیمیشن CSS */}
          <div className="mb-bubble float-a hidden md:block absolute top-10 -right-7 w-24 h-32 rounded-full overflow-hidden border-4 border-cream shadow-soft rotate-12 z-10">
            <img
              src={withBase("/images/feature-detail.jpg")}
              alt=""
              aria-hidden
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-bubble2 float-b hidden md:block absolute bottom-8 right-16 w-12 h-12 rounded-full bg-wine/80 border-4 border-cream shadow-soft" />
        </div>

        {/* نقش ستاره تزئینی */}
        <svg
          className="hidden md:block absolute -top-4 left-10 w-24 h-24 text-wine/20"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden
        >
          <rect x="10" y="10" width="20" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="10" y="10" width="20" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.6" transform="rotate(45 20 20)" />
          <circle cx="20" cy="20" r="2.6" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
