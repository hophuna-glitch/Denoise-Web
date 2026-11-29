"use client";

import { useActionState } from "react";
import { Arrow } from "./Mark";
import { submitBrief, type BriefState } from "@/app/(frontend)/actions";
import { sectors, type SectorKey } from "@/content/site";

const field =
  "w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3 text-[15px] text-fg outline-none transition-colors duration-[240ms] placeholder:text-fg/45 hover:border-white/25 focus:border-fg";

export function ContactForm() {
  const [state, action, pending] = useActionState<BriefState, FormData>(submitBrief, null);
  const v = state?.ok ? {} : (state?.values ?? {});
  const done = state?.ok === true;

  return (
    <form action={action} className="glass grid gap-3 rounded-[var(--r-card)] p-5 sm:p-6" key={done ? "done" : "form"}>
      <label className="grid gap-1.5">
        <span className="t-label">Tên của bạn</span>
        <input name="name" required autoComplete="name" defaultValue={v.name} className={field} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="t-label">Doanh nghiệp / thương hiệu</span>
          <input name="company" autoComplete="organization" defaultValue={v.company} className={field} />
        </label>
        <label className="grid gap-1.5">
          <span className="t-label">Số điện thoại / Zalo</span>
          <input name="phone" required inputMode="tel" autoComplete="tel" defaultValue={v.phone} className={field} />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="t-label">Lĩnh vực</span>
        <select name="sector" defaultValue={v.sector ?? ""} required className={field}>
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
        <textarea name="brief" rows={4} defaultValue={v.brief} className={`${field} resize-y`} placeholder="Sản phẩm, mục tiêu, kênh phát hành, thời gian mong muốn" />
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
