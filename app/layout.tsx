import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/StoreContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import ProductModal from "@/components/ProductModal";
import ScrollProgress from "@/components/anim/ScrollProgress";

export const metadata: Metadata = {
  title: "فرش ایران‌زمین | فروشگاه فرش دستباف ایرانی",
  description:
    "فرش ایران‌زمین — فروشگاه آنلاین فرش دستباف اصیل؛ فرش تبریز، کاشان، نائین، قم ابریشم، اصفهان و گلیم با ضمانت اصالت کالا و ارسال به سراسر کشور.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased">
        <StoreProvider>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
          <BottomNav />
          {/* پنجره‌ی جزئیات محصول — روی همه‌ی صفحات */}
          <ProductModal />
        </StoreProvider>
      </body>
    </html>
  );
}
