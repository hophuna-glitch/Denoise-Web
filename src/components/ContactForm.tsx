"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./Mark";
import { sectors, type SectorKey } from "@/content/site";

const field =
  "w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3 text-[15px] text-fg outline-none transition-colors duration-[240ms] placeholder:text-fg/45 hover:border-white/25 focus:border-fg";

// Web tĩnh (Cloudflare Pages) không có server, nên brief được gửi thẳng từ trình duyệt:
// - Có NEXT_PUBLIC_WEB3FORMS_KEY: gửi qua Web3Forms, thư về email đã đăng ký khoá.
// - Chưa có khoá: mở ứng dụng email của khách với nội dung soạn sẵn gửi tới email studio.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type State = { ok: boolean; message: string } | null;

export function ContactForm({ email }: { email?: string }) {
  const [state, setState] = useState<State>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (k: string, n: number) => String(form.get(k) ?? "").trim().slice(0, n);
    const v = { name: get("name", 120), company: get("company", 160), phone: get("phone", 40), sector: get("sector", 20), brief: get("brief", 4000) };

    // Bẫy bot: ô ẩn mà người thật không điền
    if (get("website", 200)) return setState({ ok: true, message: "Đã nhận brief. Studio sẽ liên hệ lại sớm." });
    if (!v.name) return setState({ ok: false, message: "Bạn điền giúp tên nhé." });
    if (!/^[+\d][\d\s.-]{7,}$/.test(v.phone)) return setState({ ok: false, message: "Số điện thoại chưa đúng. Ví dụ: 0333 017 271." });

    const sectorTitle = sectors[v.sector as SectorKey]?.title ?? v.sector;
    const lines = [`Tên: ${v.name}`, `Doanh nghiệp: ${v.company || "-"}`, `Điện thoại / Zalo: ${v.phone}`, `Lĩnh vực: ${sectorTitle}`, "", v.brief || "(không có brief)"];

    if (!KEY) {
      if (!email) return setState({ ok: false, message: "Chưa gửi được, bạn gọi trực tiếp cho studio giúp nhé." });
      const subject = encodeURIComponent(`Brief mới từ ${v.name}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(lines.join("\n"))}`;
      return setState({ ok: true, message: "Ứng dụng email đã mở với brief soạn sẵn, bạn bấm Gửi là xong." });
    }

    setPending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: KEY, subject: `Brief mới từ ${v.name}`, from_name: "Web DeNoise", ...v, sector: sectorTitle, message: lines.join("\n") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error();
      setState({ ok: true, message: "Đã nhận brief. Studio sẽ liên hệ lại trong 24 giờ." });
      setDone((n) => n + 1);
    } catch {
      setState({ ok: false, message: "Chưa gửi được, bạn thử lại hoặc gọi trực tiếp cho studio." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass grid gap-3 rounded-[var(--r-card)] p-5 sm:p-6" key={done}>
      <label className="grid gap-1.5">
        <span className="t-label">Tên của bạn</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="t-label">Doanh nghiệp / thương hiệu</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="grid gap-1.5">
          <span className="t-label">Số điện thoại / Zalo</span>
          <input name="phone" required inputMode="tel" autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="t-label">Lĩnh vực</span>
        <select name="sector" defaultValue="" required className={field}>
          <option value="" disabled>
            Chọn lĩnh vực
          </option>
          {(Object.keys(sectors) as SectorKey[]).map((k) => (
            <option key={k} value={k}>
              {sectors[k].title}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5">
        <span className="t-label">Brief ngắn</span>
        <textarea name="brief" rows={4} className={`${field} resize-y`} placeholder="Sản phẩm, mục tiêu, kênh phát hành, thời gian mong muốn" />
      </label>
      {/* Bẫy bot: ẩn với người dùng */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={pending} className="pill pill-primary press mt-2 justify-between disabled:opacity-60">
        {pending ? "Đang gửi…" : "Gửi brief"}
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
  );
}
