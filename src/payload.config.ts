import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vi } from "@payloadcms/translations/languages/vi";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Briefs } from "./collections/Briefs";
import { Media } from "./collections/Media";
import { Posts } from "./collections/Posts";
import { Projects } from "./collections/Projects";
import { Users } from "./collections/Users";
import { Design } from "./globals/Design";
import { SiteContent } from "./globals/SiteContent";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " · DeNoise admin" },
    avatar: "default",
  },
  i18n: {
    supportedLanguages: { vi },
    fallbackLanguage: "vi",
  },
  collections: [Projects, Posts, Media, Briefs, Users],
  globals: [SiteContent, Design],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  // Demo: SQLite (một file trong máy). Khi lên hosting: đổi sang @payloadcms/db-postgres.
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URI || "file:./denoise.db" },
  }),
  sharp,
});
