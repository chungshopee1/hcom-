import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { site, opsPrice, opsPains, opsGains, opsFor, opsModules, opsRules, opsFaqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dịch vụ vận hành gian hàng Shopee trọn gói – Bảng giá | HCOM GROUP",
  description: "Dịch vụ vận hành gian hàng Shopee trọn gói của HCOM GROUP: phí cố định 20.000.000đ/3 tháng + 2,5% doanh số tính phí. 12 hạng mục vận hành, báo cáo minh bạch.",
  alternates: { canonical: "/dich-vu-van-hanh-shopee" },
};

export default function OpsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Vận hành Shopee</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Vận hành gian hàng <span className="text-grad">Shopee</span> trọn gói</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Giải pháp vận hành giúp bạn tối ưu chi phí, tăng trưởng doanh số và phát triển bền vững trên Shopee.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#bang-gia" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Xem bảng giá <Icon name="arrow" className="h-5 w-5" /></a>
              <a href="#hang-muc" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 font-semibold transition hover:bg-white/15">12 hạng mục vận hành</a>
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl border border-orange-500/40 bg-orange-500/5 p-8">
              <h2 className="flex items-center gap-3 text-xl font-extrabold text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-700"><Icon name="warn" /></span>Vấn đề nhiều shop đang gặp</h2>
              <ul className="mt-5 space-y-3">{opsPains.map((p) => (<li key={p} className="flex items-start gap-3 text-slate-body"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />{p}</li>))}</ul>
            </div>
            <div className="rounded-3xl border border-brand-500/30 bg-sky-50 p-8">
              <h2 className="text-xl font-extrabold text-ink">HCOM GROUP giúp shop bạn được gì?</h2>
              <ul className="mt-5 space-y-5">{opsGains.map((g) => (<li key={g.title} className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={g.icon} /></span><div><p className="font-bold text-ink">{g.title}</p><p className="text-slate-body">{g.desc}</p></div></li>))}</ul>
            </div>
          </div>
        </section>

        <section className="bg-sky-50 py-20">
          <div className="container-x">
            <Heading eyebrow="Dành cho" title="Dịch vụ phù hợp với ai?" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {opsFor.map((f, i) => (
                <Reveal key={f.title} delay={i * 90}>
                  <div className="h-full rounded-3xl border border-line bg-white p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={f.icon} /></span>
                    <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
                    <p className="mt-2 text-slate-body">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="hang-muc" className="bg-white py-24">
          <div className="container-x">
            <Heading eyebrow="Phạm vi dịch vụ" title="12 hạng mục vận hành gian hàng Shopee" desc="Hệ thống quản trị và vận hành toàn diện các điểm chạm trên Shopee." />
            <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {opsModules.map(([t, d], i) => (
                <li key={t} className="rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
                  <span className="text-3xl font-extrabold text-brand-500/30">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 font-bold text-ink">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-body">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="bang-gia" className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Bảng giá" title="Bảng giá dịch vụ vận hành Shopee" desc="Một gói trọn bộ: phí cố định rõ ràng, phí doanh thu tính minh bạch theo từng tháng." />
            <div className="mx-auto mt-14 grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
              <article className="overflow-hidden rounded-3xl border border-orange-500 bg-white shadow-2xl shadow-orange-500/20">
                <div className="bg-gradient-to-br from-brand-700 to-brand-500 px-7 pb-7 pt-8 text-white">
                  <span className="inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-navy-950">Gói duy nhất</span>
                  <p className="mt-3 text-2xl font-extrabold">Gói Đồng Hành – Vận hành Shopee</p>
                  <p className="mt-1 text-sm text-white/75">Thời hạn hợp đồng: {String(opsPrice.months).padStart(2, "0")} tháng</p>
                </div>
                <dl className="divide-y divide-line px-7">
                  <div className="flex items-center justify-between py-4"><dt className="text-slate-body">Phí dịch vụ cố định</dt><dd className="font-bold text-ink">{opsPrice.fixed} đ</dd></div>
                  <div className="flex items-center justify-between py-4"><dt className="text-slate-body">Thuế VAT (8%)</dt><dd className="font-bold text-ink">{opsPrice.vat} đ</dd></div>
                  <div className="py-5"><div className="flex items-center justify-between"><dt className="font-bold text-brand-700">Tổng phí dịch vụ</dt><dd className="text-2xl font-extrabold text-brand-700">{opsPrice.total} đ</dd></div><p className="mt-1 text-right text-xs text-slate-body">Đã gồm VAT, cho cả {opsPrice.months} tháng</p></div>
                </dl>
                <div className="space-y-3 px-7 pb-7">
                  <p className="rounded-xl bg-sky-50 p-4 text-sm text-slate-body"><strong className="text-ink">Cộng phí theo doanh thu</strong>, tính riêng từng tháng.</p>
                  <p className="text-xs text-slate-body">Chưa bao gồm: ngân sách quảng cáo và các chi phí booking.</p>
                  <a href="#lien-he" className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Đăng ký ngay <Icon name="arrow" className="h-4 w-4" /></a>
                </div>
              </article>

              <div className="rounded-3xl border border-line bg-white p-7 shadow-sm">
                <h3 className="text-lg font-extrabold text-ink">Chính sách phí doanh thu</h3>
                <p className="mt-4 flex items-baseline gap-2"><span className="text-5xl font-extrabold text-brand-700">{opsPrice.revenueRate}</span><span className="text-slate-body">doanh số tính phí mỗi tháng</span></p>
                <p className="mt-1 text-sm text-slate-body">Áp dụng cho Shop mới (theo thỏa thuận giữa hai bên).</p>
                <div className="mt-6 rounded-2xl bg-sky-50 p-5 text-sm">
                  <p className="font-bold text-ink">Cách tính</p>
                  <p className="mt-2 text-slate-body">Doanh số tính phí = Doanh số đơn đã xác nhận − Đơn hủy − Đơn hoàn/trả</p>
                  <p className="mt-1 text-slate-body">Phí doanh thu = Doanh số tính phí × {opsPrice.revenueRate}</p>
                  <p className="mt-3 text-slate-body"><strong className="text-ink">Ví dụ:</strong> tháng có 150 triệu đơn đã xác nhận, 8 triệu đơn hủy, 2 triệu đơn hoàn/trả → doanh số tính phí 140 triệu → phí doanh thu 3.500.000đ.</p>
                </div>
                <h4 className="mt-6 font-bold text-ink">Quy định xác định doanh số tính phí</h4>
                <ul className="mt-3 space-y-3">
                  {opsRules.map(([t, d], i) => (<li key={t} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">{i + 1}</span><p className="text-sm text-slate-body"><strong className="text-ink">{t}.</strong> {d}</p></li>))}
                </ul>
                <p className="mt-5 text-xs text-slate-body">Thuế đối với phí doanh thu được xác định theo quy định và hóa đơn tại thời điểm phát sinh.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-24">
          <div className="container-x max-w-3xl">
            <Heading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp về vận hành Shopee" />
            <div className="mt-12 space-y-3">
              {opsFaqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-line bg-white px-6 py-1 open:shadow-lg open:shadow-brand-600/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold text-ink [&::-webkit-details-marker]:hidden">{f.q}<Icon name="plus" className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" /></summary>
                  <p className="pb-5 leading-relaxed text-slate-body">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-slate-body">Cần tư vấn nhanh? Zalo <a className="font-semibold text-brand-700" href={site.zalos[0].href} target="_blank" rel="noopener noreferrer">{site.zalos[0].label}</a></p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
