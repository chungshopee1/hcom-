import Icon from "./Icon";

export type Mode = "price" | "profit";

export const fmt = (n: number) => (isFinite(n) ? Math.round(n).toLocaleString("vi-VN") : "–");
export const toNum = (s: string) => {
  const n = parseFloat(s.replace(/\./g, "").replace(",", "."));
  return isFinite(n) ? n : 0;
};
export const toPct = (s: string) => {
  const n = parseFloat(s.replace(",", "."));
  return isFinite(n) ? Math.min(Math.max(n, 0), 100) : 0;
};

export function MoneyField({ id, label, hint, value, onChange }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void }) {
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

export function PctField({ id, label, hint, value, onChange, disabled }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void; disabled?: boolean }) {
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

export function Card({ n, title, desc, children }: { n: number; title: string; desc?: string; children: React.ReactNode }) {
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

