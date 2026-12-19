import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { solutions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giải pháp cho nhà bán hàng Shopee | HCOM GROUP",
  description: "Các giải pháp của HCOM GROUP cho nhà bán hàng Shopee: Livestream AI, tăng follow, vận hành gian hàng, xây dựng shop và care quảng cáo.",
  alternates: { canonical: "/giai-phap" },
};

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Giải pháp</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Giải pháp cho nhà bán hàng <span className="text-grad">Shopee</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Từ xây dựng gian hàng, vận hành, quảng cáo đến Livestream AI – chọn giải pháp phù hợp với giai đoạn phát triển của shop bạn.</p>
          </div>
        </section>

        <section className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Giải pháp" title="Giải pháp đồng hành cùng gian hàng của bạn" desc="Chọn từng dịch vụ riêng lẻ hoặc kết hợp để tạo hiệu quả tốt nhất." />
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {solutions.map((s, i) => (
                <Reveal key={s.href} delay={(i % 3) * 90} className="h-full">
                  <a href={s.href} className="group flex h-full cursor-pointer flex-col rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-600/10">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white shadow-lg shadow-brand-600/30"><Icon name={s.icon} className="h-7 w-7" /></span>
                    <h3 className="mt-6 text-xl font-bold text-ink">{s.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-slate-body">{s.desc}</p>
                    <p className="mt-5 inline-flex w-fit rounded-full bg-orange-500/10 px-3 py-1 text-sm font-bold text-orange-700">{s.price}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-all group-hover:gap-3">Xem chi tiết & bảng giá <Icon name="arrow" className="h-4 w-4" /></span>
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
