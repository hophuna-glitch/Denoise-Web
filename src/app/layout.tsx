import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeNoise Production — Sản xuất hình ảnh tại Hải Phòng",
  description:
    "Studio sản xuất hình ảnh cho doanh nghiệp, F&B, sản phẩm và sự kiện tại Hải Phòng.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="antialiased">{children}</body>
    </html>
  );
}
