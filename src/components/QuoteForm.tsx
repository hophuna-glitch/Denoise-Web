"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Arrow } from "./Mark";
import { quoteFields } from "@/content/quotes";
import { services, type ServiceSlug } from "@/content/services";

export type QuotePriceRow = { service: string; item: string; detail: string; price: string };

const field =
  "w-full rounded-xl border border-white/12 bg-[var(--surface)] px-4 py-3 text-[15px] text-fg outline-none transition-colors duration-[240ms] placeholder:text-fg/45 hover:border-white/25 focus:border-fg";

// Giống ContactForm: web tĩnh nên gửi thẳng từ trình duyệt qua Web3Forms, chưa có khoá thì mở email soạn sẵn.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type State = { ok: boolean; message: string } | null;

const isSlug = (v: string | null): v is ServiceSlug => services.some((s) => s.slug === v);

export function QuoteForm({ email, prices, note }: { email?: string; prices: QuotePriceRow[]; note?: string }) {
  const [slug, setSlug] = useState<ServiceSlug | null>(null);
  const [state, setState] = useState<State>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(0);

  // Trang dịch vụ trỏ về /bao-gia?dich-vu=<slug>: mở sẵn đúng dịch vụ.
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("dich-vu");
    if (isSlug(v)) setSlug(v);
  }, []);

  function choose(next: ServiceSlug) {
    setSlug(next);
    setState(null);
    window.history.replaceState(null, "", `/bao-gia?dich-vu=${next}`);
  }

  const service = services.find((s) => s.slug === slug);
  const rows = prices.filter((r) => r.service === slug);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!service || !slug) return;
    const form = new FormData(e.currentTarget);
    const get = (k: string, n: number) => String(form.get(k) ?? "").trim().slice(0, n);

    // Bẫy bot: ô ẩn mà người thật không điền
    if (get("website", 200)) return setState({ ok: true, message: "Đã nhận yêu cầu. Studio sẽ liên hệ lại sớm." });
    const name = get("name", 120);
    const phone = get("phone", 40);
    if (!name) return setState({ ok: false, message: "Bạn điền giúp tên nhé." });
    if (!/^[+\d][\d\s.-]{7,}$/.test(phone)) return setState({ ok: false, message: "Số điện thoại chưa đúng. Ví dụ: 0333 017 271." });

    const extra = quoteFields[slug].map((f) => `${f.label}: ${get(f.name, 400) || "-"}`);
    const lines = [`Dịch vụ: ${service.nav}`, `Tên: ${name}`, `Doanh nghiệp: ${get("company", 160) || "-"}`, `Điện thoại / Zalo: ${phone}`, "", ...extra, "", get("brief", 4000) || "(không có mô tả thêm)"];
    const subject = `Yêu cầu báo giá ${service.nav} từ ${name}`;

    if (!KEY) {
      if (!email) return setState({ ok: false, message: "Chưa gửi được, bạn gọi trực tiếp cho studio giúp nhé." });
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      return setState({ ok: true, message: "Ứng dụng email đã mở với yêu cầu soạn sẵn, bạn bấm Gửi là xong." });
    }

    setPending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: KEY, subject, from_name: "Web DeNoise", name, phone, service: service.nav, message: lines.join("\n") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error();
      setState({ ok: true, message: "Đã nhận yêu cầu. Studio sẽ báo giá trong 24 giờ." });
      setDone((n) => n + 1);
    } catch {
      setState({ ok: false, message: "Chưa gửi được, bạn thử lại hoặc gọi trực tiếp cho studio." });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div role="group" aria-labelledby="chon-dich-vu">
        <p id="chon-dich-vu" className="t-label">
          Bạn cần báo giá cho dịch vụ nào
        </p>
        <ul className="mt-5 grid gap-2">
          {services.map((s, i) => {
            const on = s.slug === slug;
            return (
              <li key={s.slug}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(s.slug)}
                  className={`press flex w-full items-center justify-between gap-4 rounded-[var(--r-card)] border px-5 py-4 text-left transition-colors duration-[240ms] ${
                    on ? "border-fg bg-fg text-bg" : "border-line hover:border-white/30"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className={`font-mono text-xs ${on ? "text-bg/60" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-lg font-semibold leading-tight">{s.nav}</span>
                  </span>
                  <Arrow className="size-4 shrink-0" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-live="polite">
        {service && slug && (
          <div key={slug}>
            {rows.length > 0 && (
              <section aria-labelledby="gia-tham-khao" className="mb-10">
                <p id="gia-tham-khao" className="t-label">
                  Bảng giá tham khảo
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-left">
                    <tbody>
                      {rows.map((r, i) => (
                        <tr key={`${r.item}-${i}`} className="align-top">
                          <th scope="row" className="border-t border-line py-4 pr-4 text-base font-semibold">
                            {r.item}
                            {r.detail && <span className="mt-1 block text-sm font-normal text-muted">{r.detail}</span>}
                          </th>
                          <td className="border-t border-line py-4 text-right text-base font-semibold tabular-nums">{r.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {note && <p className="mt-4 max-w-[56ch] text-sm text-muted">{note}</p>}
              </section>
            )}

            <form onSubmit={onSubmit} className="glass grid gap-3 rounded-[var(--r-card)] p-5 sm:p-6" key={done}>
              <p className="t-label">Báo giá {service.nav}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="t-label">Tên của bạn</span>
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className="grid gap-1.5">
                  <span className="t-label">Số điện thoại / Zalo</span>
                  <input name="phone" required inputMode="tel" autoComplete="tel" className={field} />
                </label>
              </div>
              <label className="grid gap-1.5">
                <span className="t-label">Doanh nghiệp / thương hiệu</span>
                <input name="company" autoComplete="organization" className={field} />
              </label>

              {quoteFields[slug].map((f) => (
                <label key={f.name} className="grid gap-1.5">
                  <span className="t-label">{f.label}</span>
                  {f.kind === "select" ? (
                    <select name={f.name} defaultValue="" className={field}>
                      <option value="">Chọn</option>
                      {f.options?.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : f.kind === "area" ? (
                    <textarea name={f.name} rows={3} placeholder={f.placeholder} className={`${field} resize-y`} />
                  ) : (
                    <input name={f.name} placeholder={f.placeholder} className={field} />
                  )}
                </label>
              ))}

              <label className="grid gap-1.5">
                <span className="t-label">Mô tả thêm</span>
                <textarea name="brief" rows={4} className={`${field} resize-y`} placeholder="Mục tiêu, tham khảo, điều bạn lo ngại" />
              </label>
              {/* Bẫy bot: ẩn với người dùng */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
              <button type="submit" disabled={pending} className="pill pill-primary press mt-2 justify-between disabled:opacity-60">
                {pending ? "Đang gửi…" : "Gửi yêu cầu báo giá"}
                <span className="pill-dot">
                  <Arrow className="size-4" />
                </span>
              </button>
              {state && (
                <p role="status" className={`text-sm ${state.ok ? "text-fg" : "text-[#e8a69a]"}`}>
                  {state.message}
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
