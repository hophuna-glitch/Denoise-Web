import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { HeroGrain } from "@/components/HeroGrain";
import { Arrow, DotMark, Wordmark } from "@/components/Mark";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { WorksGrid } from "@/components/WorksGrid";
import { process, sectorCards, sectors, site, works } from "@/content/site";

const latest = works[1];
const [thA, thB, thC] = [works[0], works[2], works[3]];
// Thứ tự grid + độ lệch ở desktop (cột bọc dùng lg:contents)
const order = ["lg:order-1 lg:mt-24", "lg:order-2", "lg:order-3 lg:mt-40", "lg:order-4 lg:mt-12"];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[var(--r-frame)] border border-white/10">
        <Shot tone="steel" className="drift absolute inset-0" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(48% 62% at 82% 72%, rgb(var(--glow) / .34), transparent 72%)" }} aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" aria-hidden />
        <HeroGrain />

        <Nav />

        <div className="relative z-10 px-4 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
          <h1 className="t-display print-grain">
            <span className="block">We do what</span>
            <span className="flex flex-wrap items-center gap-x-[0.18em] sm:pl-[1.1em]">
              we do <DotMark className="inline-block size-[0.7em]" /> best.
            </span>
          </h1>
        </div>

        <div className="relative z-10 grid gap-10 px-4 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-xs text-sm uppercase leading-snug tracking-wide">{site.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill href="/#contact" variant="dark">
                Bắt đầu dự án
              </Pill>
              <Pill href="/#works" variant="white">
                Xem dự án
              </Pill>
            </div>
          </div>

          <div className="flex items-end gap-3 overflow-x-auto pb-1">
            <Link href={`/du-an/${latest.slug}`} className="glass press flex w-[260px] shrink-0 overflow-hidden rounded-2xl text-left">
              <span className="grid w-24 place-items-center bg-black text-fg">
                <Wordmark className="scale-[0.7]" />
              </span>
              <span className="flex flex-1 flex-col justify-between p-3 text-xs">
                <span className="leading-snug">
                  Mới nhất
                  <br />
                  {latest.title}
                  <br />
                  {latest.client}
                </span>
                <span className="mt-6 text-fg/50">Hải Phòng</span>
              </span>
            </Link>
            <Link href={`/du-an/${thA.slug}`} className="relative h-40 w-32 shrink-0 sm:h-44 sm:w-36" aria-label={thA.title}>
              <Shot tone={thA.tone} look className="absolute inset-0 rounded-2xl" />
              <span className="absolute inset-x-3 bottom-3 z-10 text-[11px] leading-tight text-fg/85">Doanh nghiệp · F&amp;B · Sản phẩm · Sự kiện</span>
            </Link>
            <Link href={`/du-an/${thB.slug}`} className="hidden size-32 shrink-0 sm:block" aria-label={thB.title}>
              <Shot tone={thB.tone} look className="size-full rounded-2xl" />
            </Link>
            <Link href={`/du-an/${thC.slug}`} className="hidden size-32 shrink-0 md:block" aria-label={thC.title}>
              <Shot tone={thC.tone} look className="size-full rounded-2xl" />
            </Link>
          </div>
        </div>
      </section>

      {/* LĨNH VỰC */}
      <section id="services" className="px-2 py-24 sm:px-6 lg:py-36">
        <div className="flex justify-between">
          <p className="t-label">/ Lĩnh vực</p>
          <p className="t-label">Director · DOP</p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-12">
          <h2 className="t-h2">
            Bốn mảng,
            <span className="flex items-center gap-[0.2em]">
              <Arrow className="size-[0.8em] shrink-0" /> một tiêu chuẩn
            </span>
          </h2>
          <p className="max-w-xl text-[clamp(20px,1.9vw,26px)] leading-snug lg:justify-self-end">
            Từ nhà máy đến bàn ăn, từ sản phẩm đến sân khấu, <span className="text-muted">chúng tôi làm hình ảnh để bán được hàng, không chỉ để đẹp.</span>
          </p>
        </div>

        {/* Mobile: 2 cột lệch nhau. Desktop: 4 thẻ so le (cột bọc dùng lg:contents, order giữ đúng thứ tự). */}
        <div className="mt-14 flex items-start gap-3 sm:gap-5 lg:mt-16 lg:grid lg:grid-cols-4">
          {[
            [0, 2],
            [1, 3],
          ].map((col, ci) => (
            <div key={ci} className={`flex min-w-0 flex-1 flex-col gap-7 lg:contents ${ci ? "mt-14 sm:mt-20 lg:mt-0" : ""}`}>
              {col.map((i) => {
                const c = sectorCards[i];
                const s = sectors[c.key];
                return (
                  <article key={c.key} className={`group ${order[i]}`}>
                    <Shot tone={s.tone} sample look className="aspect-[3/4] rounded-[20px] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-[0.98] [&>.sample-tag]:hidden sm:[&>.sample-tag]:block">
                      <span className="absolute left-2.5 right-auto top-2.5 z-10 max-w-[calc(100%-20px)] rounded-full border border-white/30 px-2.5 py-[3px] text-[11px] leading-snug backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">{c.kicker}</span>
                      <p className="absolute inset-x-3 bottom-3 z-10 text-xs leading-snug text-fg/90 sm:inset-x-4 sm:bottom-12 sm:text-sm">{s.lead}</p>
                    </Shot>
                    <h3 className="mt-4 text-[clamp(17px,5vw,24px)] font-semibold uppercase leading-none tracking-[-0.02em] sm:mt-5" style={{ fontStretch: "112%" }}>
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-muted sm:text-sm">{c.en}</p>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* DỰ ÁN */}
      <section id="works" className="border-t border-line px-2 py-24 sm:px-6 lg:py-32">
        <p className="t-label">/ Dự án chọn lọc</p>
        <h2 className="t-h2 mt-6">Tác phẩm</h2>
        <WorksGrid />
      </section>

      {/* QUY TRÌNH + SỐ LIỆU */}
      <section id="process" className="border-t border-line px-2 py-24 sm:px-6 lg:py-32">
        <p className="t-label">/ Quy trình</p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p) => (
            <div key={p.no} className="bg-bg p-6 lg:p-8">
              <p className="font-mono text-sm text-muted">{p.no}</p>
              <h3 className="mt-14 text-[30px] font-semibold uppercase leading-none tracking-[-0.02em]" style={{ fontStretch: "108%" }}>
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-10">
          {[
            ["00+", "Dự án đã giao"],
            ["00+", "Thương hiệu đồng hành"],
            ["4", "Mảng chuyên sâu"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="text-[clamp(36px,6vw,72px)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]" style={{ fontStretch: "112%" }}>
                {v}
              </p>
              <p className="mt-2 text-xs text-muted sm:text-sm">{l}</p>
            </div>
          ))}
        </div>
        <p className="t-label mt-5">Số liệu mẫu: studio cập nhật số thật</p>
      </section>

      {/* LIÊN HỆ */}
      <section id="contact" className="relative mb-3 overflow-hidden rounded-[var(--r-frame)] border border-white/10">
        <Shot tone="dusk" className="drift absolute inset-0" />
        <div className="absolute inset-0 bg-black/40" aria-hidden />
        <div className="relative z-10 grid gap-12 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
          <div className="min-w-0">
            <p className="t-label !text-fg/60">/ Liên hệ</p>
            <h2 className="t-h2 mt-6">
              Có brief?
              <br />
              Nói chuyện.
            </h2>
            <div className="mt-10 grid gap-1 text-sm text-fg/80">
              <a href={site.phoneHref} className="w-fit hover:text-fg">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="w-fit hover:text-fg">
                {site.email}
              </a>
              <p>{site.address}</p>
              <a href={site.instagramHref} className="w-fit hover:text-fg">
                Instagram @{site.instagram}
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
