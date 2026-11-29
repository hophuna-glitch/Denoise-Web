import { Shot } from "@/components/Shot";
import { Arrow, Mark } from "@/components/Mark";
import { nav, process, sectors, site, works } from "@/content/site";

function Pill({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition ${
        dark ? "bg-black/80 text-fg hover:bg-black" : "bg-fg text-black hover:bg-white"
      }`}
    >
      {children}
      <span
        className={`grid size-9 place-items-center rounded-full transition group-hover:translate-x-0.5 ${
          dark ? "bg-fg text-black" : "bg-black text-fg"
        }`}
      >
        <Arrow className="size-4" />
      </span>
    </a>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{children}</p>;
}

export default function Home() {
  return (
    <main className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[22px] border border-white/10">
        <Shot tone="ember" className="drift absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

        <header className="relative z-10 flex items-center justify-between gap-4 p-4 sm:p-6">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2 rounded-full bg-fg py-1.5 pl-1.5 pr-4 text-black">
              <span className="grid size-8 place-items-center rounded-full bg-black text-accent">
                <Mark className="size-5" />
              </span>
              <span className="text-sm font-semibold tracking-tight">{site.short}</span>
            </a>
            <nav className="hidden gap-7 text-sm text-fg/85 md:flex">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="hover:text-fg">
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="hidden text-sm leading-tight text-fg/85 lg:block">
            <p>{site.city}</p>
            <p className="text-fg/60">Studio · Set · On location</p>
          </div>
          <Pill href="#contact">Nhận báo giá</Pill>
        </header>

        <div className="relative z-10 px-4 pb-6 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
          <h1 className="display text-[13vw] sm:text-[12vw] lg:text-[148px]">
            <span className="block">Visual</span>
            <span className="flex flex-wrap items-center gap-x-[0.18em] pl-[0.0em] sm:pl-[1.6em]">
              Production
              <Mark className="inline-block size-[0.72em] text-accent" />
              <span>Studio</span>
            </span>
          </h1>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-xs">
              <p className="text-sm uppercase leading-snug tracking-wide">
                Lọc bỏ tạp âm.
                <br />
                Giữ lại câu chuyện
                <br />
                khách hàng muốn nghe.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Pill href="#contact" dark>
                  Bắt đầu dự án
                </Pill>
                <a
                  href="#works"
                  className="inline-flex items-center rounded-full bg-fg px-6 py-3 text-sm font-medium text-black hover:bg-white"
                >
                  Xem dự án
                </a>
              </div>
            </div>

            <div className="flex items-end gap-3 overflow-x-auto pb-1">
              <div className="glass flex w-[260px] shrink-0 overflow-hidden rounded-2xl">
                <div className="grid w-24 place-items-center bg-black text-fg">
                  <Mark className="size-8" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 text-xs">
                  <p className="leading-snug">
                    {site.stats[0].value} {site.stats[0].label}
                    <br />
                    {site.stats[1].value} {site.stats[1].label}
                  </p>
                  <p className="mt-6 text-fg/50">Hải Phòng · Toàn quốc</p>
                </div>
              </div>
              <Shot tone="ink" className="h-40 w-32 shrink-0 rounded-2xl sm:h-44 sm:w-36">
                <p className="absolute bottom-3 left-3 right-3 text-[11px] leading-tight text-fg/80">
                  Doanh nghiệp · F&B · Sản phẩm · Sự kiện
                </p>
              </Shot>
              <Shot tone="olive" className="hidden h-32 w-32 shrink-0 rounded-2xl sm:block" />
              <Shot tone="cream" className="hidden h-32 w-32 shrink-0 rounded-2xl md:block" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section id="services" className="px-2 py-24 sm:px-6 lg:py-36">
        <div className="flex justify-between">
          <Label>/ Lĩnh vực</Label>
          <Label>Director · DOP</Label>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 className="display text-5xl sm:text-6xl lg:text-7xl">
            Bốn mảng,
            <span className="flex items-center gap-4">
              <Arrow className="size-[0.8em] text-accent" /> một tiêu chuẩn
            </span>
          </h2>
          <p className="max-w-xl text-xl leading-snug lg:justify-self-end lg:text-2xl">
            Từ nhà máy đến bàn ăn, từ sản phẩm đến sân khấu,{" "}
            <span className="text-muted">chúng tôi làm hình ảnh để bán được hàng, không chỉ để đẹp.</span>
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s) => (
            <article key={s.key} className={`group ${s.offset}`}>
              <Shot tone={s.tone} label="ảnh mẫu" className="aspect-[3/4] rounded-[20px] transition duration-500 group-hover:scale-[0.98]">
                <span className="absolute left-4 top-4 rounded-full border border-white/30 px-3 py-1 text-xs backdrop-blur">
                  {s.kicker}
                </span>
                <p className="absolute bottom-12 left-4 right-4 text-sm leading-snug text-fg/85">{s.note}</p>
              </Shot>
              <h3 className="display mt-5 text-2xl">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.en}</p>
            </article>
          ))}
        </div>
      </section>

      {/* WORKS */}
      <section id="works" className="border-t border-line px-2 py-24 sm:px-6 lg:py-32">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Label>/ Dự án chọn lọc</Label>
            <h2 className="display mt-6 text-5xl sm:text-6xl lg:text-7xl">Selected work</h2>
          </div>
          <a href="#contact" className="hidden text-sm text-muted hover:text-fg sm:block">
            Xem tất cả →
          </a>
        </div>

        <div className="mt-14 grid grid-flow-dense auto-rows-[220px] gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
          {works.map((w) => (
            <a
              key={w.slug}
              href="#"
              className={`group relative ${
                w.size === "tall" ? "row-span-2" : w.size === "wide" ? "sm:col-span-2" : ""
              }`}
            >
              <Shot tone={w.tone} label="ảnh mẫu" className="absolute inset-0 rounded-[18px]" />
              <div className="absolute inset-0 rounded-[18px] bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="text-xs text-fg/60">
                    {w.sector} · {w.year}
                  </p>
                  <p className="mt-1 text-lg font-medium leading-tight">{w.title}</p>
                  <p className="text-xs text-fg/60">{w.client}</p>
                </div>
                <span className="grid size-9 place-items-center rounded-full bg-fg text-black opacity-0 transition group-hover:opacity-100">
                  <Arrow className="size-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="border-t border-line px-2 py-24 sm:px-6 lg:py-32">
        <Label>/ Quy trình</Label>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p) => (
            <div key={p.no} className="bg-bg p-6 lg:p-8">
              <p className="font-mono text-sm text-accent">{p.no}</p>
              <h3 className="display mt-14 text-3xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-10">
          {site.stats.map((s) => (
            <div key={s.label}>
              <p className="display text-4xl sm:text-6xl">{s.value}</p>
              <p className="mt-2 text-xs text-muted sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative mb-3 overflow-hidden rounded-[22px] border border-white/10 sm:mb-5">
        <Shot tone="dusk" className="drift absolute inset-0" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 grid gap-12 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
          <div>
            <Label>/ Liên hệ</Label>
            <h2 className="display mt-6 text-5xl sm:text-7xl lg:text-8xl">
              Có brief?
              <br />
              <span className="text-accent">Nói chuyện.</span>
            </h2>
            <div className="mt-10 space-y-1 text-sm text-fg/80">
              <p>{site.phone}</p>
              <p>{site.email}</p>
              <p>{site.address}</p>
            </div>
          </div>
          {/* Form demo — bước back end sẽ nối vào API */}
          <form className="glass grid gap-3 rounded-2xl p-5 sm:p-6">
            {[
              ["name", "Tên của bạn"],
              ["company", "Doanh nghiệp / Thương hiệu"],
              ["phone", "Số điện thoại"],
            ].map(([n, ph]) => (
              <input
                key={n}
                name={n}
                placeholder={ph}
                className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none placeholder:text-fg/40 focus:border-accent"
              />
            ))}
            <select
              name="sector"
              defaultValue=""
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-fg/80 outline-none focus:border-accent"
            >
              <option value="" disabled>
                Lĩnh vực
              </option>
              {sectors.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.title}
                </option>
              ))}
            </select>
            <textarea
              name="brief"
              rows={4}
              placeholder="Mô tả ngắn: sản phẩm, mục tiêu, kênh phát hành, thời gian…"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none placeholder:text-fg/40 focus:border-accent"
            />
            <button
              type="button"
              className="mt-2 inline-flex items-center justify-between rounded-full bg-fg py-1.5 pl-5 pr-1.5 text-sm font-medium text-black"
            >
              Gửi brief
              <span className="grid size-9 place-items-center rounded-full bg-black text-fg">
                <Arrow className="size-4" />
              </span>
            </button>
          </form>
        </div>
      </section>

      <footer className="flex flex-col justify-between gap-4 px-2 pb-8 pt-4 text-xs text-muted sm:flex-row sm:px-6">
        <p>© 2026 {site.name}. {site.city}.</p>
        <p>Doanh nghiệp · F&B · Sản phẩm · Sự kiện</p>
      </footer>
    </main>
  );
}
