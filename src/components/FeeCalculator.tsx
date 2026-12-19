"use client";
import { useMemo, useState } from "react";
import Icon from "./Icon";
import { categories, categoriesSource } from "@/lib/shopee-categories";

type Mode = "price" | "profit";

const fmt = (n: number) => (isFinite(n) ? Math.round(n).toLocaleString("vi-VN") : "–");
const toNum = (s: string) => {
  const n = parseFloat(s.replace(/\./g, "").replace(",", "."));
  return isFinite(n) ? n : 0;
};
const toPct = (s: string) => {
  const n = parseFloat(s.replace(",", "."));
  return isFinite(n) ? Math.min(Math.max(n, 0), 100) : 0;
};

function MoneyField({ id, label, hint, value, onChange }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>
      <div className="flex items-center rounded-xl border border-line bg-white focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15">
        <input id={id} inputMode="numeric" autoComplete="off" placeholder="0" value={value}
          onChange={(e) => { const d = e.target.value.replace(/\D/g, ""); onChange(d ? Number(d).toLocaleString("vi-VN") : ""); }}
          className="w-full min-w-0 bg-transparent px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400" />
        <span className="pr-4 text-sm font-semibold text-slate-body">đ</span>
      </div>
      {hint && <p className="mt-1 text-xs text-slate-body">{hint}</p>}
    </div>
  );
}

function PctField({ id, label, hint, value, onChange, disabled }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  return (
    <div className={disabled ? "opacity-50" : ""}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>
      <div className="flex items-center rounded-xl border border-line bg-white focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15">
        <input id={id} inputMode="decimal" autoComplete="off" disabled={disabled} placeholder="0" value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ""))}
          className="w-full min-w-0 bg-transparent px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400" />
        <span className="pr-4 text-sm font-semibold text-slate-body">%</span>
      </div>
      {hint && <p className="mt-1 text-xs text-slate-body">{hint}</p>}
    </div>
  );
}

