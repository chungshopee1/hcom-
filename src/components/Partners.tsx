import { partners } from "@/lib/site";
import { Heading } from "./Sections";

// Hai hàng logo chạy ngược chiều. Mỗi hàng lặp 4 lần để màn hình rộng không bị hở,
// và animate-marquee dịch đúng 50% (2 lần lặp) nên nối vòng liền mạch.
// Khi người dùng tắt hiệu ứng chuyển động, logo xếp thành lưới đứng yên.
export default function Partners() {
  const half = Math.ceil(partners.length / 2);
  const rows = [partners.slice(0, half), partners.slice(half)];
  return (
    <section id="doi-tac" className="overflow-hidden bg-sky-50 py-24">
      <div className="container-x">
        <Heading eyebrow="Đối tác" title="Đối tác đã và đang hợp tác" desc="Cảm ơn các thương hiệu và gian hàng đã tin tưởng đồng hành cùng HCOM GROUP." />
      </div>
      <div className="mt-12 space-y-4">
        {rows.map((row, r) => (
          <ul
            key={r}
            className={`flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 ${r === 1 ? "[animation-direction:reverse]" : ""}`}
            style={{ animationDuration: "60s" }}
          >
            {[0, 1, 2, 3].flatMap((copy) =>
              row.map((p) => (
                <li
                  key={`${copy}-${p.name}`}
                  aria-hidden={copy > 0 || undefined}
                  className={`mr-4 flex h-24 w-44 shrink-0 items-center justify-center rounded-2xl border border-line bg-white p-4 sm:h-28 sm:w-52 ${copy > 0 ? "motion-reduce:hidden" : ""}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={copy === 0 ? p.name : ""} className="max-h-full max-w-full object-contain" />
                </li>
              )),
            )}
          </ul>
        ))}
      </div>
    </section>
  );
}
