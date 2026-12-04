import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { QuoteForm } from "@/components/QuoteForm";
import { getCms } from "@/lib/cms";
import { abs } from "@/lib/seo";

const title = "Báo giá quay phim, chụp ảnh Hải Phòng | DeNoise Production";
const description = "Gửi yêu cầu báo giá quay chụp doanh nghiệp, ảnh sản phẩm F&B, sự kiện, Music Video tại Hải Phòng. Mỗi dịch vụ có bộ câu hỏi riêng.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/bao-gia" },
  openGraph: { type: "website", locale: "vi_VN", siteName: "DeNoise Production", title, description, url: abs("/bao-gia") },
};

export default async function QuotePage() {
  const { content, design, prices } = await getCms();
  return (
    <main className="mx-auto max-w-[1440px] px-3 pb-3 sm:px-5">
      <Nav city={content.city || undefined} sections={design.sections} />
      <section className="px-2 pb-24 pt-16 sm:px-6 sm:pt-24">
        <p className="t-label">/ Báo giá</p>
        <h1 className="t-display mt-5 !text-[clamp(40px,7.5vw,120px)]">Nhận báo giá</h1>
        <QuoteForm email={content.email || undefined} prices={prices.rows} note={prices.note || undefined} />
      </section>
      <Footer />
    </main>
  );
}
