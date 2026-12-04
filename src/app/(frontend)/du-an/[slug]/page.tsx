import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { getCms } from "@/lib/cms";

// Tạo sẵn trang cho mọi dự án khi xuất web tĩnh.
export async function generateStaticParams() {
  const { works } = await getCms();
  return works.map((w) => ({ slug: w.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { works } = await getCms();
  const w = works.find((x) => x.slug === slug);
  if (!w) return { title: "Dự án | DeNoise Production" };
  const title = `${w.title} | DeNoise Production`;
  const description = (w.summary || `${w.sectorTitle} · ${w.client}. Dự án của DeNoise Production, studio quay phim, chụp ảnh tại Hải Phòng.`).slice(0, 155);
  return {
    title,
    description,
    alternates: { canonical: `/du-an/${w.slug}` },
    // Dự án mẫu chưa phải nội dung thật: không để Google lập chỉ mục
    robots: w.sample ? { index: false, follow: true } : undefined,
    openGraph: { type: "article", locale: "vi_VN", siteName: "DeNoise Production", title, description, url: `/du-an/${w.slug}`, images: w.cover ? [{ url: w.cover }] : undefined },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { works, content, design } = await getCms();
  const i = works.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = works[i];
  const next = works[(i + 1) % works.length];

  return (
    <main className="mx-auto max-w-[1440px] px-3 pb-3 sm:px-5">
      <Nav city={content.city || undefined} sections={design.sections} />

      <article className="px-2 pt-16 sm:px-6 sm:pt-24">
        <Link href="/#works" className="t-label press inline-block hover:text-fg">
          ← Tất cả dự án
        </Link>
        <p className="t-label mt-10">
          {w.sectorTitle}
          {w.year !== "—" && ` / ${w.year}`}
          {w.status && ` / ${w.status}`}
        </p>
        <h1 className="t-display mt-5 !text-[clamp(40px,7.5vw,120px)]">{w.title}</h1>
        {w.sample && <p className="mt-5 text-muted">Dự án mẫu. Studio sẽ thay bằng dự án thật cùng ảnh, video và credits.</p>}

        {/* Ảnh gốc / video: không áp look chung */}
        {w.video ? (
          <div className="mt-12 aspect-video overflow-hidden rounded-[var(--r-frame)] bg-black">
            <iframe src={w.video} title={w.title} className="size-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
          </div>
        ) : (
          <Shot tone={w.tone} sample={w.sample} src={w.gallery[0] ?? w.cover} alt={`${w.title}, ${w.client}`} priority className="mt-12 aspect-video rounded-[var(--r-frame)]">
            {!w.gallery[0] && !w.cover && <span className="absolute bottom-4 left-5 t-label !text-fg/70">Video dự án sẽ đặt tại đây</span>}
          </Shot>
        )}

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <dl className="grid content-start gap-6 text-[15px]">
            <div>
              <dt className="t-label">Khách hàng</dt>
              <dd className="mt-1.5">{w.client}</dd>
            </div>
            <div>
              <dt className="t-label">Lĩnh vực</dt>
              <dd className="mt-1.5">{w.sectorTitle}</dd>
            </div>
            {w.credits.length > 0 && (
              <div>
                <dt className="t-label">Credits</dt>
                <dd className="mt-1.5 grid gap-1">
                  {w.credits.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <div>
            <p className="t-label">Brief & cách làm</p>
            <p className="mt-4 max-w-[52ch] text-xl leading-snug text-fg/90">{w.summary}</p>
          </div>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-3">
          {(w.gallery.length ? w.gallery.slice(w.video ? 0 : 1) : [undefined, undefined, undefined]).map((src, k) => (
            <Shot key={k} tone={w.tone} sample={w.sample} src={src} alt={`${w.title}, ${w.client} (${k + 1})`} className="aspect-[4/5] rounded-[var(--r-card)]" />
          ))}
        </div>
      </article>

      <section className="mt-24 grid gap-8 border-t border-line px-2 py-16 sm:px-6 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="t-label">Dự án tiếp theo</p>
          <Link href={`/du-an/${next.slug}`} className="t-h2 press mt-4 block hover:text-fg/80">
            {next.title}
          </Link>
        </div>
        <div className="lg:justify-self-end">
          <Pill href="/#contact">Gửi brief cho chúng tôi</Pill>
        </div>
      </section>

      <Footer />
    </main>
  );
}
