import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { WorksGrid } from "@/components/WorksGrid";
import { clients, process, sectors, site, works, type SectorKey } from "@/content/site";

const latest = works[1];
const strip = [works[0], works[2], works[3]];
const order: SectorKey[] = ["corporate", "fnb", "product", "event", "music"];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
      {/* 1-2. NAV + HERO (poster) */}
      <section className="relative flex min-h-[min(100svh,920px)] flex-col justify-between overflow-hidden rounded-[var(--r-frame)] border border-white/10">
        <Shot tone="steel" className="drift absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(45% 60% at 82% 70%, rgba(226,85,58,.45), transparent 70%)" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" aria-hidden />
        <div className="hero-grain" aria-hidden />

        <Nav overlay />

        <div className="relative z-10 px-4 pt-32 sm:px-8 sm:pt-40">
          <h1 className="t-display">
            <span className="block">We do what</span>
            <span className="block sm:pl-[1.4em]">we do best.</span>
          </h1>
        </div>

        <div className="relative z-10 grid gap-8 px-4 pb-6 pt-12 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-end">
          <div>
            <p className="max-w-[26ch] text-lg leading-snug sm:max-w-[32ch]">{site.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill href="/#works">Xem dự án</Pill>
              <Pill href="/#contact" variant="glass">
                Gửi brief
              </Pill>
            </div>
          </div>

          <div className="flex items-end gap-3 lg:justify-end">
            <Link href={`/du-an/${latest.slug}`} className="glass press group flex w-full max-w-[300px] flex-col justify-between gap-6 rounded-[var(--r-card)] p-4 sm:min-h-[132px]">
              <span className="t-label !text-fg/60">Mới nhất / {latest.status}</span>
              <span>
                <span className="t-h3 block">{latest.title}</span>
                <span className="mt-1 block text-sm text-fg/65">{latest.client}</span>
              </span>
            </Link>
            {strip.map((w) => (
              <Link
                key={w.slug}
                href={`/du-an/${w.slug}`}
                className="press hidden w-[170px] shrink-0 flex-col gap-2 md:flex"
                aria-label={`${w.title}, ${sectors[w.sector].short}`}
              >
                <Shot tone={w.tone} look className="aspect-[2.39/1] rounded-[12px]" />
                <span className="t-label !text-fg/60">{sectors[w.sector].short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KHÁCH ĐÃ ĐỒNG HÀNH */}
      <section className="px-2 py-14 sm:px-6" aria-label="Khách đã đồng hành">
        <p className="t-label">Đã đồng hành cùng</p>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3 text-xl text-fg/85 sm:text-2xl" style={{ fontStretch: "110%", fontWeight: 560 }}>
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      {/* 4. DỰ ÁN */}
      <section id="works" className="border-t border-line px-2 pb-24 pt-20 sm:px-6 lg:pb-36 lg:pt-28">
        <p className="t-label">Dự án chọn lọc</p>
        <h2 className="t-h2 mt-5">Tác phẩm</h2>
        <WorksGrid />
      </section>

      {/* 5. DỊCH VỤ */}
      <section id="services" className="border-t border-line px-2 pb-24 pt-20 sm:px-6 lg:pb-36 lg:pt-28">
        <p className="t-label">Dịch vụ</p>
        <h2 className="t-h2 mt-5 max-w-[16ch]">Làm gì, bàn giao gì</h2>
        <div className="mt-14 divide-y divide-line border-y border-line">
          {order.map((k) => {
            const s = sectors[k];
            return (
              <article key={k} className="grid items-center gap-6 py-8 lg:grid-cols-[1fr_1.3fr_260px] lg:gap-10 lg:py-10">
                <h3 className="text-[clamp(30px,4vw,56px)] font-semibold uppercase leading-none tracking-[-0.02em]" style={{ fontStretch: "112%" }}>
                  {s.title}
                </h3>
                <div>
                  <p className="max-w-[48ch] text-fg/85">{s.lead}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="rounded-full border border-line px-3 py-1 text-sm text-fg/80">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-muted">Phù hợp: {s.fit}</p>
                </div>
                <Shot tone={s.tone} sample look className="aspect-[2.39/1] rounded-[12px] lg:aspect-[4/3]" />
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-muted">Ngoài ra studio nhận workshop quay dựng bằng điện thoại và thu âm cho doanh nghiệp.</p>
      </section>

      {/* 6. QUY TRÌNH */}
      <section id="process" className="border-t border-line px-2 pb-24 pt-20 sm:px-6 lg:pb-36 lg:pt-28">
        <p className="t-label">Quy trình</p>
        <h2 className="t-h2 mt-5 max-w-[18ch]">Khảo sát trước, quay sau</h2>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {process.map((p) => (
            <li key={p.no} className="relative border-t border-fg/60 pt-6">
              <span className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-fg" aria-hidden />
              <p className="t-label">{p.no}</p>
              <h3 className="t-h3 mt-6">{p.title}</h3>
              <p className="mt-3 max-w-[34ch] text-[15px] text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. LIÊN HỆ */}
      <section id="contact" className="relative overflow-hidden rounded-[var(--r-frame)] border border-white/10">
        <Shot tone="dusk" className="drift absolute inset-0" />
        <div className="absolute inset-0 bg-black/55" aria-hidden />
        <div className="relative z-10 grid gap-12 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:p-14">
          <div className="flex flex-col justify-between gap-12">
            <div>
              <p className="t-label !text-fg/60">Liên hệ</p>
              <h2 className="t-h2 mt-5">
                Có brief?
                <br />
                Nói chuyện.
              </h2>
            </div>
            <div className="grid gap-5 text-fg/90">
              <a href={site.phoneHref} className="w-fit text-[clamp(28px,4vw,52px)] font-semibold leading-none tracking-[-0.02em]" style={{ fontStretch: "112%" }}>
                {site.phone}
              </a>
              <div className="grid gap-1 text-[15px]">
                <a href={`mailto:${site.email}`} className="w-fit hover:text-fg">
                  {site.email}
                </a>
                <p>{site.address}</p>
                <a href={site.instagramHref} className="w-fit hover:text-fg">
                  Instagram @{site.instagram}
                </a>
                <p className="text-fg/60">{site.hours}</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
