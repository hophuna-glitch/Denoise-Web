import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { getCms } from "@/lib/cms";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Bài viết | DeNoise Production",
  description: "Ghi chép từ studio hình ảnh DeNoise ở Hải Phòng: cách làm phim doanh nghiệp, ảnh F&B, sản phẩm, sự kiện và kinh nghiệm từ dự án thật.",
};

export default async function PostsPage() {
  const [{ content, design }, posts] = await Promise.all([getCms(), getPosts()]);

  return (
    <main className="mx-auto max-w-[1440px] px-3 pb-3 sm:px-5">
      <Nav city={content.city || undefined} sections={design.sections} />

      <section className="px-2 pt-16 sm:px-6 sm:pt-24">
        <h1 className="t-display !text-[clamp(40px,7.5vw,120px)]">Bài viết</h1>
        <p className="mt-6 max-w-[52ch] text-lg text-fg/80">Ghi chép từ những buổi quay, buổi chụp và những dự án studio đã làm ở Hải Phòng.</p>

        {posts.length === 0 ? (
          <div className="mt-16 border-t border-line pt-10">
            <p className="text-muted">Chưa có bài nào được đăng.</p>
          </div>
        ) : (
          <ul className="mt-16 grid gap-x-3 gap-y-14 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/bai-viet/${p.slug}`} className="group block">
                  <Shot tone={p.tone} look src={p.cover} className="aspect-[2.39/1] rounded-[var(--r-card)]" />
                  <p className="t-label mt-5">
                    {[p.sectorTitle, formatDate(p.publishedAt)].filter(Boolean).join(" / ")}
                  </p>
                  <h2 className="t-h3 mt-3 text-balance transition-colors duration-[240ms] group-hover:text-fg/75">{p.title}</h2>
                  {p.excerpt && <p className="mt-3 line-clamp-3 max-w-[48ch] text-[15px] text-muted">{p.excerpt}</p>}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-24 grid gap-8 border-t border-line px-2 py-16 sm:px-6 lg:grid-cols-2 lg:items-end">
        <p className="t-h2">Có dự án cần làm?</p>
        <div className="lg:justify-self-end">
          <Pill href="/#contact">Gửi brief cho chúng tôi</Pill>
        </div>
      </section>

      <Footer />
    </main>
  );
}
