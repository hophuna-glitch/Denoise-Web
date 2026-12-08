import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import type { SanitizedConfig } from "payload";
import { sectorOptions } from "../options";

// Biến một bài Markdown (do AI viết, dán vào admin hoặc nhập bằng lệnh) thành các ô của bài viết.
// Đầu bài có thể có khối thông tin (frontmatter) giữa hai dòng "---", xem docs/seo-guide.md.

export type ParsedPost = {
  title?: string;
  slug?: string;
  excerpt?: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  sector?: string;
  sourceNotes?: string;
  body: string;
};

// Tên khóa chấp nhận cả tiếng Việt không dấu để người viết không phải nhớ đúng chữ.
const KEYS: Record<string, keyof Omit<ParsedPost, "body">> = {
  title: "title",
  tieu_de: "title",
  slug: "slug",
  duong_dan: "slug",
  excerpt: "excerpt",
  tom_tat: "excerpt",
  metatitle: "metaTitle",
  meta_title: "metaTitle",
  seo_title: "metaTitle",
  metadescription: "metaDescription",
  meta_description: "metaDescription",
  mo_ta: "metaDescription",
  keyword: "focusKeyword",
  focuskeyword: "focusKeyword",
  focus_keyword: "focusKeyword",
  tu_khoa: "focusKeyword",
  sector: "sector",
  linh_vuc: "sector",
  sources: "sourceNotes",
  nguon: "sourceNotes",
};

const unquote = (v: string) => v.trim().replace(/^(["'])(.*)\1$/, "$2").trim();

// Nhận cả mã (fnb) lẫn tên hiển thị (F&B, Sự kiện).
const toSector = (v: string) => {
  const s = v.trim().toLowerCase();
  return sectorOptions.find((o) => o.value === s || o.label.toLowerCase() === s)?.value;
};

export function parseMarkdownPost(raw: string): ParsedPost {
  let text = raw.replace(/^﻿/, "").replace(/\r\n?/g, "\n").trim();
  // AI hay bọc cả bài trong ```markdown ... ``` khi trả lời trong khung chat
  const fenced = text.match(/^```(?:markdown|md)?\n([\s\S]*?)\n```$/);
  if (fenced) text = fenced[1].trim();

  const out: ParsedPost = { body: text };
  const fm = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const m = line.match(/^\s*([\w-]+)\s*:\s*(.*)$/);
      if (!m) continue;
      const key = KEYS[m[1].toLowerCase().replace(/-/g, "_")];
      const value = unquote(m[2]);
      if (!key || !value) continue;
      out[key] = key === "sector" ? toSector(value) : value;
    }
    text = text.slice(fm[0].length).trim();
  }

  // Dòng "# Tiêu đề" đầu bài: dùng làm tiêu đề, bỏ khỏi thân bài (trang đã in tiêu đề).
  const h1 = text.match(/^#\s+(.+)\n*/);
  if (h1) {
    out.title ??= h1[1].trim();
    text = text.slice(h1[0].length).trim();
  }
  out.body = text;
  return out;
}

export async function markdownToContent(markdown: string, config: SanitizedConfig) {
  const editorConfig = await editorConfigFactory.default({ config });
  return convertMarkdownToLexical({ editorConfig, markdown });
}
