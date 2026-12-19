"use client";
import { useMemo, useState } from "react";
import Icon from "./Icon";
import { fmt, toNum, toPct, MoneyField, PctField, Card, type Mode } from "./calc-ui";
import { ttCategories, ttSource, TT_DEFAULT } from "@/lib/tiktok-categories";

type ShopType = "standard" | "mall" | "manual";

// Tiết kiệm phí giao dịch theo tỷ lệ chi tiêu quảng cáo 30 ngày (áp dụng từ 21/10/2026)
const SAVINGS = [
  { v: "0", t: "Dưới 4% chi tiêu QC – tiết kiệm 0%" },
  { v: "0.5", t: "4% – dưới 7% – tiết kiệm 0,5%" },
  { v: "0.7", t: "7% – dưới 10% – tiết kiệm 0,7%" },
  { v: "1", t: "10% – dưới 15% – tiết kiệm 1,0%" },
  { v: "1.2", t: "15% – dưới 20% – tiết kiệm 1,2%" },
  { v: "1.5", t: "Từ 20% – tiết kiệm 1,5%" },
];

const defaults = { name: "", cost: "", profit: "", price: "", commission: "14", tax: "1,5", ads: "", aff: "", ret: "", ops: "", voucher: "", ship: "" };
const RISK = [
  { max: 5, t: "Rủi ro cao", c: "bg-red-100 text-red-700" },
  { max: 10, t: "Trung bình", c: "bg-amber-100 text-amber-800" },
  { max: Infinity, t: "An toàn", c: "bg-emerald-100 text-emerald-700" },
];

