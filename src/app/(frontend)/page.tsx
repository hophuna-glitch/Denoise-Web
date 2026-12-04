import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { HeroGrain } from "@/components/HeroGrain";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, DotMark } from "@/components/Mark";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { WorksGrid } from "@/components/WorksGrid";
import { serviceForSector, services } from "@/content/services";
import { sectors } from "@/content/site";
import { getCms, type Cms } from "@/lib/cms";
import { localBusiness } from "@/lib/seo";

// Thứ tự grid + độ lệch ở desktop (cột bọc dùng lg:contents)
const order = ["lg:order-1 lg:mt-24", "lg:order-2", "lg:order-3 lg:mt-40", "lg:order-4 lg:mt-12"];

export default async function Home() {
  const cms = await getCms();
  const { content: c, design } = cms;
  // "We do what" -> "We" | "do" | "what"
  const [w1 = "", w2 = "", ...rest] = (c.headline1 || "").split(/\s+/);
  const w3 = rest.join(" ");

  const blocks: Record<string, React.ReactNode> = {
    services: <Services key="services" cms={cms} />,
    works: <Works key="works" cms={cms} />,
    process: <Process key="process" cms={cms} />,
    contact: <Contact key="contact" cms={cms} />,
  };

  return (
    <main className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
      <JsonLd data={localBusiness({ phone: c.phone || undefined, email: c.email || undefined, address: c.address || undefined, instagram: c.instagram || undefined })} />
      {/* HERO · hướng A: lưới poster, chữ thường đánh số. Chữ lấy từ admin (Nội dung trang chủ > Hero). */}
      <section className="hero-a relative flex min-h-[min(100svh,920px)] flex-col overflow-hidden rounded-[var(--r-frame)]">
        <HeroGrain {...design.grain} />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-4 w-px bg-[var(--rule)] sm:left-8 lg:left-14" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-4 w-px bg-[var(--rule)] sm:right-8 lg:right-14" />

        <Nav grid city={c.city || undefined} sections={design.sections} />

        <h1 aria-label={`${c.headline1} ${c.headline2a} ${c.headline2b}`} className="poster relative z-10 mt-8 px-4 sm:mt-12 sm:px-8 lg:px-14">
          <div className="row">
            <span className="w">
              {w1}
              <span className="idx">(01)</span>
            </span>
            <span className="w top">
              <span className="idx">(02)</span>
              {w2}
            </span>
          </div>
          <div className="row split">
            <span className="w">
              {w3}
              <span className="idx">(03)</span>
            </span>
            <span className="w pre">
              <span className="idx">(04)</span>
              {c.headline2a}
            </span>
          </div>
          <div className="row">
            <span className="hidden max-w-[300px] flex-col gap-4 pb-6 text-base font-normal leading-snug tracking-normal text-[var(--frost)] sm:flex">
              <span>{c.intro}</span>
              <span className="text-sm text-[var(--mist)]">Director · DOP · 2026</span>
            </span>
            <span className="ml-auto inline-flex items-end gap-[0.1em]">
              <DotMark className="mb-[0.1em] size-[0.33em] text-[var(--frost)]" />
              <span className="w top">
                <span className="idx">(05)</span>
                {c.headline2b}
              </span>
            </span>
          </div>
        </h1>

        <div className="relative z-10 mt-auto flex flex-col gap-6 px-4 pb-6 pt-10 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-8 lg:px-14 lg:pb-11">
          <p className="max-w-xs text-sm leading-snug text-[var(--frost)] sm:hidden">{c.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Pill href="/#contact" variant="ink">
              {c.ctaPrimary}
            </Pill>
            <Pill href="/#works" variant="frost">
              {c.ctaSecondary}
            </Pill>
          </div>
        </div>
      </section>

      {design.sections.map((s) => blocks[s])}

      <Footer />
    </main>
  );
}

function Services({ cms }: { cms: Cms }) {
  const c = cms.content;
  const cards = (c.cards || []).slice(0, 4);
  // Mobile: 2 cột lệch nhau (thẻ 1,3 | 2,4). Desktop: 4 thẻ so le theo thứ tự trong admin.
  const cols = [cards.map((_, i) => i).filter((i) => i % 2 === 0), cards.map((_, i) => i).filter((i) => i % 2 === 1)];
  return (
    <section id="services" className="px-2 py-24 sm:px-6 lg:py-36">
      <div className="flex justify-between">
        <p className="t-label">/ Lĩnh vực</p>
        <p className="t-label">Director · DOP</p>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-12">
        <h2 className="t-h2">
          {c.servicesH1}
          <span className="flex items-center gap-[0.2em]">
            <Arrow className="size-[0.8em] shrink-0" /> {c.servicesH2}
          </span>
        </h2>
        <p className="max-w-xl text-[clamp(20px,1.9vw,26px)] leading-snug lg:justify-self-end">
          {c.servicesLead} <span className="text-muted">{c.servicesLeadMuted}</span>
        </p>
      </div>

      <div className="mt-14 flex items-start gap-3 sm:gap-5 lg:mt-16 lg:grid lg:grid-cols-4">
        {cols.map((col, ci) => (
          <div key={ci} className={`flex min-w-0 flex-1 flex-col gap-7 lg:contents ${ci ? "mt-14 sm:mt-20 lg:mt-0" : ""}`}>
            {col.map((i) => {
              const card = cards[i];
              const img = cms.cardImage(card.image);
              return (
                <article key={card.id ?? i} className={`group relative ${order[i]}`}>
                  <Shot
                    tone={sectors[card.sector].tone}
                    src={img}
                    sample={!img}
                    look
                    className="aspect-[3/4] rounded-[20px] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-[0.98] [&>.sample-tag]:hidden sm:[&>.sample-tag]:block"
                  >
                    {card.kicker && (
                      <span className="absolute left-2.5 right-auto top-2.5 z-10 max-w-[calc(100%-20px)] rounded-full border border-white/30 px-2.5 py-[3px] text-[11px] leading-snug backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">{card.kicker}</span>
                    )}
                    <p className="absolute inset-x-3 bottom-3 z-10 text-xs leading-snug text-fg/90 sm:inset-x-4 sm:bottom-12 sm:text-sm">{card.lead}</p>
                  </Shot>
                  <h3 className="mt-4 text-[clamp(17px,5vw,24px)] font-semibold uppercase leading-none tracking-[-0.02em] sm:mt-5" style={{ fontStretch: "112%" }}>
                    <Link href={`/dich-vu/${serviceForSector[card.sector]}`} className="after:absolute after:inset-0 after:content-['']">
                      {card.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[13px] text-muted sm:text-sm">{card.en}</p>
                </article>
              );
            })}
          </div>
        ))}
      </div>

      <nav aria-label="Các dịch vụ" className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-[15px]">
        <span className="t-label">Dịch vụ</span>
        {services.map((sv) => (
          <Link key={sv.slug} href={`/dich-vu/${sv.slug}`} className="text-fg/80 underline decoration-line underline-offset-4 transition-colors duration-[240ms] hover:text-fg hover:decoration-fg">
            {sv.nav}
          </Link>
        ))}
      </nav>
    </section>
  );
}

function Works({ cms }: { cms: Cms }) {
  return (
    <section id="works" className="border-t border-line px-2 py-24 sm:px-6 lg:py-32">
      <p className="t-label">/ Dự án chọn lọc</p>
      <h2 className="t-h2 mt-6">Tác phẩm</h2>
      <WorksGrid works={cms.works} />
    </section>
  );
}

function Process({ cms }: { cms: Cms }) {
  const c = cms.content;
  const steps = c.steps || [];
  const stats = c.stats || [];
  return (
    <section id="process" className="border-t border-line px-2 py-24 sm:px-6 lg:py-32">
      <p className="t-label">/ Quy trình</p>
      <div className="mt-10 grid gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((p, i) => (
          <div key={p.id ?? i} className="bg-bg p-6 lg:p-8">
            <p className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-14 text-[30px] font-semibold uppercase leading-none tracking-[-0.02em]" style={{ fontStretch: "108%" }}>
              {p.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
          </div>
        ))}
      </div>

      {stats.length > 0 && (
        <div className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-10">
          {stats.map((s, i) => (
            <div key={s.id ?? i}>
              <p className="text-[clamp(36px,6vw,72px)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]" style={{ fontStretch: "112%" }}>
                {s.value}
              </p>
              <p className="mt-2 text-xs text-muted sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      )}
      {c.statsNote && <p className="t-label mt-5">{c.statsNote}</p>}
    </section>
  );
}

function Contact({ cms }: { cms: Cms }) {
  const c = cms.content;
  const tel = c.phone ? `tel:+84${c.phone.replace(/\D/g, "").replace(/^0/, "")}` : undefined;
  return (
    <section id="contact" className="relative mb-3 overflow-hidden rounded-[var(--r-frame)] border border-white/10">
      <Shot tone="dusk" className="drift absolute inset-0" />
      <div className="absolute inset-0 bg-black/40" aria-hidden />
      <div className="relative z-10 grid gap-12 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
        <div className="min-w-0">
          <p className="t-label !text-fg/60">/ Liên hệ</p>
          <h2 className="t-h2 mt-6">
            {c.contactH1}
            <br />
            {c.contactH2}
          </h2>
          <div className="mt-10 grid gap-1 text-sm text-fg/80">
            {c.phone && (
              <a href={tel} className="w-fit hover:text-fg">
                {c.phone}
              </a>
            )}
            {c.email && (
              <a href={`mailto:${c.email}`} className="w-fit hover:text-fg">
                {c.email}
              </a>
            )}
            {c.address && <p>{c.address}</p>}
            {c.instagram && (
              <a href={`https://www.instagram.com/${c.instagram}`} className="w-fit hover:text-fg">
                Instagram @{c.instagram}
              </a>
            )}
          </div>
        </div>
        <ContactForm email={c.email || undefined} />
      </div>
    </section>
  );
}
