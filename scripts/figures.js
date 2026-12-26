// Recreate the README examples with the same model used in the browser.
import { mkdir, writeFile } from "node:fs/promises";
import { lessons } from "../src/course.js";
import { axesFor, evaluate } from "../src/study/model.js";
import { svg } from "../src/figures/ink.js";
await mkdir("docs/examples", { recursive: true });
for (const [slug, a, b] of [
  ["projectiles", 7, 7],
  ["arm", 6, 4],
  ["rayleigh", 6, 4],
]) {
  const lesson = lessons.find((l) => l.slug === slug);
  const guide = (await import("../src/study/guides/" + lesson.path + ".js"))
    .default[slug];
  const draw = (await import("../src/figures/" + lesson.path + ".js")).default[
    slug
  ];
  const axes = axesFor(lesson, guide);
  const ex = evaluate(
    lesson,
    axes,
    axes.map((axis) => (axis.aFirst ? a - 2 : b - 2)),
  );
  const view = draw(ex.values[0], ex.values[1], ex.answer);
  await writeFile(
    "docs/examples/" + slug + ".svg",
    svg(view, lesson.title + ". " + ex.question) + "\n",
  );
}
