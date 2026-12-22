// node render.mjs            every picture
// node render.mjs race       only files whose name contains "race"
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");

const root = import.meta.dirname;
const list = JSON.parse(readFileSync(resolve(root, "src/pictures.json"), "utf8"));
const want = process.argv.slice(2);
const jobs = Object.entries(list).filter(([out]) => !want.length || want.some((w) => out.includes(w)));
const browser = await chromium.launch();
for (const [out, [name, width, height, query = ""]] of jobs) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("pageerror", (e) => { console.error(out, e.message); process.exitCode = 1; });
  await page.goto(`${pathToFileURL(resolve(root, "src/pages", `${name}.html`))}${query && `?${query}`}`);
  await page.evaluate(async () => { await K.fonts(); await window.ready; await K.images(); });
  const file = resolve(root, out);
  mkdirSync(dirname(file), { recursive: true });
  await page.screenshot(out.endsWith(".jpg") ? { path: file, type: "jpeg", quality: 94 } : { path: file });
  await page.close();
  console.log(out, `${width}x${height}`);
}
await browser.close();
