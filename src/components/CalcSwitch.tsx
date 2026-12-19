export default function CalcSwitch({ active }: { active: "shopee" | "tiktok" }) {
  const items = [["shopee", "/tinh-phi-shopee", "Tính phí Shopee"], ["tiktok", "/tinh-phi-tiktok-shop", "Tính phí TikTok Shop"]] as const;
  return (
    <div role="navigation" aria-label="Chọn sàn" className="mx-auto mb-8 grid max-w-md grid-cols-2 gap-2 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-line">
      {items.map(([k, href, label]) => (
        <a key={k} href={href} aria-current={active === k ? "page" : undefined} className={`cursor-pointer rounded-xl px-3 py-3 text-center text-sm font-bold transition ${active === k ? "bg-brand-700 text-white shadow" : "text-slate-body hover:bg-sky-50"}`}>{label}</a>
      ))}
    </div>
  );
}
