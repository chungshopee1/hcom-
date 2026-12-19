import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { adsPlans, adsWork, adsSteps, adsGains, adsNotes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Care quảng cáo Shopee – Bảng giá | HCOM GROUP",
  description: "Dịch vụ care quảng cáo Shopee của HCOM GROUP: theo dõi hằng ngày, phân tích chỉ số, báo cáo và đề xuất tối ưu. Từ 3.000.000đ/tháng, combo 3 và 6 tháng tiết kiệm hơn.",
  alternates: { canonical: "/quang-cao-shopee" },
};

const hero = [
  { icon: "clock", t: "Hằng ngày", d: "Theo dõi & điều chỉnh ngân sách quảng cáo" },
  { icon: "data", t: "9 chỉ số", d: "CTR, CPC, ROAS, AOV… được phân tích chi tiết" },
  { icon: "wallet", t: "Từ 2,33tr", d: "Mỗi tháng khi chọn combo 6 tháng" },
];

export default function AdsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Care quảng cáo Shopee</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Quảng cáo Shopee <span className="text-grad">có người theo dõi</span> mỗi ngày</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">HCOM GROUP theo dõi quảng cáo thường xuyên, kiểm soát ngân sách, phân tích chỉ số và đề xuất cách tối ưu phù hợp với tình hình thực tế của gian hàng.</p>
            <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
              {hero.map((h) => (
                <div key={h.t} className="glass rounded-2xl p-5 text-left">
                  <Icon name={h.icon} className="h-6 w-6 text-orange-500" />
                  <p className="mt-3 text-2xl font-extrabold">{h.t}</p>
                  <p className="mt-1 text-sm text-white/70">{h.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#bang-gia" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Xem bảng giá <Icon name="arrow" className="h-5 w-5" /></a>
              <a href="#quy-trinh" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 font-semibold transition hover:bg-white/15">Quy trình care 6 bước</a>
            </div>
          </div>
        </section>

        <section id="bang-gia" className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="01 · Bảng giá dịch vụ" title="Bảng giá Care quảng cáo Shopee" desc="Chọn thời gian đồng hành phù hợp. Gói càng dài, chi phí mỗi tháng càng tiết kiệm." />
            <div className="mx-auto mt-14 grid max-w-5xl items-stretch gap-6 md:grid-cols-3">
              {adsPlans.map((p, i) => (
                <Reveal key={p.name} delay={i * 90} className="h-full">
                  <article className={`flex h-full flex-col overflow-hidden rounded-3xl border bg-white ${p.highlight ? "border-orange-500 shadow-2xl shadow-orange-500/20" : "border-line shadow-sm"}`}>
                    <div className={`px-6 pb-6 pt-7 text-white ${p.highlight ? "bg-gradient-to-br from-brand-700 to-brand-500" : "bg-gradient-to-br from-navy-900 to-brand-700"}`}>
                      {p.highlight && <span className="mb-2 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-navy-950">Gói ưu đãi khuyên dùng</span>}
                      <h3 className="text-xl font-extrabold">{p.name}</h3>
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80"><Icon name="clock" className="h-4 w-4" />Thời gian triển khai: {String(p.months).padStart(2, "0")} tháng</p>
                      <p className="mt-4 flex items-baseline gap-1"><span className="text-4xl font-extrabold">{p.price}</span><span className="font-bold">đ</span></p>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-semibold text-ink">{p.sub}</p>
                      {p.save && <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700"><Icon name="wallet" className="h-4 w-4" />{p.save}</p>}
                      <a href="#lien-he" className={`mt-auto flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 pt-3.5 font-bold transition hover:-translate-y-0.5 ${p.highlight ? "bg-orange-500 text-navy-950 hover:bg-orange-600" : "bg-brand-700 text-white hover:bg-brand-800"}`}><span>{p.highlight ? "Đăng ký ngay" : "Đăng ký tư vấn"}</span><Icon name="arrow" className="h-4 w-4" /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mx-auto mt-8 flex max-w-3xl items-start gap-2 text-sm text-slate-body"><Icon name="warn" className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" />Lưu ý: giá trên là phí dịch vụ Care & tối ưu quảng cáo, chưa bao gồm ngân sách quảng cáo Shopee và chưa bao gồm thuế VAT.</p>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x">
            <Heading eyebrow="02 · Nội dung công việc" title="HCOM làm gì cho quảng cáo của bạn?" />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {adsWork.map((w, i) => (
                <Reveal key={w.title} delay={(i % 2) * 90} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={w.icon} /></span>
                    <h3 className="mt-4 text-lg font-bold text-ink">{w.title}</h3>
                    <ul className="mt-4 space-y-2.5">{w.items.map((t) => (<li key={t} className="flex items-start gap-2.5 text-[15px] text-ink/85"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" strokeWidth={2.6} />{t}</li>))}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="quy-trinh" className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="03 · Quy trình care" title="Quy trình care 6 bước" />
            <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {adsSteps.map((s, i) => (
                <li key={s.n}>
                  <Reveal delay={i * 70} className="h-full">
                    <div className="h-full rounded-3xl bg-white p-7 shadow-sm">
                      <span className="text-5xl font-extrabold text-brand-500/25">{s.n}</span>
                      <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-slate-body">{s.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x grid items-start gap-10 lg:grid-cols-2">
            <div>
              <Heading eyebrow="04 · Giá trị dịch vụ" title="Bạn nhận được gì?" />
              <p className="mt-5 border-l-4 border-orange-500 pl-4 text-lg italic text-slate-body">Không chỉ theo dõi quảng cáo – HCOM tập trung vào việc hiểu dữ liệu và đưa ra hướng xử lý thực tế.</p>
              <ul className="mt-6 space-y-3">{adsGains.map((g) => (<li key={g} className="flex items-start gap-3 text-ink"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-orange-700" strokeWidth={2.6} />{g}</li>))}</ul>
            </div>
            <div className="rounded-3xl border border-orange-500/40 bg-orange-500/5 p-8">
              <h2 className="flex items-center gap-3 text-xl font-extrabold text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-700"><Icon name="warn" /></span>Điều cần biết trước khi đăng ký</h2>
              <ul className="mt-5 space-y-3">{adsNotes.map((n) => (<li key={n} className="flex items-start gap-3 text-slate-body"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />{n}</li>))}</ul>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