function Card({ n, title, desc, children }: { n: number; title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-extrabold text-white">{n}</span>
        <div><h2 className="text-lg font-extrabold uppercase tracking-wide text-ink">{title}</h2>{desc && <p className="mt-0.5 text-sm text-slate-body">{desc}</p>}</div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

const defaults = { name: "", cost: "", profit: "", price: "", fixed: "", payment: "6", voucher: "5,5", tax: "1,5", ads: "", infra: "3.000", ship: "", other: "" };
const VOUCHER_CAP = 50000; // Voucher Xtra: tối đa 50.000đ / sản phẩm

export default function FeeCalculator() {
  const [mode, setMode] = useState<Mode>("price");
  const [useVoucher, setUseVoucher] = useState(false);
  const [f, setF] = useState(defaults);
  const [shopType, setShopType] = useState<"normal" | "mall">("normal");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState("");
  const matches = useMemo(() => { const s = q.trim().toLowerCase(); return categories.filter((x) => !s || x.name.toLowerCase().includes(s)).slice(0, 12); }, [q]);
  const pickCat = (name: string, type: "normal" | "mall" = shopType) => { const x = categories.find((y) => y.name === name); if (!x) return; setPicked(name); setQ(name); setOpen(false); setF((s) => ({ ...s, fixed: String(x[type]).replace(".", ",") })); };
  const set = (k: keyof typeof defaults) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const r = useMemo(() => {
    const cost = toNum(f.cost);
    const vnd = toNum(f.infra) + toNum(f.ship) + toNum(f.other);
    const pcts = [
      { k: "Phí cố định (theo ngành hàng)", p: toPct(f.fixed) },
      { k: "Phí thanh toán", p: toPct(f.payment) },
      { k: "Voucher Xtra", p: useVoucher ? toPct(f.voucher) : 0 },
      { k: "Thuế của shop (tạm tính)", p: toPct(f.tax) },
      { k: "Chi phí quảng cáo", p: toPct(f.ads) },
    ];
    const rate = pcts.reduce((a, x) => a + x.p, 0) / 100;
    const vRate = pcts[2].p / 100;
    const invalid = rate >= 1;
    // Giá bán để thu về `base`, có tính trần Voucher Xtra
    const solve = (base: number) => {
      const p1 = base / (1 - rate);
      if (vRate > 0 && p1 * vRate > VOUCHER_CAP) return (base + VOUCHER_CAP) / (1 - (rate - vRate));
      return p1;
    };
    const up100 = (n: number) => Math.ceil(n / 100) * 100;
    let price = 0;
    if (mode === "price") {
      price = invalid ? NaN : up100(solve(cost + toNum(f.profit) + vnd));
    } else price = toNum(f.price);
    const lines = [
      ...pcts.map((x, i) => ({ k: x.k + (x.p ? ` (${x.p}%)` : "") + (i === 2 && x.p ? " – tối đa 50.000đ" : ""), v: i === 2 ? Math.min((price * x.p) / 100, VOUCHER_CAP) : (price * x.p) / 100 })),
      { k: "Phí hạ tầng / đơn", v: toNum(f.infra) },
      { k: "Phí vận chuyển / PiShip", v: toNum(f.ship) },
      { k: "Chi phí khác / đơn", v: toNum(f.other) },
    ];
    const totalFee = lines.reduce((a, x) => a + x.v, 0);
    const profit = price - cost - totalFee;
    const breakEven = invalid ? NaN : up100(solve(cost + vnd));
    return { price, lines, totalFee, profit, margin: price > 0 ? (profit / price) * 100 : 0, breakEven, invalid, ready: cost > 0 && (mode === "price" || price > 0) };
  }, [f, mode, useVoucher]);

  const reset = () => { setF(defaults); setUseVoucher(false); setQ(""); setPicked(""); };
  const copy = async () => {
    const t = `${f.name || "Sản phẩm"} – Giá bán đề xuất: ${fmt(r.price)}đ | Lãi/đơn: ${fmt(r.profit)}đ | Biên lãi: ${r.margin.toFixed(1).replace(".", ",")}% (tính bằng công cụ HCOM GROUP)`;
    try { await navigator.clipboard.writeText(t); } catch {}
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <div className="space-y-6">
        <div role="tablist" aria-label="Chế độ tính" className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-line">
          {([["price", "Tính giá bán từ lãi mong muốn"], ["profit", "Tính lãi từ giá bán"]] as [Mode, string][]).map(([m, t]) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={`cursor-pointer rounded-xl px-3 py-3 text-sm font-bold transition ${mode === m ? "bg-brand-700 text-white shadow" : "text-slate-body hover:bg-sky-50"}`}>{t}</button>
          ))}
        </div>

        {categories.length > 0 && (
          <Card n={1} title="Ngành hàng & phí cố định" desc={categoriesSource ? "Nguồn: " + categoriesSource : "Chọn loại shop, sau đó tìm ngành hàng để tự áp phí cố định."}>
            <div className="grid grid-cols-2 gap-2 sm:col-span-2">
              {([["normal", "Shop thường"], ["mall", "Shopee Mall"]] as const).map(([t, l]) => (
                <button key={t} type="button" onClick={() => { setShopType(t); if (picked) pickCat(picked, t); }} aria-pressed={shopType === t} className={"cursor-pointer rounded-xl border px-3 py-3 text-sm font-bold transition " + (shopType === t ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-slate-body hover:bg-sky-50")}>{l}</button>
              ))}
            </div>
            <div className="relative sm:col-span-2">
              <label htmlFor="cat" className="mb-1.5 block text-sm font-semibold text-ink">Chọn ngành hàng</label>
              <input id="cat" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} autoComplete="off" placeholder="Nhập tên ngành, VD: thời trang, mỹ phẩm…" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
              {open && matches.length > 0 && (
                <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-line bg-white py-1 shadow-xl">
                  {matches.map((x) => (<li key={x.name}><button type="button" onClick={() => pickCat(x.name)} className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-sky-50"><span className="font-medium text-ink">{x.name}</span><span className="font-bold text-brand-700">{String(x[shopType]).replace(".", ",")}%</span></button></li>))}
                </ul>
              )}
            </div>
          </Card>
        )}
        <Card n={categories.length > 0 ? 2 : 1} title="Thông tin sản phẩm">
          <div className="sm:col-span-2">
            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">Tên sản phẩm</label>
            <input id="name" value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="VD: Áo thun nam cổ tròn" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
          </div>
        </Card>

        <Card n={categories.length > 0 ? 3 : 2} title={mode === "price" ? "Giá vốn – Lãi mong muốn" : "Giá vốn – Giá bán"} desc="Hai chỉ số cốt lõi để tính giá bán tối ưu.">
          <MoneyField id="cost" label="Giá vốn / sản phẩm" value={f.cost} onChange={set("cost")} />
          {mode === "price" ? <MoneyField id="profit" label="Lãi mong muốn / đơn" value={f.profit} onChange={set("profit")} /> : <MoneyField id="price" label="Giá bán trên Shopee" value={f.price} onChange={set("price")} />}
        </Card>

        <Card n={categories.length > 0 ? 4 : 3} title="Phí theo % giá bán" desc="Phí đã bao gồm thuế GTGT 8% theo biểu phí Shopee. Điều chỉnh theo chương trình shop tham gia.">
          <PctField id="fixed" label="Phí cố định (theo ngành hàng)" value={f.fixed} onChange={set("fixed")} hint="Chọn ngành hàng ở bước 1 để tự điền, hoặc nhập thủ công." />
          <PctField id="payment" label="Phí thanh toán" value={f.payment} onChange={set("payment")} />
          <div>
            <PctField id="voucher" label="Gói Voucher Xtra" hint="5,5% giá trị sản phẩm, tối đa 50.000đ." value={f.voucher} onChange={set("voucher")} disabled={!useVoucher} />
            <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm font-medium text-ink"><input type="checkbox" checked={useVoucher} onChange={(e) => setUseVoucher(e.target.checked)} className="h-4 w-4 accent-[#0b44b8]" />Shop có tham gia Voucher Xtra</label>
          </div>
          <PctField id="tax" label="Thuế của shop (tạm tính)" value={f.tax} onChange={set("tax")} />
          <PctField id="ads" label="Chi phí quảng cáo (% giá bán)" value={f.ads} onChange={set("ads")} hint="Shopee Ads / affiliate, nếu có." />
        </Card>

        <Card n={categories.length > 0 ? 5 : 4} title="Chi phí cố định / đơn" desc="Các khoản tính theo số tiền trên mỗi đơn hàng.">
          <MoneyField id="infra" label="Phí hạ tầng" hint="Shopee hiện thu 3.000đ/đơn." value={f.infra} onChange={set("infra")} />
          <MoneyField id="ship" label="Phí vận chuyển / PiShip" hint="PiShip: 2.700đ/đơn nếu shop tham gia." value={f.ship} onChange={set("ship")} />
          <MoneyField id="other" label="Chi phí khác (đóng gói, tem…)" value={f.other} onChange={set("other")} />
        </Card>
      </div>

      <aside className="lg:sticky lg:top-24" aria-live="polite">
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-600/10">
          <div className="bg-gradient-to-br from-navy-900 to-brand-600 p-7 text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-sky-100/80">{mode === "price" ? "Giá bán đề xuất" : "Giá bán của bạn"}</p>
            <p className="mt-2 text-4xl font-extrabold sm:text-5xl">{r.ready && !r.invalid ? `${fmt(r.price)}đ` : "–"}</p>
            <p className="mt-2 text-sm text-white/70">{r.invalid ? "Tổng phí % đang ≥ 100%, hãy kiểm tra lại." : f.name || "Mức giá nên thiết lập trên sàn Shopee"}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-5">
            <div className="rounded-2xl bg-sky-50 p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-body">Lãi thực tế / đơn</p><p className={`mt-1 text-xl font-extrabold ${r.ready && r.profit < 0 ? "text-red-600" : "text-brand-700"}`}>{r.ready && !r.invalid ? `${fmt(r.profit)}đ` : "–"}</p></div>
            <div className="rounded-2xl bg-sky-50 p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-body">Biên lãi ròng</p><p className={`mt-1 text-xl font-extrabold ${r.ready && r.margin < 0 ? "text-red-600" : "text-brand-700"}`}>{r.ready && !r.invalid ? `${r.margin.toFixed(1).replace(".", ",")}%` : "–"}</p></div>
          </div>
          <div className="px-5 pb-2">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-700">Chi tiết phí sàn</h3>
            <dl className="divide-y divide-line rounded-2xl border border-line">
              {r.lines.map((l) => (
                <div key={l.k} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"><dt className="text-slate-body">{l.k}</dt><dd className="font-semibold text-ink">{r.ready && !r.invalid ? `${fmt(l.v)}đ` : "–"}</dd></div>
              ))}
              <div className="flex items-center justify-between gap-3 bg-sky-50 px-4 py-3 text-sm font-extrabold"><dt className="text-brand-700">Tổng phí & chi phí / đơn</dt><dd className="text-brand-700">{r.ready && !r.invalid ? `${fmt(r.totalFee)}đ` : "–"}</dd></div>
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"><dt className="text-slate-body">Giá bán hoà vốn</dt><dd className="font-semibold text-ink">{r.ready && !r.invalid ? `${fmt(r.breakEven)}đ` : "–"}</dd></div>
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
