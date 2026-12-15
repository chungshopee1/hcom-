import Icon from "./Icon";
import { site } from "@/lib/site";

const bars = [28, 38, 34, 52, 48, 66, 62, 80, 92];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-950 pb-24 pt-32 text-white md:pb-32 md:pt-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,rgba(25,178,255,.35),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(15,90,216,.55),transparent),linear-gradient(180deg,#04153f,#061f5c)]" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-sky-100">
            <span className="h-2 w-2 rounded-full bg-orange-500" /> Đối tác tăng trưởng cho nhà bán hàng Shopee & TikTok
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Giải pháp số –<br /><span className="text-grad">Tăng trưởng vượt trội</span>
          </h1>
          <p className="mt-3 text-lg font-medium italic text-sky-100/80">{site.sloganEn}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            HCOM GROUP vận hành gian hàng, tối ưu quảng cáo, xử lý vi phạm, Livestream AI và lên Shopee Mall – giúp nhà bán hàng bứt phá doanh thu trên sàn thương mại điện tử.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#lien-he" className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-base font-bold text-navy-950 shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600">
              Nhận tư vấn miễn phí <Icon name="arrow" className="h-5 w-5" />
            </a>
            <a href="#dich-vu" className="glass inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition hover:bg-white/15">Khám phá dịch vụ</a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            {["Chuyên viên phụ trách riêng", "Báo cáo minh bạch", "Cam kết bảo mật"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-sky-400" strokeWidth={2.5} />{t}</li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] animate-float" aria-hidden="true">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-500/30 blur-3xl" />
          <div className="glass rounded-3xl p-6 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-sky-100/60">Doanh thu gian hàng</p>
                <p className="mt-1 text-3xl font-extrabold">+312%</p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">Minh hoạ</span>
            </div>
            <div className="mt-6 flex h-44 items-end gap-2.5">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-600 to-sky-400" style={{ height: `${h}%`, opacity: 0.5 + i * 0.06 }} />
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[["ROAS", "6.8x"], ["Đơn/ngày", "1.2K"], ["Điểm shop", "4.9"]].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/[.07] px-2 py-3">
                  <p className="text-lg font-bold">{v}</p><p className="text-[11px] uppercase tracking-wider text-white/55">{k}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:-left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-navy-950"><Icon name="live" className="h-5 w-5" /></span>
            <div><p className="text-sm font-bold">Livestream AI</p><p className="text-xs text-white/60">Đang phát 24/7</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
