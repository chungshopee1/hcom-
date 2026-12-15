import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const font = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-be-vietnam", display: "swap" });

const title = `${site.name} – ${site.slogan}`;
const description = "HCOM GROUP hỗ trợ nhà bán hàng Shopee & TikTok: vận hành gian hàng, tối ưu quảng cáo, xử lý vi phạm shop, Livestream AI và lên Shopee Mall. Digital Solutions – Exceptional Growth.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title, description,
  keywords: ["HCOM GROUP", "vận hành gian hàng Shopee", "TikTok Shop", "tối ưu quảng cáo Shopee", "xử lý vi phạm shop", "livestream AI Shopee", "lên Shopee Mall"],
  openGraph: { title, description, url: site.url, siteName: site.name, locale: "vi_VN", type: "website", images: [{ url: "/logo-full.png", width: 820, height: 690 }] },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#04153f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: site.legalName, url: site.url, logo: `${site.url}/logo-full.png`, slogan: site.slogan, email: site.email, telephone: site.hotlines.map((h) => h.label), address: { "@type": "PostalAddress", streetAddress: "298/137 Ngọc Hồi, xã Đại Thanh", addressLocality: "Hà Nội", addressCountry: "VN" } };
  return (
    <html lang="vi" className={font.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
