import Icon from "./Icon";
import Reveal from "./Reveal";
import { services, process, reasons, testimonials, faqs, stats, site, pricing, problemSolution, comparison, formCols, formRows, steps, type Status } from "@/lib/site";

export function Heading({ eyebrow, title, desc, light = false }: { eyebrow: string; title: string; desc?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-sm font-bold uppercase tracking-[.18em] ${light ? "text-sky-400" : "text-orange-700"}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {desc && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/70" : "text-slate-body"}`}>{desc}</p>}
    </div>
  );
}

export function Platforms() {
  const items = ["Shopee", "TikTok Shop", "Shopee Ads", "TikTok Ads", "Livestream AI", "Xử lý vi phạm", "Vận hành trọn gói"];
  const row = [...items, ...items];
  return (
    <section aria-label="Nền tảng hỗ trợ" className="overflow-hidden border-b border-line bg-white py-6">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-lg font-bold text-brand-800/70">
            {t}<span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          </span>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="bg-sky-50 py-16">
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="text-center">
            <p className="text-4xl font-extrabold text-brand-700 sm:text-5xl">{s.value}</p>
            <p className="mt-2 text-sm font-medium text-slate-body sm:text-base">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="dich-vu" className="bg-white py-24">
      <div className="container-x">
        <Heading eyebrow="Dịch vụ" title="Giải pháp toàn diện cho nhà bán hàng" desc="Các giải pháp giúp gian hàng của bạn vận hành trơn tru, bán nhiều hơn và an toàn hơn trên Shopee & TikTok." />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 100} className={i === services.length - 1 && services.length % 2 === 1 ? "md:col-span-2" : ""}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-600/10">
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-100 opacity-0 blur-2xl transition group-hover:opacity-100" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white shadow-lg shadow-brand-600/30"><Icon name={s.icon} className="h-7 w-7" /></span>
                <h3 className="relative mt-6 text-xl font-bold text-ink">{s.title}</h3>
                <p className="relative mt-3 leading-relaxed text-slate-body">{s.desc}</p>
                <ul className="relative mt-5 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink/85"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" strokeWidth={2.6} />{p}</li>
                  ))}
                </ul>
                <a href={"href" in s ? (s as { href: string }).href : "#lien-he"} className="relative mt-7 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-brand-700 hover:gap-3 transition-all">{"cta" in s ? (s as { cta: string }).cta : "Tư vấn dịch vụ"} <Icon name="arrow" className="h-4 w-4" /></a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LiveAI() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_90%_20%,rgba(255,138,0,.25),transparent),radial-gradient(60%_60%_at_0%_100%,rgba(25,178,255,.3),transparent)]" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-orange-500">Điểm nhấn</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Livestream AI Shopee – bán hàng không ngừng nghỉ</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">Thay vì phụ thuộc vào host và ca trực, hệ thống livestream AI giúp shop luôn có phòng live hoạt động, thu hút lượt xem và đẩy chuyển đổi với chi phí tối ưu.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[["Phát sóng liên tục", "Nhiều khung giờ vàng trong ngày"], ["Kịch bản tối ưu", "Thiết kế theo ngành hàng & sản phẩm"], ["Tiết kiệm chi phí", "Giảm đáng kể chi phí nhân sự"], ["Dễ mở rộng", "Nhân rộng nhiều gian hàng"]].map(([t, d]) => (
              <li key={t} className="glass rounded-2xl p-4"><p className="font-bold">{t}</p><p className="mt-1 text-sm text-white/65">{d}</p></li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                          <a href="/livestream-ai" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 font-bold text-navy-950 transition hover:bg-orange-600">Xem bảng giá chi tiết <Icon name="arrow" className="h-5 w-5" /></a>
            <a href="#lien-he" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3.5 font-semibold transition hover:bg-white/15">Đăng ký trải nghiệm</a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="mx-auto w-full max-w-[300px]" aria-hidden="true">
            <div className="glass rounded-[2.2rem] p-3 shadow-2xl">
              <div className="relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-brand-600 via-navy-900 to-navy-950 p-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5 rounded-full bg-red-500 px-2.5 py-1"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />LIVE</span>
                  <span className="rounded-full bg-black/30 px-2.5 py-1">12.4K</span>
                </div>
                <div className="space-y-2 text-xs">
                  {["Còn size M không shop?", "Chốt đơn nhé!", "Voucher giảm 50K"].map((c) => (
                    <p key={c} className="w-fit rounded-full bg-black/35 px-3 py-1.5">{c}</p>
                  ))}
                  <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-2.5 text-ink">
                    <span className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500 to-sky-400" />
                    <div><p className="font-bold">Sản phẩm nổi bật</p><p className="text-orange-700 font-bold">Giá livestream</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="quy-trinh" className="bg-white py-24">
      <div className="container-x">
        <Heading eyebrow="Quy trình" title="Bốn bước để bứt phá doanh thu" desc="Quy trình rõ ràng, có mục tiêu và số liệu ở từng giai đoạn." />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.n}>
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full rounded-3xl bg-sky-50 p-7">
                  <span className="text-5xl font-extrabold text-brand-500/25">{p.n}</span>
                  <h3 className="mt-3 text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-body">{p.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="vi-sao" className="bg-sky-50 py-24">
      <div className="container-x">
        <Heading eyebrow="Vì sao chọn HCOM" title="Đối tác tin cậy của nhà bán hàng" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="h-full rounded-3xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-700"><Icon name={r.icon} /></span>
                <h3 className="mt-5 text-lg font-bold text-ink">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-body">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="danh-gia" className="bg-white py-24">
      <div className="container-x">
        <Heading eyebrow="Khách hàng" title="Nhà bán hàng nói gì về HCOM" />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-8 shadow-sm">
                <span aria-hidden="true" className="block h-8 text-6xl font-extrabold leading-[1.1] text-sky-400">“</span>
                <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-ink/90">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-400 font-bold text-white">{t.name.split(" ").pop()?.[0]}</span>
                  <span><span className="block font-bold text-ink">{t.name}</span><span className="text-sm text-slate-body">{t.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="bg-sky-50 py-24">
      <div className="container-x max-w-3xl">
        <Heading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
        <div className="mt-12 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white px-6 py-1 open:shadow-lg open:shadow-brand-600/5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <Icon name="plus" className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-5 leading-relaxed text-slate-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const rows = [
    { icon: "phone", label: "Hotline", items: site.hotlines },
    { icon: "chat", label: "Zalo", items: site.zalos },
    { icon: "mail", label: "Email", items: [{ label: site.email, href: `mailto:${site.email}` }] },
    { icon: "pin", label: "Địa chỉ văn phòng", items: [{ label: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}` }] },
  ];
  return (
    <section id="lien-he" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_20%_0%,rgba(22,119,255,.45),transparent),radial-gradient(40%_50%_at_100%_100%,rgba(255,138,0,.25),transparent)]" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-orange-500">Liên hệ</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">Sẵn sàng tăng trưởng cùng HCOM GROUP?</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">Nhắn Zalo hoặc gọi hotline để nhận tư vấn miễn phí và lộ trình phù hợp cho gian hàng của bạn.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={site.zalos[0].href} target="_blank" rel="noopener noreferrer" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Chat Zalo ngay <Icon name="arrow" className="h-5 w-5" /></a>
            <a href={site.hotlines[0].href} className="glass inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold transition hover:bg-white/15"><Icon name="phone" className="h-5 w-5" />Gọi {site.hotlines[0].label}</a>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ul className="glass space-y-6 rounded-3xl p-8">
            {rows.map((r) => (
              <li key={r.label} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sky-400"><Icon name={r.icon} /></span>
                <div className="min-w-0">
                  <p className="text-sm text-white/60">{r.label}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    {r.items.map((it) => <a key={it.href} href={it.href} {...(r.label === "Zalo" || r.icon === "pin" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="cursor-pointer break-words text-lg font-semibold hover:text-sky-400">{it.label}</a>)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="bang-gia" className="bg-sky-50 py-24">
      <div className="container-x">
        <Heading eyebrow="Bảng giá" title="Bảng giá Livestream AI Shopee" desc="Tối ưu vận hành – Tăng trưởng doanh số vượt trội. Chọn gói phù hợp với quy mô gian hàng của bạn." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {pricing.map((p, i) => (
            <Reveal key={p.name} delay={i * 90} className="h-full">
              <article className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white ${p.popular ? "border-orange-500 shadow-2xl shadow-orange-500/20 xl:-translate-y-3" : "border-line shadow-sm"}`}>
                <div className={`px-6 pb-6 pt-7 text-white ${p.popular ? "bg-gradient-to-br from-brand-700 to-brand-500" : "bg-gradient-to-br from-navy-900 to-brand-700"}`}>
                  <h3 className="text-2xl font-extrabold">Gói {p.name}</h3>
                  <p className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${p.popular ? "bg-orange-500 text-navy-950" : "bg-white/15 text-sky-100"}`}>{p.tag}</p>
                  <p className="mt-5 flex items-baseline gap-1.5"><span className="text-3xl font-extrabold sm:text-4xl">{p.price}đ</span><span className="text-sm text-white/70">/tháng</span></p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="rounded-2xl bg-sky-50 p-4 text-center">
                    <p className="text-2xl font-extrabold text-brand-700">{p.videos} Video AI</p>
                    <p className="text-xs text-slate-body">(01 sản phẩm = 01 video AI)</p>
                  </div>
                  <ul className="mt-5 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink/85"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.6} />{f}</li>
                    ))}
                    {p.extras.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 rounded-xl bg-orange-500/10 px-2.5 py-2 text-[15px] font-semibold text-ink"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" strokeWidth={2.6} />{f}</li>
                    ))}
                  </ul>
                  <a href={site.zalos[0].href} target="_blank" rel="noopener noreferrer" className={`mt-7 flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition hover:-translate-y-0.5 ${p.popular ? "bg-orange-500 text-navy-950 hover:bg-orange-600" : "bg-brand-700 text-white hover:bg-brand-800"}`}>Liên hệ ngay <Icon name="arrow" className="h-4 w-4" /></a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 text-center sm:grid-cols-3">
          {["Công nghệ AI hiện đại", "Tăng doanh số bền vững", "Hỗ trợ chuyên nghiệp 24/7"].map((t) => (
            <p key={t} className="rounded-2xl border border-line bg-white px-4 py-4 text-sm font-bold text-brand-800">{t}</p>
          ))}
        </div>
        <p className="mt-8 text-center text-sm leading-relaxed text-slate-body">Tất cả mức giá trên chưa bao gồm 8% VAT.<br />Có hợp đồng dịch vụ và xuất hóa đơn VAT điện tử. Zalo tư vấn: {site.zalos[0].label}</p>
      </div>
    </section>
  );
}

export function ProblemSolution() {
  return (
    <section id="giai-phap" className="bg-white py-24">
      <div className="container-x">
        <Heading eyebrow="Vì sao cần Livestream AI" title="Từ bài toán của nhà bán hàng đến giải pháp từ HCOM GROUP" />
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="hidden grid-cols-[1fr_56px_1fr] gap-4 px-2 pb-4 text-sm font-bold uppercase tracking-wider md:grid">
            <p className="text-slate-body">Doanh nghiệp của bạn đang gặp phải?</p><span />
            <p className="text-brand-700">Giải pháp Livestream AI từ HCOM GROUP mang lại</p>
          </div>
          <div className="space-y-5">
            {problemSolution.map((r, i) => (
              <Reveal key={r.sTitle} delay={i * 100}>
                <div className="grid items-stretch gap-3 md:grid-cols-[1fr_56px_1fr] md:gap-4">
                  <div className="flex items-start gap-4 rounded-3xl border border-line bg-slate-50 p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-600"><Icon name={r.pIcon} /></span>
                    <p className="text-[17px] leading-relaxed text-ink/80">{r.problem}</p>
                  </div>
                  <div className="flex items-center justify-center text-orange-600" aria-hidden="true"><Icon name="arrow" className="h-7 w-7 rotate-90 md:rotate-0" strokeWidth={2.4} /></div>
                  <div className="flex items-start gap-4 rounded-3xl border border-brand-500/30 bg-gradient-to-br from-sky-50 to-white p-6 shadow-lg shadow-brand-600/5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={r.sIcon} /></span>
                    <div><h3 className="text-lg font-bold text-ink">{r.sTitle}</h3><p className="mt-1.5 leading-relaxed text-slate-body">{r.solution}</p></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center"><a href="#bang-gia" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-orange-600">Xem bảng giá <Icon name="arrow" className="h-5 w-5" /></a></div>
        </div>
      </div>
    </section>
  );
}

function Other({ neutral, children }: { neutral?: boolean; children: React.ReactNode }) {
  return <span className="flex items-start gap-2 text-slate-body"><Icon name={neutral ? "minus" : "xcircle"} className={`mt-0.5 h-5 w-5 shrink-0 ${neutral ? "text-slate-400" : "text-red-500"}`} />{children}</span>;
}
function Hcom({ children }: { children: React.ReactNode }) {
  return <span className="flex items-start gap-2 font-semibold text-ink"><Icon name="checkcircle" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{children}</span>;
}

export function Comparison() {
  return (
    <section id="so-sanh" className="bg-sky-50 py-24">
      <div className="container-x">
        <Heading eyebrow="So sánh" title="Vì sao chọn Livestream AI HCOM GROUP?" desc="Khác biệt rõ ràng giữa hệ thống Livestream AI chính thống của HCOM và dịch vụ thông thường trên thị trường." />
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div className="hidden overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-600/5 md:block">
            <table className="w-full text-left">
              <caption className="sr-only">So sánh Livestream AI HCOM GROUP và dịch vụ thông thường</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[26%] bg-white px-6 py-5 text-sm font-bold uppercase tracking-wider text-slate-body">Tiêu chí đánh giá</th>
                  <th scope="col" className="w-[40%] bg-gradient-to-br from-brand-700 to-brand-500 px-6 py-5 text-white"><span className="block text-lg font-extrabold">HCOM GROUP</span><span className="mt-1 inline-block rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-navy-950">★ Khuyên dùng</span></th>
                  <th scope="col" className="bg-white px-6 py-5 text-lg font-bold text-slate-body">Dịch vụ thông thường</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r.criteria} className="border-t border-line">
                    <th scope="row" className="px-6 py-5 text-[15px] font-bold text-ink"><span className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-brand-700"><Icon name={r.icon} className="h-5 w-5" /></span>{r.criteria}</span></th>
                    <td className="bg-sky-50/70 px-6 py-5 text-[15px]"><Hcom>{r.hcom}</Hcom></td>
                    <td className="px-6 py-5 text-[15px]"><Other neutral={r.otherNeutral}>{r.other}</Other></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-4 md:hidden">
            {comparison.map((r) => (
              <article key={r.criteria} className="overflow-hidden rounded-2xl border border-line bg-white">
                <h3 className="flex items-center gap-3 border-b border-line px-5 py-4 font-bold text-ink"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-brand-700"><Icon name={r.icon} className="h-5 w-5" /></span>{r.criteria}</h3>
                <p className="bg-sky-50/70 px-5 py-3.5"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-brand-700">HCOM GROUP ★</span><Hcom>{r.hcom}</Hcom></p>
                <p className="px-5 py-3.5"><span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-body">Dịch vụ thông thường</span><Other neutral={r.otherNeutral}>{r.other}</Other></p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const stMap: Record<Status, { icon: string; cls: string }> = {
  ok: { icon: "checkcircle", cls: "text-emerald-600" },
  bad: { icon: "xcircle", cls: "text-red-500" },
  warn: { icon: "warn", cls: "text-orange-600" },
};
function Cell({ s, t, strong }: { s: Status; t: string; strong?: boolean }) {
  return <span className={`flex items-start gap-2 ${strong ? "font-semibold text-ink" : "text-slate-body"}`}><Icon name={stMap[s].icon} className={`mt-0.5 h-5 w-5 shrink-0 ${stMap[s].cls}`} />{t}</span>;
}

export function FormComparison() {
  return (
    <section id="hinh-thuc" className="bg-white py-24">
      <div className="container-x">
        <Heading eyebrow="So sánh" title="So sánh các hình thức livestream" desc="Cân đối giữa chi phí, thời lượng phát sóng, tương tác và độ an toàn theo chính sách sàn." />
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div className="hidden overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-600/5 md:block">
            <table className="w-full text-left">
              <caption className="sr-only">So sánh các hình thức livestream</caption>
              <thead>
                <tr>
                  <th scope="col" className="px-6 py-5 text-sm font-bold uppercase tracking-wider text-slate-body">Tiêu chí</th>
                  {formCols.map((c) => (
                    <th key={c.name} scope="col" className={`px-6 py-5 ${c.hcom ? "bg-gradient-to-br from-brand-700 to-brand-500 text-white" : "text-ink"}`}>
                      {c.hcom && <span className="mb-1.5 inline-block rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-navy-950">{c.badge}</span>}
                      <span className="block text-base font-extrabold">{c.name}</span>
                      <span className={`mt-0.5 block text-xs font-medium ${c.hcom ? "text-sky-100" : "text-slate-body"}`}>{c.sub}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {formRows.map((r) => (
                  <tr key={r.criteria} className="border-t border-line">
                    <th scope="row" className="px-6 py-5 text-[15px] font-bold text-ink"><span className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-brand-700"><Icon name={r.icon} className="h-5 w-5" /></span>{r.criteria}</span></th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={`px-6 py-5 text-[15px] ${i === 0 ? "bg-sky-50/70" : ""}`}><Cell s={c.s} t={c.t} strong={i === 0} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-4 md:hidden">
            {formRows.map((r) => (
              <article key={r.criteria} className="overflow-hidden rounded-2xl border border-line bg-white">
                <h3 className="flex items-center gap-3 border-b border-line px-5 py-4 font-bold text-ink"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-brand-700"><Icon name={r.icon} className="h-5 w-5" /></span>{r.criteria}</h3>
                {r.cells.map((c, i) => (
                  <p key={i} className={`px-5 py-3.5 ${i === 0 ? "bg-sky-50/70" : ""}`}>
                    <span className={`mb-1 block text-xs font-bold uppercase tracking-wider ${i === 0 ? "text-brand-700" : "text-slate-body"}`}>{formCols[i].name}{i === 0 ? " ★" : ""}</span>
                    <Cell s={c.s} t={c.t} strong={i === 0} />
                  </p>
                ))}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="4-buoc" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_90%_0%,rgba(25,178,255,.3),transparent),radial-gradient(50%_60%_at_0%_100%,rgba(255,138,0,.18),transparent)]" />
      <div className="container-x">
        <Heading light eyebrow="Quy trình triển khai" title="4 bước lên live, HCOM lo phần còn lại" desc="Triển khai nhanh gọn, minh bạch từng bước — shop chỉ cần gửi thông tin cơ bản và duyệt mẫu trước khi phát sóng." />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="relative">
              <Reveal delay={i * 100} className="h-full">
                <div className={`flex h-full flex-col rounded-3xl p-7 ${s.last ? "bg-gradient-to-br from-brand-600 to-brand-500 ring-2 ring-orange-500" : "glass"}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-extrabold text-white/25">{s.n}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-navy-950"><Icon name={s.icon} /></span>
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-widest text-sky-100/70">Bước {s.n}{s.last ? " • Lên sóng" : ""}</p>
                  <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{s.desc}</p>
                  {s.list && <ul className="mt-3 space-y-1.5">{s.list.map((l) => <li key={l} className="flex items-center gap-2 text-sm font-semibold"><Icon name="check" className="h-4 w-4 text-orange-500" strokeWidth={2.8} />{l}</li>)}</ul>}
                  {s.note && <p className="mt-3 text-sm italic text-sky-100/80">{s.note}</p>}
                  {s.flow && <p className="mt-5 whitespace-pre-line rounded-xl bg-black/25 px-4 py-3 text-sm font-semibold text-orange-500">{s.flow}</p>}
                </div>
              </Reveal>
              {i < steps.length - 1 && <span aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-orange-500 text-navy-950 xl:flex"><Icon name="arrow" className="h-4 w-4" strokeWidth={2.6} /></span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
