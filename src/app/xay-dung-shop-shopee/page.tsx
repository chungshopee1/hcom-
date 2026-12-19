import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Heading, Contact } from "@/components/Sections";
import { site, shopPlans, shopPains, shopGains, shopSteps, shopFor, shopFaqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dịch vụ xây dựng shop Shopee trọn gói – Bảng giá | HCOM GROUP",
  description: "Dịch vụ xây dựng gian hàng Shopee của HCOM GROUP: tạo shop, đăng sản phẩm chuẩn SEO, thiết kế banner, marketing nội sàn. 4 gói từ 2.500.000đ.",
  alternates: { canonical: "/xay-dung-shop-shopee" },
};

export default function ShopBuildPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container-x text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60"><a href="/" className="cursor-pointer hover:text-white">Trang chủ</a> / <span className="text-white">Xây dựng shop Shopee</span></nav>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Xây dựng gian hàng <span className="text-grad">Shopee</span> trọn gói</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">Khởi tạo, tối ưu SEO và thiết kế gian hàng Shopee từ A–Z, giúp bạn sẵn sàng bán hàng mà không phải tự mày mò.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#lien-he" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Đăng ký tư vấn ngay <Icon name="arrow" className="h-5 w-5" /></a>
              <a href="#bang-gia" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 font-semibold transition hover:bg-white/15">Khám phá bảng giá</a>
            </div>
          </div>
        </section>

        <section id="bang-gia" className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Bảng giá" title="Bảng giá dịch vụ xây shop Shopee" desc="Chọn gói phù hợp để khởi tạo gian hàng chuẩn SEO, thiết kế chuyên nghiệp và sẵn sàng tăng trưởng." />
            <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
              {shopPlans.map((p, i) => (
                <Reveal key={p.name} delay={i * 80} className="h-full">
                  <article className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white ${p.highlight ? "border-orange-500 shadow-2xl shadow-orange-500/20" : "border-line shadow-sm"}`}>
                    <div className={`px-6 pb-6 pt-7 text-white ${p.highlight ? "bg-gradient-to-br from-brand-700 to-brand-500" : "bg-gradient-to-br from-navy-900 to-brand-700"}`}>
                      {p.highlight && <span className="mb-2 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-navy-950">Phù hợp nhất</span>}
                      <h3 className="text-xl font-extrabold">{p.name}</h3>
                      <p className="mt-1 min-h-10 text-sm text-white/75">{p.fit}</p>
                      <p className="mt-4 flex items-baseline gap-1"><span className="text-3xl font-extrabold">{p.price}</span><span className="font-bold">đ</span></p>
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80"><Icon name="clock" className="h-4 w-4" />Hoàn thành {p.days}</p>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <ul className="flex-1 space-y-2.5">
                        {p.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-ink/85"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" strokeWidth={2.6} />{f}</li>))}
                      </ul>
                      <a href="#lien-he" className={`mt-6 flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition hover:-translate-y-0.5 ${p.highlight ? "bg-orange-500 text-navy-950 hover:bg-orange-600" : "bg-brand-700 text-white hover:bg-brand-800"}`}>Chọn gói này <Icon name="arrow" className="h-4 w-4" /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x">
            <Heading eyebrow="Khó khăn thường gặp" title="Bạn có đang gặp những vấn đề này khi bán hàng Shopee?" />
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {shopPains.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="h-full rounded-3xl border border-orange-500/30 bg-orange-500/5 p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-700"><Icon name={p.icon} /></span>
                    <h3 className="mt-4 font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Giải pháp" title="Giải pháp xây dựng gian hàng toàn diện" />
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {shopGains.map((g, i) => (
                <Reveal key={g.title} delay={i * 80}>
                  <div className="h-full rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={g.icon} /></span>
                    <h3 className="mt-4 font-bold text-ink">{g.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">{g.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="container-x">
            <Heading eyebrow="Quy trình" title="Quy trình 6 bước xây dựng gian hàng" />
            <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shopSteps.map((s, i) => (
                <li key={s.n}>
                  <Reveal delay={i * 70} className="h-full">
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

        <section className="bg-sky-50 py-24">
          <div className="container-x">
            <Heading eyebrow="Dành cho" title="Dịch vụ này phù hợp với ai?" />
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {shopFor.map((f, i) => (
                <Reveal key={f.title} delay={i * 80}>
                  <div className="h-full rounded-3xl border border-line bg-white p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={f.icon} /></span>
                    <h3 className="mt-4 font-bold text-ink">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-24">
          <div className="container-x max-w-3xl">
            <Heading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp về xây dựng shop Shopee" />
            <div className="mt-12 space-y-3">
              {shopFaqs.map((f) => (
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
