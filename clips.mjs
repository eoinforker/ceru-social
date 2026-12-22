// node clips.mjs             every clip in src/clips.json
// node clips.mjs race        only files whose name contains "race"
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");

const root = import.meta.dirname, FPS = 30;
const list = JSON.parse(readFileSync(resolve(root, "src/clips.json"), "utf8"));
const want = process.argv.slice(2);
const browser = await chromium.launch();
for (const [out, [name, width, height, seconds]] of Object.entries(list)) {
  if (want.length && !want.some((w) => out.includes(w))) { continue; }
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("pageerror", (e) => { console.error(out, e.message); process.exitCode = 1; });
  await page.goto(pathToFileURL(resolve(root, "src/pages", `${name}.html`)).href);
  await page.evaluate(async () => { await K.fonts(); await window.ready; await K.images(); });
  const file = resolve(root, out);
  mkdirSync(dirname(file), { recursive: true });
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-an", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", file], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = 0, n = seconds * FPS; i < n; i += 1) {
    await page.evaluate((t) => seek(t), i / n);
    if (!ff.stdin.write(await page.screenshot({ type: "jpeg", quality: 97 }))) { await once(ff.stdin, "drain"); }
  }
  ff.stdin.end();
  await once(ff, "close");
  await page.close();
  console.log(out, `${width}x${height}`, `${seconds}s`);
}
await browser.close();
