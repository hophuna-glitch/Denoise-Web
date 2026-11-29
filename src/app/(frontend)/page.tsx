import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { HeroGrain } from "@/components/HeroGrain";
import { Arrow, DotMark, Wordmark } from "@/components/Mark";
import { Nav } from "@/components/Nav";
import { Pill } from "@/components/Pill";
import { Shot } from "@/components/Shot";
import { WorksGrid } from "@/components/WorksGrid";
import { sectors } from "@/content/site";
import { getCms, type Cms } from "@/lib/cms";

// Thứ tự grid + độ lệch ở desktop (cột bọc dùng lg:contents)
const order = ["lg:order-1 lg:mt-24", "lg:order-2", "lg:order-3 lg:mt-40", "lg:order-4 lg:mt-12"];

export default async function Home() {
  const cms = await getCms();
  const { content: c, design, latest, heroThumbs } = cms;
  const [thA, thB, thC] = heroThumbs;

  const blocks: Record<string, React.ReactNode> = {
    services: <Services key="services" cms={cms} />,
    works: <Works key="works" cms={cms} />,
    process: <Process key="process" cms={cms} />,
    contact: <Contact key="contact" cms={cms} />,
  };

  return (
    <main className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[var(--r-frame)] border border-white/10">
        <Shot tone="steel" className="drift absolute inset-0" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(48% 62% at 82% 72%, rgb(var(--glow) / .34), transparent 72%)" }} aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" aria-hidden />
        <HeroGrain {...design.grain} />

        <Nav city={c.city || undefined} sections={design.sections} />

        <div className="relative z-10 px-4 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
          <h1 className="t-display">
            <span className="block">{c.headline1}</span>
            <span className="flex flex-wrap items-center gap-x-[0.18em] sm:pl-[1.1em]">
              {c.headline2a} <DotMark className="inline-block size-[0.7em]" /> {c.headline2b}
            </span>
          </h1>
        </div>

        <div className="relative z-10 grid gap-10 px-4 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-xs text-sm uppercase leading-snug tracking-wide">{c.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill href="/#contact" variant="dark">
                {c.ctaPrimary}
              </Pill>
              <Pill href="/#works" variant="white">
                {c.ctaSecondary}
              </Pill>
            </div>
          </div>

          <div className="flex items-end gap-3 overflow-x-auto pb-1">
            {latest && (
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
                  <span className="mt-6 text-fg/50">{c.city}</span>
                </span>
              </Link>
            )}
            {thA && (
              <Link href={`/du-an/${thA.slug}`} className="relative h-40 w-32 shrink-0 sm:h-44 sm:w-36" aria-label={thA.title}>
                <Shot tone={thA.tone} src={thA.cover} look className="absolute inset-0 rounded-2xl" />
                <span className="absolute inset-x-3 bottom-3 z-10 text-[11px] leading-tight text-fg/85">Doanh nghiệp · F&amp;B · Sản phẩm · Sự kiện</span>
              </Link>
            )}
            {thB && (
              <Link href={`/du-an/${thB.slug}`} className="hidden size-32 shrink-0 sm:block" aria-label={thB.title}>
                <Shot tone={thB.tone} src={thB.cover} look className="size-full rounded-2xl" />
              </Link>
            )}
            {thC && (
              <Link href={`/du-an/${thC.slug}`} className="hidden size-32 shrink-0 md:block" aria-label={thC.title}>
                <Shot tone={thC.tone} src={thC.cover} look className="size-full rounded-2xl" />
              </Link>
            )}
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
                <article key={card.id ?? i} className={`group ${order[i]}`}>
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
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-muted sm:text-sm">{card.en}</p>
                </article>
              );
            })}
          </div>
        ))}
      </div>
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
        <ContactForm />
      </div>
    </section>
  );
}
