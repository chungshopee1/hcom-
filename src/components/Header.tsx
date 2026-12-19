"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { solutions, feeTools } from "@/lib/site";

const nav = [
  { href: "/#dich-vu", label: "Dịch vụ" },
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
  const link = `cursor-pointer whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${solid ? "text-slate-body hover:bg-sky-50 hover:text-brand-700" : "text-white/80 hover:bg-white/10 hover:text-white"}`;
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
          {nav.slice(0, 1).map((n) => (
            <a key={n.href} href={n.href} className={link}>{n.label}</a>
          ))}
          <div className="group relative">
            <a href="/giai-phap" className={`${link} inline-flex items-center gap-1`}>Giải pháp <Icon name="plus" className="h-3.5 w-3.5 transition-transform group-hover:rotate-45 group-focus-within:rotate-45" /></a>
            <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-white p-2 shadow-2xl shadow-brand-600/15">
                {solutions.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-sky-50">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={s.icon} className="h-5 w-5" /></span>
                      <span><span className="block text-sm font-bold text-ink">{s.title}</span><span className="block text-xs text-slate-body">{s.price}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="group relative">
            <a href="/tinh-phi-san" className={`${link} inline-flex items-center gap-1`}>Tính phí sàn <Icon name="plus" className="h-3.5 w-3.5 transition-transform group-hover:rotate-45 group-focus-within:rotate-45" /></a>
            <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-white p-2 shadow-2xl shadow-brand-600/15">
                {feeTools.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-sky-50">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-400 text-white"><Icon name={s.icon} className="h-5 w-5" /></span>
                      <span><span className="block text-sm font-bold text-ink">{s.title}</span><span className="block text-xs text-slate-body">{s.price}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {nav.slice(1).map((n) => (
            <a key={n.href} href={n.href} className={link}>{n.label}</a>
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
          {nav.slice(0, 1).map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block cursor-pointer rounded-xl px-3 py-3.5 text-base font-semibold text-ink hover:bg-sky-50">{n.label}</a>
          ))}
          <a href="/giai-phap" onClick={() => setOpen(false)} className="block cursor-pointer rounded-xl px-3 py-3.5 text-base font-semibold text-ink hover:bg-sky-50">Giải pháp</a>
          <div className="mb-1 ml-3 border-l-2 border-sky-100 pl-2">
            {solutions.map((s) => (
              <a key={s.href} href={s.href} onClick={() => setOpen(false)} className="block cursor-pointer rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-body hover:bg-sky-50 hover:text-brand-700">{s.title}</a>
            ))}
          </div>
          <a href="/tinh-phi-san" onClick={() => setOpen(false)} className="block cursor-pointer rounded-xl px-3 py-3.5 text-base font-semibold text-ink hover:bg-sky-50">Tính phí sàn</a>
          <div className="mb-1 ml-3 border-l-2 border-sky-100 pl-2">
            {feeTools.map((s) => (
              <a key={s.href} href={s.href} onClick={() => setOpen(false)} className="block cursor-pointer rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-body hover:bg-sky-50 hover:text-brand-700">{s.title}</a>
            ))}
          </div>
          {nav.slice(1).map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block cursor-pointer rounded-xl px-3 py-3.5 text-base font-semibold text-ink hover:bg-sky-50">{n.label}</a>
          ))}
          <a href="#lien-he" onClick={() => setOpen(false)} className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3.5 font-bold text-navy-950">Nhận tư vấn miễn phí</a>
        </nav>
      )}
    </header>
  );
}
