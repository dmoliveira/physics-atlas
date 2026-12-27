import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium, webkit } from "playwright";
import { preview } from "vite";
const remote = process.env.ATLAS_URL;
let substitute,
  disconnected = false;
const server = remote
  ? null
  : await preview({
      base: "/class/physics/",
      plugins: [
        {
          name: "simulate-inconsistent-deployment",
          configurePreviewServer(vite) {
            vite.middlewares.use((req, res, next) => {
              if (disconnected) {
                res.statusCode = 503;
                return res.end("Disconnected");
              }
              if (!substitute || !req.url.endsWith("/downloads.json"))
                return next();
              res.setHeader("Content-Type", "application/json");
              res.setHeader("Cache-Control", "no-store");
              res.end(JSON.stringify(substitute));
            });
          },
        },
      ],
      preview: { host: "127.0.0.1", port: 4548 },
    });
const base = remote || server.resolvedUrls.local[0];
console.log("Offline test scope", base);
const codecs = process.env.ATLAS_PLAY === "1";
const real = JSON.parse(await readFile("dist/downloads.json", "utf8"));
try {
  for (const engine of codecs ? [chromium, webkit] : [chromium]) {
    disconnected = false;
    const browser = await engine.launch();
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 780 },
    });
    const page = await ctx.newPage(),
      errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.setDefaultTimeout(remote ? 120000 : 30000);
    const $ = (s) => page.locator(s),
      click = (s) => $(s).click();
    async function visit(route, target) {
      await page.goto(base + "#/" + route, { waitUntil: "domcontentloaded" });
      await $(target).waitFor();
      console.log(engine.name(), route);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      );
    }
    async function save(id) {
      await click('[data-install="' + id + '"]');
      await page.waitForFunction(
        (id) =>
          document.querySelector(
            '[data-pack="' + id + '"] .pack-tag.success',
          ) || document.querySelector("#pack-message.retry"),
        id,
      );
      assert.equal(
        await $("#pack-message.retry").count(),
        0,
        await $("#pack-message").innerText(),
      );
      await $("#pack-list:not([inert])").waitFor();
      console.log(engine.name(), "saved", id);
    }
    try {
      await visit("offline", '[data-install="core"]');
      assert.equal(
        await page.evaluate(() => navigator.serviceWorker.controller),
        null,
      );
      assert.ok(await $('[data-install="films"]').isDisabled());
      await page.evaluate(() =>
        caches.open("unrelated-course-test").then(() => null),
      );
      if (!remote) {
        await click('[data-install="core"]');
        await click("#cancel-save");
        await $("#pack-message.retry").waitFor();
        assert.match(await $("#pack-message").innerText(), /cancelled/);
        await $("#pack-list:not([inert])").waitFor();
        assert.equal(
          await page.evaluate(() => navigator.serviceWorker.controller),
          null,
        );
      }
      await save("core");
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
      const own = await page.evaluate(
        () => navigator.serviceWorker.controller.scriptURL,
      );
      assert.equal(own, base + "worker.js");
      if (!remote) {
        // Supply an inconsistent edition, as during a non-atomic deployment.
        const bad = structuredClone(real);
        bad.packs.core.edition = "a".repeat(64);
        bad.packs.core.items[4][2] = "b".repeat(64);
        const keys = await page.evaluate(() => caches.keys());
        substitute = bad;
        await click("#recheck");
        await click('[data-install="core"]');
        await $("#pack-message.retry").waitFor();
        assert.match(await $("#pack-message").innerText(), /changed during/);
        await $("#pack-list:not([inert])").waitFor();
        assert.deepEqual(await page.evaluate(() => caches.keys()), keys);
        substitute = null;
        await click("#recheck");
        await $('[data-pack="core"] .pack-tag.success').waitFor();
        await page
          .locator('[data-install="core"]')
          .waitFor({ state: "detached" });
        for (const id of ["audio", "workbooks", "films", "clips"])
          await save(id);
      }
      disconnected = true;
      await ctx.setOffline(true);
      await page.reload({ waitUntil: "domcontentloaded" });
      await $('[data-pack="core"] .pack-tag.success').waitFor();
      await visit("lesson/projectiles?example=77", "#model-figure svg");
      await click('[data-save="lesson/projectiles"]');
      await $("#variable-0").press("ArrowLeft");
      await visit("lab/9", "#player canvas");
      await visit("lab/47", "#player canvas");
      await visit("compare/48", "#compare:not([inert])");
      await click("#reveal-pair");
      await $("#pair-work").waitFor();
      await visit("capstone/4", "#design:not([inert])");
      await click("#d-record");
      await visit("practice", "#make-set");
      await visit("lesson/units?part=context", "#context-answer");
      await $("#context-answer").fill("25.6");
      await click("#context-check button");
      await $("#context-feedback.success").waitFor();
      await visit(
        "set?scope=y4&kind=applications&count=4&seed=25",
        "#set-check input",
      );
      await visit("debug/3", "#db-editor");
      await $("#db-editor").fill("Math.abs(tone - tuning)");
      await click("#db-run");
      assert.equal(await $("#db-count").textContent(), "25 / 25 passed");
      await visit("lesson/redshift", "#model-figure svg");
      await visit("lesson/line-fit", "#model-figure svg");
      await $('.related-lesson [href="#/lesson/tangent"]').waitFor();
      await visit("path/21", '#reading-links [href$="pmd431.htm"]');
      await visit("project/24?part=solution&run=25", "#solution-chart svg");
      assert.match(
        await $(".solution-result").innerText(),
        /-0\.333 V at 300 ns/,
      );
      await visit("film/28", "#feature");
      assert.equal(
        await $("#feature track").getAttribute("src"),
        "./films/28.vtt",
      );
      await visit("project/20?part=solution&run=20", "#solution-chart svg");
      assert.equal(await $("#solution-input").inputValue(), "20");
      await $("#solution-input").selectOption("0");
      assert.match(await $(".solution-result").innerText(), /12.00000 days/);
      await click("#solution-table summary");
      await $("#solution-table tbody tr").first().waitFor();
      assert.equal(await $("#solution-table tr").count(), 49);
      await visit("handbook/constants", "h1");
      if (!remote) {
        const report = await page.evaluate(async () => {
          const ranges = [];
          for (const h of ["bytes=4-7", "bytes=-8", "bytes=999999999-"]) {
            const res = await fetch("./films/24.mp4", {
              headers: { Range: h },
            });
            ranges.push([
              res.status,
              res.headers.get("Content-Range"),
              (await res.arrayBuffer()).byteLength,
            ]);
          }
          const pdf = await fetch("./workbooks/year-4-key.pdf");
          const track = await fetch("./films/21.vtt");
          return {
            ranges,
            pdf: await (await pdf.blob()).slice(0, 4).text(),
            vtt: (await track.text()).slice(0, 6),
          };
        });
        const length = real.packs.films.items.find(
          (i) => i[0] === "films/24.mp4",
        )[1];
        assert.deepEqual(report.ranges, [
          [206, "bytes 4-7/" + length, 4],
          [206, "bytes " + (length - 8) + "-" + (length - 1) + "/" + length, 8],
          [416, "bytes */" + length, 0],
        ]);
        assert.equal(report.pdf, "%PDF");
        assert.equal(report.vtt, "WEBVTT");
        await visit("lesson/units", "#task");
        await click('[data-action="listen"]');
        await page.waitForFunction(
          () => document.querySelector("audio").currentTime > 0,
        );
        if (codecs) {
          await visit("film/24", "#feature");
          await $("#feature").evaluate((v) => {
            v.muted = true;
            v.textTracks[0].mode = "showing";
          });
          await click('.chapters [data-seek="2"]');
          await page.waitForFunction(() => {
            const v = document.querySelector("video");
            return (
              v.currentTime > 6 &&
              v.readyState >= 2 &&
              v.textTracks[0].cues?.length > 10 &&
              !v.paused
            );
          });
          await visit("lab/4?clip=1", "video");
          await $("video").evaluate(async (v) => {
            v.muted = true;
            await v.play();
          });
          await page.waitForFunction(
            () => document.querySelector("video").currentTime > 0,
          );
        }
      }
      await page.reload({ waitUntil: "domcontentloaded" });
      await visit("bookmarks", ".bookmark");
      assert.equal(
        await $('.bookmark [href="#/lesson/projectiles"]').count(),
        1,
      );
      await visit("capstone/4", ".design-trial");
      await visit("offline", '[data-remove="core"]');
      if (!remote) {
        await click('[data-remove="audio"]');
        await $('[data-install="audio"]').waitFor();
        assert.equal(await $(".pack-tag.success").count(), 4);
      }
      page.once("dialog", (d) => d.accept());
      await click('[data-remove="core"]');
      await $('[data-install="core"]').waitFor();
      assert.deepEqual(await page.evaluate(() => caches.keys()), [
        "unrelated-course-test",
      ]);
      assert.deepEqual(
        await page.evaluate(
          () => JSON.parse(localStorage.getItem("physics-atlas.v1")).saved,
        ),
        ["lesson/projectiles"],
      );
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "offline navigation, transfers, integrity checks and removal passed",
      );
    } catch (error) {
      console.log(
        page.url(),
        await $("#pack-message").allTextContents(),
        errors,
      );
      throw error;
    } finally {
      await browser.close();
    }
  }
} finally {
  if (server) await server.close();
}
