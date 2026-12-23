import Link from "next/link";

/* ستاره‌ی هشت‌پر ایرانی — نماد گره‌چینی و قالی‌بافی */
export function Star8({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      fill="none"
      aria-hidden
    >
      {/* مربع پایه */}
      <rect x="8.5" y="8.5" width="23" height="23" rx="2" stroke="currentColor" strokeWidth="2.4" />
      {/* مربع چرخیده — ستاره هشت‌پر */}
      <rect
        x="8.5"
        y="8.5"
        width="23"
        height="23"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.4"
        transform="rotate(45 20 20)"
      />
      <circle cx="20" cy="20" r="3.4" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 select-none" aria-label="فرش ایران‌زمین — صفحه اصلی">
      <span className="grid place-items-center w-10 h-10 rounded-[0.9rem] bg-cream/15 text-gold">
        <Star8 size={22} />
      </span>
      <span className="leading-none whitespace-nowrap">
        <span className="block text-lg md:text-xl font-extrabold tracking-tight text-cream">
          فرش ایران‌زمین
        </span>
        <span className="hidden sm:block text-[9px] font-medium mt-1 text-cream/60">
          Iran Zamin Carpet
        </span>
      </span>
    </Link>
  );
}
