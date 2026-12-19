import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { feeTools } from "@/lib/site";

export const metadata: Metadata = {
  title: "Công cụ tính phí sàn Shopee & TikTok Shop | HCOM GROUP",
  description: "Công cụ tính phí sàn miễn phí của HCOM GROUP cho Shopee và TikTok Shop: tính giá bán đề xuất, chi phí và lợi nhuận theo ngành hàng.",
  alternates: { canonical: "/tinh-phi-san" },
};

export default function FeeHubPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Tính phí sàn</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Công cụ tính <span className="text-grad">phí sàn</span> miễn phí</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Chọn sàn bạn đang bán để tính chi phí, giá bán đề xuất và lợi nhuận thực tế cho từng sản phẩm.</p>
          </div>
        </section>
        <section className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Tính phí sàn" title="Chọn sàn thương mại điện tử" desc="Dữ liệu phí lấy từ biểu phí chính thức của từng sàn, kết quả mang tính tham khảo." />
            <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
              {feeTools.map((s, i) => (
                <Reveal key={s.href} delay={i * 100} className="h-full">
                  <a href={s.href} className="group flex h-full cursor-pointer flex-col rounded-3xl border border-line bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-600/10">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white shadow-lg shadow-brand-600/30"><Icon name={s.icon} className="h-7 w-7" /></span>
                    <h3 className="mt-6 text-2xl font-bold text-ink">{s.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-slate-body">{s.desc}</p>
                    <p className="mt-5 text-xs font-semibold text-slate-body">Nguồn: {s.price}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-all group-hover:gap-3">Mở công cụ tính phí <Icon name="arrow" className="h-4 w-4" /></span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
