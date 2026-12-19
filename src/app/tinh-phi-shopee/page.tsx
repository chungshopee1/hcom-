import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeeCalculator from "@/components/FeeCalculator";
import CalcSwitch from "@/components/CalcSwitch";
import { Contact } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Công cụ tính phí Shopee – Tính chi phí & lợi nhuận | HCOM GROUP",
  description: "Công cụ tính phí Shopee miễn phí của HCOM GROUP: nhập giá vốn, lãi mong muốn để tính giá bán đề xuất, lãi thực tế và chi tiết các loại phí sàn.",
  alternates: { canonical: "/tinh-phi-shopee" },
};

export default function FeeToolPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-32 text-white md:pb-20 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Tính phí Shopee</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Tính chi phí & lợi nhuận <span className="text-grad">Shopee</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Công cụ hoạch định giá bán và tối ưu tỷ suất lợi nhuận dành cho nhà bán hàng Shopee.</p>
          </div>
        </section>
        <section className="bg-sky-50 py-14 md:py-20">
          <div className="container-x">
            <CalcSwitch active="shopee" />
            <FeeCalculator />
            <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-body">Kết quả mang tính tham khảo. Mức phí thực tế phụ thuộc ngành hàng, loại shop và chính sách Shopee tại thời điểm bán. Bạn nên đối chiếu với chính sách phí hiện hành trên Kênh Người Bán.</p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