export default function TikTokCalculator() {
  const [mode, setMode] = useState<Mode>("price");
  const [type, setType] = useState<ShopType>("standard");
  const [saving, setSaving] = useState("0");
  const [f, setF] = useState(defaults);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState("");
  const set = (k: keyof typeof defaults) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const matches = useMemo(() => { const s = q.trim().toLowerCase(); return ttCategories.filter((x) => !s || x.name.toLowerCase().includes(s)).slice(0, 12); }, [q]);
  const setRate = (n: number) => set("commission")(String(n).replace(".", ","));
  const pickCat = (name: string, t: ShopType = type) => {
    const x = ttCategories.find((y) => y.name === name); if (!x || t === "manual") return;
    setPicked(name); setQ(name); setOpen(false); setRate(x[t]);
  };
  const changeType = (t: ShopType) => {
    setType(t);
    if (t === "manual") return;
    if (picked) pickCat(picked, t); else setRate(TT_DEFAULT[t]);
  };

  const r = useMemo(() => {
    const cost = toNum(f.cost);
    const voucher = toNum(f.voucher);
    const vnd = toNum(f.ship);
    const txRate = Math.max(6 - Number(saving), 0);
    const pcts = [
      { k: "Hoa hồng nền tảng", p: toPct(f.commission) },
      { k: "Phí giao dịch", p: txRate },
      { k: "Hoa hồng Affiliate", p: toPct(f.aff) },
      { k: "Chi phí quảng cáo (Ads)", p: toPct(f.ads) },
      { k: "Dự phòng hoàn hàng", p: toPct(f.ret) },
      { k: "Chi phí vận hành", p: toPct(f.ops) },
      { k: "Thuế của shop (tạm tính)", p: toPct(f.tax) },
    ];
    const rate = pcts.reduce((a, x) => a + x.p, 0) / 100;
    const invalid = rate >= 1;
    const up100 = (n: number) => Math.ceil(n / 100) * 100;
    // R = giá sau chiết khấu của người bán (cơ sở tính phí theo chính sách TikTok Shop)
    const price = mode === "price" ? (invalid ? NaN : up100((cost + toNum(f.profit) + vnd) / (1 - rate) + voucher)) : toNum(f.price);
    const R = price - voucher;
    const lines = [
      ...pcts.map((x) => ({ k: x.k + (x.p ? ` (${String(x.p).replace(".", ",")}%)` : ""), v: (R * x.p) / 100 })),
      { k: "Hoàn vận chuyển / hỗ trợ ship", v: vnd },
    ];
    const totalFee = lines.reduce((a, x) => a + x.v, 0);
    const profit = R - cost - totalFee;
    const breakEven = invalid ? NaN : up100((cost + vnd) / (1 - rate) + voucher);
    const margin = price > 0 ? (profit / price) * 100 : 0;
    return { price, R, lines, totalFee, profit, margin, breakEven, invalid, ready: cost > 0 && (mode === "price" || price > 0) };
  }, [f, mode, saving]);

  const risk = RISK.find((x) => r.margin < x.max)!;
  const reset = () => { setF(defaults); setQ(""); setPicked(""); setType("standard"); setSaving("0"); };
  const copy = async () => {
    const t = `${f.name || "Sản phẩm"} – Giá bán đề xuất: ${fmt(r.price)}đ | Lãi/đơn: ${fmt(r.profit)}đ | Biên lãi: ${r.margin.toFixed(1).replace(".", ",")}% (TikTok Shop – công cụ HCOM GROUP)`;
    try { await navigator.clipboard.writeText(t); } catch {}
  };
  const show = r.ready && !r.invalid;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <div className="space-y-6">
        <div role="tablist" aria-label="Chế độ tính" className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-line">
          {([["price", "Tính giá bán từ lãi mong muốn"], ["profit", "Tính lãi từ giá bán"]] as [Mode, string][]).map(([m, t]) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={`cursor-pointer rounded-xl px-3 py-3 text-sm font-bold transition ${mode === m ? "bg-brand-700 text-white shadow" : "text-slate-body hover:bg-sky-50"}`}>{t}</button>
          ))}
        </div>

        <Card n={1} title="Thông tin sản phẩm">
          <div className="sm:col-span-2">
            <label htmlFor="tt-name" className="mb-1.5 block text-sm font-semibold text-ink">Tên sản phẩm</label>
            <input id="tt-name" value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="VD: Son kem phiên bản mới" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
          </div>
        </Card>

        <Card n={2} title="Ngành hàng & phí hoa hồng" desc={`Nguồn: ${ttSource}`}>
          <div className="grid grid-cols-3 gap-2 sm:col-span-2">
            {([["standard", "Shop thường"], ["mall", "Shop Mall"], ["manual", "Tự nhập %"]] as [ShopType, string][]).map(([t, l]) => (
              <button key={t} type="button" onClick={() => changeType(t)} aria-pressed={type === t} className={`cursor-pointer rounded-xl border px-2 py-3 text-sm font-bold transition ${type === t ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-slate-body hover:bg-sky-50"}`}>{l}</button>
            ))}
          </div>
          {type !== "manual" && (
            <div className="relative sm:col-span-2">
              <label htmlFor="tt-cat" className="mb-1.5 block text-sm font-semibold text-ink">Chọn ngành hàng</label>
              <input id="tt-cat" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} autoComplete="off" placeholder="Nhập tên ngành, VD: mỹ phẩm, thời trang, laptop…" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
              {open && matches.length > 0 && (
                <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-line bg-white py-1 shadow-xl">
                  {matches.map((x) => (<li key={x.name}><button type="button" onClick={() => pickCat(x.name)} className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-sky-50"><span className="font-medium text-ink">{x.name}</span><span className="font-bold text-brand-700">{String(x[type]).replace(".", ",")}%</span></button></li>))}
                </ul>
              )}
              <p className="mt-1 text-xs text-slate-body">Ngành không có trong bảng dùng mức mặc định: {TT_DEFAULT.standard}% (Shop thường), {TT_DEFAULT.mall}% (Mall).</p>
            </div>
          )}
          <div className="sm:col-span-2"><PctField id="tt-commission" label="Phí hoa hồng đang áp dụng" value={f.commission} onChange={set("commission")} hint={type === "manual" ? "Nhập % hoa hồng nền tảng của ngành hàng bạn bán." : "Tự điền khi chọn ngành hàng, vẫn có thể sửa tay."} /></div>
        </Card>

        <Card n={3} title={mode === "price" ? "Giá vốn – Lãi mong muốn" : "Giá vốn – Giá bán"} desc="Hai chỉ số cốt lõi để tính giá bán tối ưu.">
          <MoneyField id="tt-cost" label="Giá vốn / sản phẩm" value={f.cost} onChange={set("cost")} />
          {mode === "price" ? <MoneyField id="tt-profit" label="Lãi mong muốn / đơn" value={f.profit} onChange={set("profit")} /> : <MoneyField id="tt-price" label="Giá bán trên TikTok Shop" value={f.price} onChange={set("price")} />}
        </Card>

        <Card n={4} title="Phí theo mô hình kinh doanh" desc="Các khoản % tính trên giá bán sau chiết khấu của người bán.">
          <div className="sm:col-span-2">
            <label htmlFor="tt-saving" className="mb-1.5 block text-sm font-semibold text-ink">Phí giao dịch 6% – mức tiết kiệm theo chi tiêu quảng cáo</label>
            <select id="tt-saving" value={saving} onChange={(e) => setSaving(e.target.value)} className="w-full cursor-pointer rounded-xl border border-line bg-white px-4 py-3 text-base font-semibold text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15">
              {SAVINGS.map((s) => <option key={s.v} value={s.v}>{s.t}</option>)}
            </select>
            <p className="mt-1 text-xs text-slate-body">Theo tỷ lệ chi tiêu quảng cáo 30 ngày của cửa hàng (chương trình từ 21/10/2026).</p>
          </div>
          <PctField id="tt-ads" label="Phí Ads (%)" value={f.ads} onChange={set("ads")} />
          <PctField id="tt-aff" label="Hoa hồng Affiliate (%)" value={f.aff} onChange={set("aff")} hint="Mức bạn đặt cho nhà sáng tạo, nếu có." />
          <PctField id="tt-ret" label="Dự phòng hoàn hàng (%)" value={f.ret} onChange={set("ret")} />
          <PctField id="tt-ops" label="Vận hành (%)" value={f.ops} onChange={set("ops")} hint="Nhân sự, đóng gói, kho…" />
          <PctField id="tt-tax" label="Thuế của shop (tạm tính)" value={f.tax} onChange={set("tax")} />
          <MoneyField id="tt-voucher" label="Voucher / chiết khấu của shop" value={f.voucher} onChange={set("voucher")} hint="Số tiền giảm cho khách trên mỗi đơn." />
          <MoneyField id="tt-ship" label="Hoàn vận chuyển / hỗ trợ ship" value={f.ship} onChange={set("ship")} />
        </Card>
      </div>

      <aside className="lg:sticky lg:top-24" aria-live="polite">
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-600/10">
          <div className="bg-gradient-to-br from-navy-900 to-brand-600 p-7 text-white">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold uppercase tracking-widest text-sky-100/80">{mode === "price" ? "Giá bán đề xuất" : "Giá bán của bạn"}</p>
              {show && <span className={`rounded-full px-3 py-1 text-xs font-bold ${risk.c}`}>{risk.t}</span>}
            </div>
            <p className="mt-2 text-4xl font-extrabold sm:text-5xl">{show ? `${fmt(r.price)}đ` : "–"}</p>
            <p className="mt-2 text-sm text-white/70">{r.invalid ? "Tổng phí % đang ≥ 100%, hãy kiểm tra lại." : f.name || "Mức giá nên thiết lập trên TikTok Shop"}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-5">
            <div className="rounded-2xl bg-sky-50 p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-body">Lãi thực tế / đơn</p><p className={`mt-1 text-xl font-extrabold ${show && r.profit < 0 ? "text-red-600" : "text-brand-700"}`}>{show ? `${fmt(r.profit)}đ` : "–"}</p></div>
            <div className="rounded-2xl bg-sky-50 p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-body">Biên lãi ròng</p><p className={`mt-1 text-xl font-extrabold ${show && r.margin < 0 ? "text-red-600" : "text-brand-700"}`}>{show ? `${r.margin.toFixed(1).replace(".", ",")}%` : "–"}</p></div>
          </div>
          <div className="px-5 pb-2">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-700">Chi tiết phí sàn</h3>
            <dl className="divide-y divide-line rounded-2xl border border-line">
              {r.lines.map((l) => (
                <div key={l.k} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"><dt className="text-slate-body">{l.k}</dt><dd className="font-semibold text-ink">{show ? `${fmt(l.v)}đ` : "–"}</dd></div>
              ))}
              <div className="flex items-center justify-between gap-3 bg-sky-50 px-4 py-3 text-sm font-extrabold"><dt className="text-brand-700">Tổng phí & chi phí / đơn</dt><dd className="text-brand-700">{show ? `${fmt(r.totalFee)}đ` : "–"}</dd></div>
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"><dt className="text-slate-body">Giá bán hoà vốn</dt><dd className="font-semibold text-ink">{show ? `${fmt(r.breakEven)}đ` : "–"}</dd></div>
            </dl>
          </div>
          <div className="flex gap-3 p-5">
            <button onClick={copy} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-800"><Icon name="check" className="h-4 w-4" />Sao chép kết quả</button>
            <button onClick={reset} className="cursor-pointer rounded-full border border-line px-5 py-3 text-sm font-bold text-ink transition hover:bg-sky-50">Đặt lại</button>
          </div>
        </div>
        <div className="mt-5 rounded-2xl bg-navy-950 p-5 text-white">
          <p className="font-bold">Muốn tối ưu lợi nhuận thực tế?</p>
          <p className="mt-1 text-sm text-white/70">Chuyên viên HCOM GROUP giúp bạn tối ưu giá, quảng cáo và vận hành gian hàng.</p>
          <a href="#lien-he" className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-orange-600">Nhận tư vấn miễn phí <Icon name="arrow" className="h-4 w-4" /></a>
        </div>
      </aside>
    </div>
  );
}
