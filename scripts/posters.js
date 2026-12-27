// Live previews share the exact transforms and models used in the labs.
import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import { labs } from "../src/labs.js";
const out = "public/posters/";
await mkdir(out, { recursive: true });
const server = await createServer({
  server: { host: "127.0.0.1", port: 5270 },
});
await server.listen();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0] + "src/labs.js");
  const selected = process.argv.slice(2).map(Number);
  for (const lab of labs) {
    if (selected.length && !selected.includes(lab.id)) continue;
    const data = await page.evaluate(async (id) => {
      const { labs } = await import("/src/labs.js");
      const { draw } = await import("/src/draw.js");
      const l = labs[id - 1];
      const values = l.controls.map((row) => row[5]);
      const canvas = document.createElement("canvas");
      canvas.width = 960;
      canvas.height = 480;
      const t =
        {
          1: 3,
          2: 0.65,
          4: 1,
          7: 3,
          9: 3,
          12: 0.85,
          20: values[1] * 0.7,
          21: 0.41,
          22: 2.45,
          25: 0.28,
          27: 3.4,
          30: 4,
          34: 1,
          38: 3,
        }[id] ?? 1.7;
      draw(canvas.getContext("2d"), id, values, t, 0.4, 0.42);
      return canvas.toDataURL("image/webp", 0.9).split(",")[1];
    }, lab.id);
    await writeFile(out + lab.id + ".webp", Buffer.from(data, "base64"));
  }
} finally {
  await browser.close();
  await server.close();
}
