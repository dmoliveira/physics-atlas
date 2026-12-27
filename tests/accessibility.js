import { chromium } from "playwright";
import assert from "node:assert/strict";
import axe from "axe-core";
import { preview } from "vite";
const server = await preview({ preview: { host: "127.0.0.1", port: 4571 } });
const base = server.resolvedUrls.local[0] + "#/";
const pages = [
  "",
  "path/1",
  "path/21",
  "lesson/units",
  "lesson/stellar-radius",
  "lesson/units?part=context",
  "lesson/snell",
  "lesson/line-fit?part=context",
  "lab/9",
  "lab/1",
  "lab/47",
  "labs",
  "projects",
  "project/14",
  "project/20?part=solution&run=20",
  "project/23?part=solution",
  "debug",
  "debug/1",
  "debug/20",
  "capstones",
  "capstone/2",
  "workshops",
  "workshop/audio",
  "workshop/sensor-data",
  "compare/18",
  "compare/48",
  "compare/19?a=500&b=0.2&c=510&d=0.2",
  "videos",
  "videos?type=audio",
  "film/24",
  "film/28",
  "practice",
  "set?scope=p2&kind=mix&count=4&seed=13",
  "set?scope=p1&kind=applications&count=4&seed=12",
  "worksheet?scope=p4&seed=3",
  "worksheet?scope=y4&edition=2&kind=applications&count=8&seed=500",
  "workbooks",
  "handbook",
  "handbook/units",
  "handbook/constants",
  "learning",
  "bookmarks",
  "review",
  "offline",
  "community",
  "resources",
];
const keys = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
  "best-practice",
];
const browser = await chromium.launch();
try {
  const issues = [];
  for (const width of [1366, 360]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    await p.addInitScript({ content: axe.source });
    // Exercise the Control shortcut as well as the Mac label, even on
    // machines where a single platform is available.
    if (width > 1000)
      await p.addInitScript(() =>
        Object.defineProperty(navigator, "platform", { value: "Linux x86_64" }),
      );
    for (const route of pages) {
      await p.goto(base + route, { waitUntil: "domcontentloaded" });
      await p.locator("main h1").waitFor();
      if (!route) {
        await p
          .getByRole("button", {
            name: width > 1000 ? "Search Ctrl K" : "Search",
            exact: true,
          })
          .waitFor();
      }
      assert.notEqual(
        await p.locator("main h1").textContent(),
        "Page not found",
        route,
      );
      if (route.startsWith("lesson"))
        await p.waitForSelector("#model-figure svg");
      if (route.endsWith("part=context")) {
        await p.locator("#context-solution summary").click();
        await p.locator("#context .first-step summary").click();
      }
      if (route.startsWith("lab/")) await p.waitForSelector("#player canvas");
      if (route.startsWith("compare/"))
        await p.waitForSelector("#compare:not([inert])");
      if (route.startsWith("capstone/"))
        await p.waitForSelector("#design:not([inert])");
      if (route.startsWith("worksheet?")) await p.waitForSelector(".paper ol");
      if (route.startsWith("project/"))
        await p.waitForSelector("#tutorial pre");
      if (route.includes("part=solution")) {
        await p.waitForSelector("#solution-chart svg");
        await p.locator("#solution-table summary").click();
        await p.locator("#solution-table tbody tr").first().waitFor();
        await p.locator("#solution-player details summary").last().click();
      }
      if (route.startsWith("set?")) await p.waitForSelector("#set-question");
      if (route === "film/24") await p.locator('[data-checkpoint="0"]').click();
      if (route === "debug") await p.waitForSelector(".debug-tile");
      if (route.startsWith("debug/")) await p.waitForSelector("#db-editor");
      if (route === "offline") await p.waitForSelector(".pack");
      await p.evaluate(() => document.fonts.ready);
      const result = await p.evaluate(async (tags) => {
        const output = await window.axe.run(document, {
          runOnly: { type: "tag", values: tags },
          resultTypes: ["violations"],
        });
        return output.violations.map(({ id, impact, help, nodes }) => ({
          id,
          impact,
          help,
          count: nodes.length,
          nodes: nodes.slice(0, 8).map((n) => ({
            element: n.target,
            issue: n.failureSummary,
            source: n.html.slice(0, 160),
          })),
        }));
      }, keys);
      if (result.length) {
        issues.push({ width, route, result });
        console.error(width, route || "/", JSON.stringify(result));
      }
    }
    console.log(
      width + "px · " + pages.length + " accessibility scans complete",
    );
    await p.close();
  }
  assert.equal(issues.length, 0, "Review the accessibility findings above");
} finally {
  await browser.close();
  await server.close();
}
