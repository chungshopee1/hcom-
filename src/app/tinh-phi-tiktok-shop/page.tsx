import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CalcSwitch from "@/components/CalcSwitch";
import TikTokCalculator from "@/components/TikTokCalculator";
import { Contact } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Công cụ tính phí TikTok Shop – Tính chi phí & lợi nhuận | HCOM GROUP",
  description: "Công cụ tính phí TikTok Shop miễn phí của HCOM GROUP: hoa hồng nền tảng theo ngành hàng, phí giao dịch, Affiliate, Ads để tính giá bán đề xuất và lợi nhuận.",
  alternates: { canonical: "/tinh-phi-tiktok-shop" },
};

export default function TikTokFeePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-32 text-white md:pb-20 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Tính phí TikTok Shop</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Tính chi phí & lợi nhuận <span className="text-grad">TikTok Shop</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Công cụ hoạch định giá bán và tối ưu tỷ suất lợi nhuận dành cho nhà bán hàng TikTok Shop.</p>
          </div>
        </section>
        <section className="bg-sky-50 py-14 md:py-20">
          <div className="container-x">
            <CalcSwitch active="tiktok" />
            <TikTokCalculator />
            <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-body">Kết quả mang tính tham khảo. Phí hoa hồng và phí giao dịch tính trên giá sau chiết khấu của người bán; phí thực tế phụ thuộc ngành hàng, loại shop, chương trình tham gia và chính sách TikTok Shop tại thời điểm bán. Bạn nên đối chiếu trong Trung Tâm Nhà Bán Hàng.</p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
