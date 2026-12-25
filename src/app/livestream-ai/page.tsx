import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { ProblemSolution, Comparison, FormComparison, Pricing, Steps, Contact } from "@/components/Sections";
import LiveVideos from "@/components/LiveVideos";

export const metadata: Metadata = {
  title: "Livestream AI Shopee – Bảng giá | HCOM GROUP",
  description: "Bảng giá dịch vụ Livestream AI Shopee của HCOM GROUP: 4 gói Basic, Standard, Pro, Premium. Tối ưu vận hành – Tăng trưởng doanh số vượt trội.",
  alternates: { canonical: "/livestream-ai" },
};

export default function LivestreamAIPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Livestream AI Shopee</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Livestream AI <span className="text-grad">Shopee</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Tối ưu vận hành – Tăng trưởng doanh số vượt trội.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#bang-gia" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Xem bảng giá <Icon name="arrow" className="h-5 w-5" /></a>
              <a href="#lien-he" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 font-semibold transition hover:bg-white/15">Nhận tư vấn</a>
            </div>
          </div>
        </section>
        <ProblemSolution />
        <LiveVideos />
        <Comparison />
        <FormComparison />
        <Pricing />
        <Steps />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
