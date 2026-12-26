// Exercise all 64 settings of every figure with the same font as the course.
// Supply a path number to inspect just that path during authoring.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { paths } from "../src/course.js";
import { svg } from "../src/figures/ink.js";
import { axesFor, evaluate } from "../src/study/model.js";

const requested = process.argv.slice(2).map(Number);
const browser = await chromium.launch({ timeout: 120000 });
let checked = 0;
try {
  const page = await browser.newPage();
  const file = await readFile(
    "node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  );
  await page.setContent(
    `<style>@font-face{font-family:"DM Sans Variable";font-weight:100 1000;src:url(data:font/woff2;base64,${file.toString("base64")})}svg{display:block;width:600px}</style><body></body>`,
  );
  await page.evaluate(() =>
    document.fonts.load('600 23px "DM Sans Variable"').then(() => true),
  );
  const issues = [];
  for (const p of paths) {
    if (requested.length && !requested.includes(p.id)) continue;
    const guides = (await import("../src/study/guides/" + p.id + ".js"))
      .default;
    const figures = (await import("../src/figures/" + p.id + ".js")).default;
    assert.deepEqual(
      Object.keys(figures).sort(),
      p.items.map((l) => l.slug).sort(),
    );
    for (const l of p.items) {
      const axes = axesFor(l, guides[l.slug]);
      const outputs = Array.from({ length: 64 }, (_, i) => {
        const indices = axes.map((axis) =>
          axis.both ? i : axis.aFirst ? Math.floor(i / 8) : i % 8,
        );
        const ex = evaluate(l, axes, indices);
        const figure = figures[l.slug](ex.values[0], ex.values[1], ex.answer);
        const code = svg(figure, l.title);
        assert.ok(figure.caption.length > 40, l.slug);
        assert.ok(
          !/NaN|Infinity|undefined|<script|href=|(?:width|height|r|rx|ry)="-/.test(
            code,
          ),
          l.slug,
        );
        return code;
      });
      assert.ok(new Set(outputs).size >= 8, l.slug);
      const problem = await page.evaluate((outputs) => {
        document.body.innerHTML = outputs.join("");
        const svgs = document.querySelectorAll("svg");
        if (svgs.length !== outputs.length) return "Invalid SVG";
        for (const [i, svg] of svgs.entries()) {
          const b = svg.getBBox();
          const id = (Math.floor(i / 8) + 2) * 10 + (i % 8) + 2;
          if (
            b.x < -0.01 ||
            b.y < -0.01 ||
            b.x + b.width > 600.01 ||
            b.y + b.height > 280.01
          )
            return `setting ${id} has geometry outside the viewBox`;
          const boxes = [...svg.querySelectorAll("text")].map((t) => [
            t.textContent,
            t.getBoundingClientRect(),
          ]);
          for (const [j, [a, x]] of boxes.entries())
            for (const [b, y] of boxes.slice(j + 1)) {
              const width =
                Math.min(x.right, y.right) - Math.max(x.left, y.left);
              const height =
                Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
              if (width > 1 && height > 1)
                return `setting ${id} has overlapping labels “${a}” and “${b}”`;
            }
        }
      }, outputs);
      if (problem) issues.push(l.slug + " " + problem);
      checked += outputs.length;
    }
  }
  assert.ok(checked > 0, "Supply a path ID from 1 to 20");
  assert.deepEqual(issues, []);
  console.log(
    `${checked} diagram settings have finite geometry, readable labels and no clipping.`,
  );
} finally {
  await browser.close();
}
