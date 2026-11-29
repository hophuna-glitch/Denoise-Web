"use server";

import config from "@payload-config";
import { getPayload } from "payload";

export type BriefState = { ok: boolean; message: string; values?: Record<string, string> } | null;

const SECTORS = ["corporate", "fnb", "product", "event", "music"] as const;
const clip = (v: FormDataEntryValue | null, n: number) => String(v ?? "").trim().slice(0, n);

// Lưu brief khách gửi vào admin (bảng "Brief khách gửi").
export async function submitBrief(_prev: BriefState, form: FormData): Promise<BriefState> {
  const values = {
    name: clip(form.get("name"), 120),
    company: clip(form.get("company"), 160),
    phone: clip(form.get("phone"), 40),
    sector: clip(form.get("sector"), 20),
    brief: clip(form.get("brief"), 4000),
  };
  // Bẫy bot: ô ẩn mà người thật không điền
  if (clip(form.get("website"), 200)) return { ok: true, message: "Đã nhận brief. Studio sẽ liên hệ lại sớm." };

  if (!values.name) return { ok: false, message: "Bạn điền giúp tên nhé.", values };
  if (!/^[+\d][\d\s.-]{7,}$/.test(values.phone)) return { ok: false, message: "Số điện thoại chưa đúng. Ví dụ: 0333 017 271.", values };

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "briefs",
      data: {
        name: values.name,
        company: values.company || undefined,
        phone: values.phone,
        sector: (SECTORS as readonly string[]).includes(values.sector) ? (values.sector as (typeof SECTORS)[number]) : undefined,
        brief: values.brief || undefined,
        status: "new",
      },
    });
    return { ok: true, message: "Đã nhận brief. Studio sẽ liên hệ lại trong 24 giờ." };
  } catch {
    return { ok: false, message: "Chưa gửi được, bạn thử lại hoặc gọi trực tiếp cho studio.", values };
  }
}
