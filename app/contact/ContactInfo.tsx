"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { withBase } from "@/lib/utils";

const items = [
  { icon: Phone,    title: "تلفن فروشگاه",   value: "۰۲۱ – ۶۶۴۶۶۹۹۸", desc: "شنبه تا پنجشنبه پاسخ‌گوییم" },
  { icon: Mail,     title: "ایمیل",          value: "info@iranzamin-carpet.ir", desc: "کمتر از ۲۴ ساعت پاسخ می‌دهیم" },
  { icon: MapPin,   title: "نشانی فروشگاه",  value: "تهران، خیابان فردوسی، پلاک ۱۵، واحد ۱۹۰۸", desc: "گالری فرش دستباف در قلب بازار" },
  { icon: Clock,    title: "ساعات کاری",     value: "۱۱ صبح تا ۱۷ عصر", desc: "جمعه‌ها تعطیل" },
];

/** کارت‌های اطلاعات تماس + تصویر گالری فرش با ورود CSS سبک */
export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-4">
      {items.map((it, i) => (
        <div
          key={it.title}
          className="ci-part card-soft px-5 py-4 flex items-center gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
          style={{ animationDelay: `${0.15 + i * 0.1}s` }}
        >
          <span className="grid place-items-center w-12 h-12 shrink-0 rounded-2xl bg-cream border border-sand2/50 text-wine">
            <it.icon size={20} strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-xs font-semibold text-muted">{it.title}</p>
            <p className="mt-0.5 text-sm font-extrabold text-ink">{it.value}</p>
            <p className="mt-0.5 text-[11px] text-muted">{it.desc}</p>
          </div>
        </div>
      ))}

      {/* تصویر گالری */}
      <div className="ci-part relative overflow-hidden rounded-[2.4rem] h-44 shadow-soft">
        <img
          src={withBase("/images/contact.jpg")}
          alt="گالری فرش دستباف ایران‌زمین"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/60 to-transparent" />
        <p className="absolute bottom-5 right-6 text-cream text-sm font-bold">
          گالری ایران‌زمین — قلبِ گرمِ خانه‌ی ما
        </p>
      </div>
    </div>
  );
}
