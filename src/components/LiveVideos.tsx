"use client";
import { useEffect, useRef, useState } from "react";
import { liveVideos } from "@/lib/site";

export default function LiveVideos() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const current = liveVideos[index];

  const play = () => { if (visible.current) ref.current?.play().catch(() => {}); };

  // Tự phát (tắt tiếng – trình duyệt chỉ cho tự phát khi tắt tiếng) lúc cuộn tới, dừng khi cuộn đi
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="video" className="bg-white py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-700">Video thực tế</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">Phiên Live AI của khách hàng</h2>
          <p className="mt-4 text-lg text-slate-body">Xem người mẫu AI giới thiệu sản phẩm trên gian hàng Shopee.</p>
        </div>
        <div className="mx-auto mt-12 aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-3xl border border-line bg-navy-950 shadow-xl shadow-brand-600/15">
          <video
            ref={ref}
            src={current.video}
            poster={current.poster}
            controls
            playsInline
            preload="metadata"
            aria-label="Video phiên Live AI của khách hàng"
            onLoadedMetadata={play}
            onEnded={() => setIndex((i) => (i + 1) % liveVideos.length)}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
