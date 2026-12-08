import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { site } from "@/content/site";
import { getCms } from "@/lib/cms";
import { formatDate, getPost, getPosts, postUrl } from "@/lib/posts";

type Params = { params: Promise<{ slug: string }> };

// Web tĩnh (Cloudflare Pages) cần biết trước mọi đường dẫn bài lúc xuất.
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return { title: "Bài viết | DeNoise Production" };
  const description = p.metaDescription || p.excerpt || undefined;
  return {
    title: p.metaTitle || `${p.title} | DeNoise Production`,
    description,
    alternates: { canonical: postUrl(p.slug) },
    openGraph: {
      type: "article",
      title: p.metaTitle || p.title,
      description,
      url: postUrl(p.slug),
      publishedTime: p.publishedAt,
      modifiedTime: p.updatedAt,
      images: p.cover ? [p.cover] : undefined,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const [{ content, design }, p, all] = await Promise.all([getCms(), getPost(slug), getPosts()]);
  if (!p) notFound();
  const more = all.filter((x) => x.slug !== p.slug).slice(0, 2);

  // Dữ liệu có cấu trúc cho Google: bài viết của studio
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.metaDescription || p.excerpt || undefined,
    datePublished: p.publishedAt,
    dateModified: p.updatedAt,
    image: p.cover ? [p.cover] : undefined,
    mainEntityOfPage: postUrl(p.slug),
    inLanguage: "vi-VN",
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <main className="mx-auto max-w-[1440px] px-3 pb-3 sm:px-5">
      <Nav city={content.city || undefined} sections={design.sections} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <article className="px-2 pt-16 sm:px-6 sm:pt-24">
        <Link href="/bai-viet" className="t-label press inline-block hover:text-fg">
          ← Tất cả bài viết
        </Link>
        <p className="t-label mt-10">{[p.sectorTitle, formatDate(p.publishedAt)].filter(Boolean).join(" / ")}</p>
        <h1 className="t-h2 mt-5 max-w-[22ch] text-balance">{p.title}</h1>
        {p.excerpt && <p className="mt-8 max-w-[52ch] text-xl leading-snug text-fg/90">{p.excerpt}</p>}

        {p.cover && <Shot tone={p.tone} src={p.cover} className="mt-12 aspect-video rounded-[var(--r-frame)]" />}

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_minmax(0,68ch)_1fr]">
          <div className="hidden lg:block" />
          {p.content && <RichText data={p.content} className="prose-dn" />}
        </div>

        {p.related.length > 0 && (
          <div className="mx-auto mt-16 max-w-[68ch] border-t border-line pt-8">
            <p className="t-label">Dự án liên quan</p>
            <ul className="mt-4 grid gap-2">
              {p.related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/du-an/${r.slug}`} className="t-h3 press hover:text-fg/75">
                    {r.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <section className="mt-24 grid gap-8 border-t border-line px-2 py-16 sm:px-6 lg:grid-cols-2 lg:items-end">
        <div>
          {more.length > 0 ? (
            <>
              <p className="t-label">Đọc tiếp</p>
              <ul className="mt-4 grid gap-3">
                {more.map((m) => (
                  <li key={m.slug}>
                    <Link href={`/bai-viet/${m.slug}`} className="t-h3 press block text-balance hover:text-fg/75">
                      {m.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="t-h2">Có dự án cần làm?</p>
          )}
        </div>
        <div className="lg:justify-self-end">
          <Pill href="/#contact">Gửi brief cho chúng tôi</Pill>
        </div>
      </section>

      <Footer />
    </main>
  );
}
