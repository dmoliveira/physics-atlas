import { debugTour } from "./debug.js";
import { projectTour } from "./projects.js";
import { workshopTour } from "./workshops.js";
import { capstoneTour } from "./capstones.js";
import { checkHandbook } from "./handbook.js";
import { checkPractice } from "./practice.js";
import { exampleTour, exampleOnPhone } from "./examples.js";
import { filmTour } from "./films.js";
import { notebook } from "./notebook.js";
// Test the built site, or pass ATLAS_URL for a public deployment smoke test.
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { paths, lessons } from "../src/course.js";
import { labs } from "../src/labs.js";
const server = process.env.ATLAS_URL
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4590 } });
const base = process.env.ATLAS_URL || server.resolvedUrls.local[0];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1360, height: 900 },
  });
  page.setDefaultTimeout(process.env.ATLAS_URL ? 90000 : 15000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(page.url() + " " + e.stack));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  const $ = (s) => page.locator(s);
  const click = (s) => $(s).click();
  async function visit(path, heading) {
    await page.goto(base + "#/" + path);
    await page
      .getByRole("heading", { level: 1, name: heading, exact: true })
      .waitFor();
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path + " overflows",
    );
  }
  await visit("", "Physics in motion.");
  assert.equal(await $(".cards .card").count(), paths.length);
  await click('[data-filter="Advanced"]');
  assert.equal(await $(".cards .card").count(), 12);
  await click(".view");
  assert.ok(await $(".list").isVisible());
  await click(".view");
  await click('[data-filter="All"]');
  await $("#year").selectOption("3");
  assert.equal(await $(".cards .card").count(), 6);
  assert.equal(await $(".card [href='#/path/18']").count(), 1);
  await $("#year").selectOption("0");
  await click('[data-save="path/1"]');
  await click('.card a[href="#/path/1"]');
  await click(".columns .primary");
  await $("#task").waitFor();
  await click('[data-action="listen"]');
  await page.waitForFunction(
    () => document.querySelector("audio")?.currentTime > 0,
  );
  await click('[data-action="listen"]');
  assert.equal(await $("audio").evaluate((a) => a.paused), true);
  await click('[data-save="lesson/units"]');
  await exampleTour(page);
  const [pixels, scale] = (await $("#task").textContent())
    .match(/\d+/g)
    .map(Number);
  await click("#exercise .first-step summary");
  assert.match(
    await $("#exercise .first-step p").textContent(),
    /millimetres per pixel/,
  );
  assert.equal(await $("#exercise details").last().getAttribute("open"), null);
  await $("#check input").fill(String(pixels * scale));
  await click("#check button");
  await $("#feedback .retry").waitFor();
  assert.match(await $("#feedback .retry").innerText(), /factor of 10\b/);
  await $("#check input").fill(String((pixels * scale) / 10));
  await click("#check button");
  await $("#feedback .success").waitFor();
  const before = await $("#task").textContent();
  await click('#feedback [data-action="another"]');
  assert.notEqual(await $("#task").textContent(), before);
  await click(".notes summary");
  await $("#notes").fill("A scale of <2> & a reminder");
  await click('[data-action="complete"]');
  await page.reload();
  assert.equal(await $("#notes").inputValue(), "A scale of <2> & a reminder");
  await visit("learning", "My learning");
  assert.match(await $(".metrics").innerText(), /1 \/ 192/);
  assert.equal(await $('a[href="#/lesson/vectors?part=context"]').count(), 1);
  assert.equal(
    await $(".columns .entry").first().getAttribute("href"),
    "#/lesson/vectors",
  );
  const download = page.waitForEvent("download");
  await click('[data-action="export"]');
  const data = await readFile(await (await download).path());
  const saved = JSON.parse(data);
  assert.deepEqual(saved.concepts, ["units"]);
  assert.deepEqual(saved.applications, ["units"]);
  assert.deepEqual(saved.practice, ["units"]);
  assert.deepEqual(saved.saved, ["path/1", "lesson/units"]);
  await page.evaluate(() => localStorage.removeItem("physics-atlas.v1"));
  await page.reload();
  page.once("dialog", (d) => d.accept());
  await $("#backup").setInputFiles({
    name: "study.json",
    mimeType: "application/json",
    buffer: data,
  });
  await page.getByText("Backup imported.").waitFor();
  await click(".tools a");
  await $(".bookmark").first().waitFor();
  assert.equal(await $(".bookmark").count(), 2);
  await click('.bookmark [data-save="path/1"]');
  assert.equal(await $(".bookmark").count(), 1);
  await page.keyboard.press("Control+k");
  await $("#query").fill("Orbital mechanics");
  await page.keyboard.press("Enter");
  await $("#player").waitFor();
  await click("#play");
  const rotation = await $("input[type=range]").nth(2).inputValue();
  await $("canvas").scrollIntoViewIfNeeded();
  const box = await $("canvas").boundingBox();
  await page.mouse.move(box.x + 80, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 120, box.y + 80);
  await page.mouse.up();
  assert.notEqual(await $("input[type=range]").nth(2).inputValue(), rotation);
  await click("#reset");
  assert.equal(await $("input[type=range]").nth(2).inputValue(), rotation);
  await visit("lab/3", "Sound & beats");
  await click("#tone");
  assert.match(await $("#tone").innerText(), /Stop tones/);
  await click("#tone");
  console.log(
    "Navigation, filtering, answers, notes, resume, transfer, bookmarks, search, 3D and audio controls passed",
  );
  await page.setViewportSize({ width: 360, height: 780 });
  const routes = new Set();
  const checked = () => {
    const url = new URL(page.url());
    if (url.hash.startsWith("#/")) routes.add(url.hash.split("?")[0]);
  };
  page.on("framenavigated", (frame) => {
    if (frame === page.mainFrame()) checked();
  });
  await click(".mobile");
  await click('nav [href="#/projects"]');
  await $(".cards").waitFor();
  await click('.card a[href="#/project/1"]');
  await click('[data-action="project"]');
  assert.match(await $('[data-action="project"]').innerText(), /Undo/);
  for (const l of lessons) {
    await visit("lesson/" + l.slug, l.title);
    await exampleOnPhone(page, l);
    assert.match(await $("#task").innerText(), /[0-9]/);
  }
  await visit("lesson/units", lessons.find((l) => l.slug === "units").title);
  await click('.related-lesson [href="#/lesson/resolution"]');
  await $('.related-lesson [href="#/lesson/units"]').waitFor();
  await visit("path/21", paths[20].title);
  await $(
    '[aria-label="Review earlier lessons"] [href="#/lesson/tangent"]',
  ).waitFor();
  await $('#reading-links [href*="nist.gov"]').first().waitFor();
  for (const p of paths) {
    await visit("path/" + p.id, p.title);
    assert.equal(
      await $(".featured-video").getAttribute("href"),
      "#/film/" + p.film,
    );
    assert.equal(
      await $(".cover").getAttribute("src"),
      "./art/" + p.film + ".webp",
    );
    await visit("project/" + p.id, p.project);
    await $("#tutorial output").waitFor();
    const value = await $("#tutorial output").innerText();
    await $("#tutorial input").press("ArrowRight");
    assert.notEqual(await $("#tutorial output").innerText(), value);
    assert.match(await $("#tutorial a").getAttribute("href"), /console.log/);
    await projectTour(page, p);
    assert.equal(await $(".outline [href^='#/lab/']").count(), 2);
  }
  for (const l of labs) {
    await visit("lab/" + l.id, l.name);
    const old = await $(".measurements").innerText();
    await $("input[type=range]").first().press("ArrowRight");
    assert.notEqual(await $(".measurements").innerText(), old, l.name);
    await click("#reset");
    assert.equal(await $(".measurements").innerText(), old);
  }
  for (const [path, title] of Object.entries({
    "": "Physics in motion.",
    labs: "Interactive labs",
    projects: "Projects",
    learning: "My learning",
    resources: "Reading list",
    review: "Spaced practice",
    offline: "Offline downloads",
    bookmarks: "Bookmarks",
  }))
    await visit(path, title);
  await visit("labs", "Interactive labs");
  await $("#dimension").selectOption("3D");
  assert.equal(await $(".card").count(), labs.filter((l) => l.spatial).length);
  await click('.card [data-save="lab/31"]');
  await page.reload();
  await visit("bookmarks", "Bookmarks");
  assert.equal(await $(".bookmark [href='#/lab/31']").count(), 1);
  await notebook(page, visit);
  await filmTour(page, visit);
  await checkPractice(page, visit);
  await checkHandbook(page, visit);
  await capstoneTour(page, visit);
  await workshopTour(page, visit);
  await debugTour(page, visit);
  assert.deepEqual(errors, []);
  console.log(
    `Visited ${routes.size} routes at 360px, all ${labs.length} live readouts update and reset`,
  );
} finally {
  await browser.close();
  if (server) await server.close();
}
