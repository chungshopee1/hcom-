import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { site, followPlans, followBenefits, followSteps, followNotes, followFaqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dịch vụ tăng follow Shopee – Bảng giá | HCOM GROUP",
  description: "Dịch vụ tăng follow cho gian hàng Shopee của HCOM GROUP: 1.000 follow 80.000đ, 10.000 follow 750.000đ. Tư vấn nhanh qua Zalo.",
  alternates: { canonical: "/dich-vu-tang-follow" },
};

export default function FollowPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Dịch vụ tăng follow</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Dịch vụ tăng <span className="text-grad">follow</span> Shopee</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Giúp gian hàng của bạn xây dựng niềm tin ban đầu và nâng chỉ số theo dõi. Báo giá rõ ràng, tư vấn trực tiếp.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#bang-gia" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Xem bảng giá <Icon name="arrow" className="h-5 w-5" /></a>
              <a href={site.zalos[0].href} target="_blank" rel="noopener noreferrer" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 font-semibold transition hover:bg-white/15">Tư vấn qua Zalo</a>
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x">
            <Heading eyebrow="Dịch vụ giúp gì" title="Vì sao nên tăng follow cho gian hàng?" />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {followBenefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 90}>
                  <div className="h-full rounded-3xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={b.icon} /></span>
                    <h3 className="mt-5 text-lg font-bold text-ink">{b.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-body">{b.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="bang-gia" className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Bảng giá" title="Bảng giá dịch vụ tăng follow" desc="Chọn số lượng phù hợp với giai đoạn phát triển của gian hàng." />
            <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
              {followPlans.map((p, i) => (
                <Reveal key={p.qty} delay={i * 100} className="h-full">
                  <article className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white ${p.highlight ? "border-orange-500 shadow-2xl shadow-orange-500/20" : "border-line shadow-sm"}`}>
                    <div className={`px-7 pb-7 pt-8 text-white ${p.highlight ? "bg-gradient-to-br from-brand-700 to-brand-500" : "bg-gradient-to-br from-navy-900 to-brand-700"}`}>
                      {p.highlight && <span className="mb-3 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-navy-950">★ Tiết kiệm hơn</span>}
                      <p className="text-3xl font-extrabold">{p.qty} follow</p>
                      <p className="mt-4 flex items-baseline gap-1.5"><span className="text-4xl font-extrabold">{p.price}đ</span></p>
                      <p className="mt-1 text-sm text-white/70">Tương đương khoảng {p.unit}/follow</p>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="flex-1 leading-relaxed text-slate-body">{p.note}</p>
                      <a href={site.zalos[0].href} target="_blank" rel="noopener noreferrer" className={`mt-6 flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition hover:-translate-y-0.5 ${p.highlight ? "bg-orange-500 text-navy-950 hover:bg-orange-600" : "bg-brand-700 text-white hover:bg-brand-800"}`}>Đặt gói {p.qty} <Icon name="arrow" className="h-4 w-4" /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-slate-body">Cần số lượng khác? Liên hệ Zalo {site.zalos[0].label} để được báo giá riêng.</p>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x">
            <Heading eyebrow="Quy trình" title="Quy trình triển khai 4 bước" />
            <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {followSteps.map((s, i) => (
                <li key={s.n}>
                  <Reveal delay={i * 90} className="h-full">
                    <div className="h-full rounded-3xl bg-sky-50 p-7">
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

        <section className="bg-sky-50 py-20">
          <div className="container-x mx-auto max-w-3xl">
            <div className="rounded-3xl border border-orange-500/40 bg-white p-8">
              <h2 className="flex items-center gap-3 text-xl font-extrabold text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-700"><Icon name="warn" /></span>Lưu ý quan trọng</h2>
              <ul className="mt-5 space-y-3">
                {followNotes.map((n) => (<li key={n} className="flex items-start gap-3 text-slate-body"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-orange-700" strokeWidth={2.6} />{n}</li>))}
              </ul>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-24">
          <div className="container-x max-w-3xl">
            <Heading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
            <div className="mt-12 space-y-3">
              {followFaqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-line bg-white px-6 py-1 open:shadow-lg open:shadow-brand-600/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold text-ink [&::-webkit-details-marker]:hidden">{f.q}<Icon name="plus" className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" /></summary>
                  <p className="pb-5 leading-relaxed text-slate-body">{f.a}</p>
                </details>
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
