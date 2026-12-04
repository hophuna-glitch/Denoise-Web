import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { WorksGrid } from "@/components/WorksGrid";
import { otherServices, serviceBySlug, services } from "@/content/services";
import { getCms } from "@/lib/cms";
import { abs, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: { absolute: s.title },
    description: s.description,
    alternates: { canonical: `/dich-vu/${s.slug}` },
    openGraph: { type: "website", locale: "vi_VN", siteName: "DeNoise Production", title: s.title, description: s.description, url: abs(`/dich-vu/${s.slug}`) },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const { works, content, design, prices } = await getCms();

  // Tối đa 5 dự án thật đúng lĩnh vực của trang, theo thứ tự kéo thả trong admin
  const related = works.filter((w) => s.sectors.includes(w.sector) && !w.sample).slice(0, 5);
  const rows = prices.rows.filter((r) => r.service === s.slug);
  const steps = (content.steps || []).slice(0, 4);
  const others = services.filter((x) => x.slug !== s.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.h1,
      serviceType: s.nav,
      description: s.description,
      url: abs(`/dich-vu/${s.slug}`),
      provider: { "@id": `${SITE_URL}/#studio` },
      areaServed: { "@type": "City", name: "Hải Phòng" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: abs("/") },
        { "@type": "ListItem", position: 2, name: "Dịch vụ", item: abs("/#services") },
        { "@type": "ListItem", position: 3, name: s.nav, item: abs(`/dich-vu/${s.slug}`) },
      ],
    },
  ];

  const tel = content.phone ? `tel:+84${content.phone.replace(/\D/g, "").replace(/^0/, "")}` : undefined;

  return (
    <main className="mx-auto max-w-[1440px] px-3 pb-3 sm:px-5">
      <JsonLd data={schema} />
      <Nav city={content.city || undefined} sections={design.sections} />

      <article className="px-2 pt-16 sm:px-6 sm:pt-24">
        <nav aria-label="Đường dẫn">
          <Link href="/#services" className="t-label press inline-block hover:text-fg">
            ← Dịch vụ
          </Link>
        </nav>
        <p className="t-label mt-10">Dịch vụ / {s.en}</p>
        <h1 className="t-display mt-5 !text-[clamp(36px,6.4vw,104px)]">{s.h1}</h1>

        <div className="mt-12 grid max-w-[68ch] gap-5 text-xl leading-snug text-fg/90">
          {s.lead.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-10">
          <Pill href={`/bao-gia?dich-vu=${s.slug}`}>Nhận báo giá</Pill>
        </div>

        <section className="mt-20" aria-labelledby="lam-gi">
          <p id="lam-gi" className="t-label">
            / Chúng tôi làm gì
          </p>
          <div className="mt-8 grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {s.deliver.map((d, i) => (
              <div key={d.title} className="border-t border-line py-6">
                <p className="t-label !text-fg/50">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="t-h3 mt-3">{d.title}</h2>
                <p className="mt-2 max-w-[44ch] text-[15px] text-muted">{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20" aria-labelledby="phu-hop">
          <p id="phu-hop" className="t-label">
            / Phù hợp với
          </p>
          <ul className="grid gap-3 text-xl leading-snug">
            {s.fit.map((f) => (
              <li key={f} className="border-t border-line pt-3">
                {f}
              </li>
            ))}
          </ul>
        </section>

        {steps.length > 0 && (
          <section className="mt-20" aria-labelledby="quy-trinh">
            <p id="quy-trinh" className="t-label">
              / Quy trình
            </p>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((st, i) => (
                <li key={st.title} className="border-t border-line pt-4">
                  <p className="t-label !text-fg/50">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="t-h3 mt-3">{st.title}</h3>
                  {st.text && <p className="mt-2 text-[15px] text-muted">{st.text}</p>}
                </li>
              ))}
            </ol>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-20" aria-labelledby="du-an">
            <p id="du-an" className="t-label">
              / Dự án {s.nav.toLowerCase()}
            </p>
            <WorksGrid works={related} />
            <Link href="/#works" className="t-label press mt-8 inline-block hover:text-fg">
              Xem tất cả dự án →
            </Link>
          </section>
        )}

        {rows.length > 0 && (
          <section className="mt-20" aria-labelledby="bang-gia">
            <p id="bang-gia" className="t-label">
              / Bảng giá tham khảo
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="t-label">
                    <th className="border-t border-line py-3 pr-4 font-normal">Hạng mục</th>
                    <th className="border-t border-line py-3 pr-4 font-normal">Bao gồm</th>
                    <th className="border-t border-line py-3 text-right font-normal">Giá</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={`${r.item}-${i}`} className="align-top">
                      <th scope="row" className="border-t border-line py-5 pr-4 text-lg font-semibold">
                        {r.item}
                      </th>
                      <td className="border-t border-line py-5 pr-4 text-[15px] text-muted">{r.detail}</td>
                      <td className="border-t border-line py-5 text-right text-lg font-semibold tabular-nums">{r.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {prices.note && <p className="mt-5 max-w-[62ch] text-sm text-muted">{prices.note}</p>}
          </section>
        )}

        <section className="mt-20" aria-labelledby="hoi-dap">
          <p id="hoi-dap" className="t-label">
            / Câu hỏi thường gặp
          </p>
          <div className="mt-8 max-w-[80ch]">
            {s.faq.map((f) => (
              <details key={f.q} className="group border-t border-line py-5 last:border-b">
                <summary className="press flex cursor-pointer list-none items-start justify-between gap-6 text-xl font-semibold leading-snug">
                  {f.q}
                  <span aria-hidden className="mt-1 shrink-0 font-mono text-base text-muted transition-transform duration-[240ms] group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[64ch] text-[17px] text-fg/80">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-20" aria-labelledby="khac">
          <p id="khac" className="t-label">
            / Dịch vụ khác của DeNoise
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-fg/80">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/dich-vu/${o.slug}`} className="underline decoration-line underline-offset-4 transition-colors duration-[240ms] hover:text-fg hover:decoration-fg">
                  {o.nav}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted">
            {otherServices.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      </article>

      <section className="mt-24 grid gap-8 border-t border-line px-2 py-16 sm:px-6 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="t-label">Bắt đầu</p>
          <p className="t-h2 mt-4">Gửi brief, nhận báo giá</p>
          {content.phone && tel && (
            <a href={tel} className="mt-6 inline-block text-lg text-fg/80 hover:text-fg">
              {content.phone}
            </a>
          )}
        </div>
        <div className="lg:justify-self-end">
          <Pill href={`/bao-gia?dich-vu=${s.slug}`}>Nhận báo giá</Pill>
        </div>
      </section>

      <Footer />
    </main>
  );
}
