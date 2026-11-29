"use client";

import { useState } from "react";
import { Arrow } from "./Mark";
import { sectors, type SectorKey } from "@/content/site";

const field =
  "w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3 text-[15px] text-fg outline-none transition-colors duration-[240ms] placeholder:text-fg/45 hover:border-white/25 focus:border-fg";

export function ContactForm() {
  const [note, setNote] = useState(false);
  return (
    <form
      className="glass grid gap-3 rounded-[var(--r-card)] p-5 sm:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        setNote(true);
      }}
    >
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
      <button type="submit" className="pill pill-primary press mt-2 justify-between">
        Gửi brief
        <span className="pill-dot">
          <Arrow className="size-4" />
        </span>
      </button>
      {note && (
        <p role="status" className="text-sm text-fg/75">
          Đây là bản demo giao diện nên brief chưa được gửi đi. Khi có back end, brief sẽ lưu vào hệ thống và báo về email studio.
        </p>
      )}
    </form>
  );
}
