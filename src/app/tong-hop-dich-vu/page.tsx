import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { site, serviceGroups, serviceTrust } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tổng hợp dịch vụ HCOM GROUP – Giải pháp toàn diện trên TMĐT",
  description: "Bảng thông tin 29 dịch vụ của HCOM GROUP: mở khóa sản phẩm, kháng tố, kháng gỡ tag Mall, lên Shopee Mall, TikTok Mall, quảng cáo và Livestream. Liên hệ Zalo 0898.733.888.",
  alternates: { canonical: "/tong-hop-dich-vu" },
};

const total = serviceGroups.reduce((a, g) => a + g.items.length, 0);

export default function AllServicesPage() {
  const zalo = site.zalos[1];
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <a href="/giai-phap" className="cursor-pointer hover:text-white">Giải pháp</a> / <span className="text-white">Tổng hợp dịch vụ</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Tổng hợp dịch vụ <span className="text-grad">HCOM GROUP</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Giải pháp toàn diện – hỗ trợ doanh nghiệp phát triển bền vững trên thương mại điện tử. {total} hạng mục dịch vụ cho Shopee và TikTok.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={zalo.href} target="_blank" rel="noopener noreferrer" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Liên hệ Zalo: {zalo.label} <Icon name="arrow" className="h-5 w-5" /></a>
              <a href="#danh-sach" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 font-semibold transition hover:bg-white/15">Xem danh sách dịch vụ</a>
            </div>
          </div>
        </section>

        <section id="danh-sach" className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow={`${total} hạng mục`} title="Bảng thông tin dịch vụ" desc="Chọn nhóm dịch vụ bạn đang cần. Mỗi trường hợp được chuyên viên tư vấn riêng theo tình trạng thực tế của gian hàng." />
            <nav aria-label="Nhóm dịch vụ" className="mt-10 flex flex-wrap justify-center gap-2">
              {serviceGroups.map((g) => (<a key={g.id} href={`#${g.id}`} className="cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-body transition hover:border-brand-500 hover:text-brand-700">{g.title}</a>))}
            </nav>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {serviceGroups.map((g, i) => (
                <Reveal key={g.id} delay={(i % 2) * 90} className="h-full">
                  <section id={g.id} className="h-full scroll-mt-24 rounded-3xl border border-line bg-white p-7 shadow-sm">
                    <h3 className="flex items-center gap-3 text-lg font-extrabold text-ink"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={g.icon} /></span>{g.title}<span className="ml-auto rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-brand-700">{g.items.length}</span></h3>
                    <ul className="mt-5 space-y-2.5">
                      {g.items.map((it) => (
                        <li key={it.n} className="flex items-start gap-3 rounded-xl bg-sky-50/70 px-3 py-3">
                          <span className="flex h-7 min-w-7 items-center justify-center rounded-lg bg-orange-500 px-1.5 text-xs font-extrabold text-navy-950">{String(it.n).padStart(2, "0")}</span>
                          <span className="flex-1 text-[15px] font-medium text-ink">{it.t}</span>
                          {it.href && <a href={it.href} className="cursor-pointer whitespace-nowrap text-sm font-bold text-brand-700 hover:underline">Xem giá</a>}
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceTrust.map((t) => (
              <div key={t.t} className="rounded-2xl border border-line p-5 text-center">
                <p className="text-lg font-extrabold text-brand-700">{t.t}</p>
                <p className="mt-1 text-sm text-slate-body">{t.d}</p>
              </div>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
