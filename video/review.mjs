import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
// Trình duyệt dùng để render: để trống thì Remotion tự tải; đặt REMOTION_BROWSER để dùng bản có sẵn.
const B = process.env.REMOTION_BROWSER || null;
const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), webpackOverride: (c) => ({ ...c, resolve: { ...c.resolve, alias: { ...(c.resolve?.alias ?? {}), "@": path.resolve("src") } } }) });
const composition = await selectComposition({ serveUrl, id: "denoise-web-journey", browserExecutable: B });
for (const f of frames) {
  await renderStill({ composition, serveUrl, frame: f, output: `out/review/f${String(f).padStart(4, "0")}.png`, browserExecutable: B, scale: 0.5 });
  console.log("ok", f);
}
