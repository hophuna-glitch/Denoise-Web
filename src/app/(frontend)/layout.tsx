import type { Metadata } from "next";
import "./globals.css";
import { getCms } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "DeNoise Production | Quay phim, chụp ảnh tại Hải Phòng",
  description: "Studio quay phim, chụp ảnh tại Hải Phòng: clip và TVC doanh nghiệp, ảnh sản phẩm, F&B, sự kiện, Music Video. We do what we do best.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "DeNoise Production",
    title: "DeNoise Production | Quay phim, chụp ảnh tại Hải Phòng",
    description: "Clip và TVC doanh nghiệp, ảnh sản phẩm, F&B, sự kiện, Music Video tại Hải Phòng.",
    url: "/",
  },
};

// Khi chạy `npm run dev`, mỗi lần tải trang đều đọc lại admin nên sửa là thấy ngay.
// Bản đăng lên Cloudflare là web tĩnh, xuất từ admin bằng `npm run export` (xem docs/publish-guide.md).

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { design } = await getCms();
  return (
    <html lang="vi" data-font={design.font} style={{ "--glow": design.accent, "--k": String(design.look) } as React.CSSProperties}>
      <body className="look-on antialiased">{children}</body>
    </html>
  );
}
