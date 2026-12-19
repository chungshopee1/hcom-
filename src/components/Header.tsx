"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const nav = [
  { href: "/#dich-vu", label: "Dịch vụ" },
  { href: "/livestream-ai", label: "Bảng giá Livestream AI" },
  { href: "/tinh-phi-shopee", label: "Tính phí Shopee" },
  { href: "/#quy-trinh", label: "Quy trình" },
  { href: "/#vi-sao", label: "Vì sao chọn HCOM" },
  { href: "/#faq", label: "Hỏi đáp" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? "bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="/" className="flex items-center gap-2.5" aria-label="HCOM GROUP – Trang chủ">
          <span className="flex h-10 w-12 items-center justify-center rounded-xl bg-white px-1 shadow-sm ring-1 ring-black/5">
            <Image src="/logo-mark.png" alt="" width={48} height={32} className="h-8 w-auto" priority />
          </span>
          <span className={`text-lg font-extrabold tracking-tight transition-colors ${solid || open ? "text-brand-800" : "text-white"}`}>
            HCOM <span className="text-orange-500">GROUP</span>
          </span>
        </a>
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Điều hướng chính">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${solid ? "text-slate-body hover:bg-sky-50 hover:text-brand-700" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#lien-he" className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30 sm:inline-flex">
            Nhận tư vấn miễn phí <Icon name="arrow" className="h-4 w-4" />
          </a>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Đóng menu" : "Mở menu"} className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full xl:hidden ${solid || open ? "text-brand-800" : "text-white"}`}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-white px-5 pb-6 pt-3 xl:hidden" aria-label="Menu di động">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block cursor-pointer rounded-xl px-3 py-3.5 text-base font-semibold text-ink hover:bg-sky-50">{n.label}</a>
          ))}
          <a href="#lien-he" onClick={() => setOpen(false)} className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3.5 font-bold text-navy-950">Nhận tư vấn miễn phí</a>
        </nav>
      )}
    </header>
  );
}
