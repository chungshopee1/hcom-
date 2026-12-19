import Image from "next/image";
import Icon from "./Icon";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="bg-navy-950 pb-10 pt-4 text-white/70">
        <div className="container-x border-t border-white/10 pt-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-16 items-center justify-center rounded-2xl bg-white p-1.5"><Image src="/logo-mark.png" alt="HCOM GROUP" width={64} height={44} className="h-10 w-auto" /></span>
              <div>
                <p className="text-lg font-extrabold text-white">{site.legalName}</p>
                <p className="text-sm">{site.slogan}</p>
                <p className="text-sm italic">{site.sloganEn}</p>
              </div>
            </div>
            <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a className="cursor-pointer hover:text-white" href="/#dich-vu">Dịch vụ</a>
              <a className="cursor-pointer hover:text-white" href="/livestream-ai">Bảng giá Livestream AI</a>
              <a className="cursor-pointer hover:text-white" href="/tinh-phi-san">Tính phí sàn</a>
              <a className="cursor-pointer hover:text-white" href="/tinh-phi-shopee">Tính phí Shopee</a>
              <a className="cursor-pointer hover:text-white" href="/tinh-phi-tiktok-shop">Tính phí TikTok Shop</a>
              <a className="cursor-pointer hover:text-white" href="/giai-phap">Giải pháp</a>
              <a className="cursor-pointer hover:text-white" href="/dich-vu-tang-follow">Tăng follow</a>
              <a className="cursor-pointer hover:text-white" href="/dich-vu-van-hanh-shopee">Vận hành Shopee</a>
              <a className="cursor-pointer hover:text-white" href="/xay-dung-shop-shopee">Xây dựng shop Shopee</a>
              <a className="cursor-pointer hover:text-white" href="/quang-cao-shopee">Care quảng cáo Shopee</a>
              <a className="cursor-pointer hover:text-white" href="/#faq">Hỏi đáp</a>
              <a className="cursor-pointer hover:text-white" href="#lien-he">Liên hệ</a>
            </nav>
          </div>
          <p className="mt-10 text-sm">© 2026 {site.legalName}. Bảo lưu mọi quyền.</p>
        </div>
      </footer>
      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
        <a href={site.zalos[0].href} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo" className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-sm font-extrabold text-white shadow-xl shadow-brand-600/40 transition hover:scale-105">Zalo</a>
        <a href={site.hotlines[0].href} aria-label={`Gọi ${site.hotlines[0].label}`} className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-orange-500 text-navy-950 shadow-xl shadow-orange-500/40 transition hover:scale-105"><Icon name="phone" className="h-6 w-6" /></a>
      </div>
    </>
  );
}
