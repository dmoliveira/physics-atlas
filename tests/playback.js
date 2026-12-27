import { filmQuestions } from "../src/film/prompts.js";
import { capstones } from "../src/capstones/catalog.js";
import { designURL } from "../src/capstones/records.js";
// Separate from the navigation test so CI runners can use a browser
// without licensed H.264/AAC codecs. This script requires both codecs.
import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { stories } from "../src/film/stories.js";
const server = process.env.ATLAS_URL
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4588 } });
const base = process.env.ATLAS_URL || server.resolvedUrls.local[0];
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(process.env.ATLAS_URL ? 90000 : 15000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.stack));
      const items = process.env.ATLAS_URL
        ? stories.filter((f) =>
            [1, 3, 13, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28].includes(f.id),
          )
        : stories;
      for (const f of items) {
        await page.goto(base + "#/film/" + f.id);
        await page
          .getByRole("heading", { level: 1, name: f.title, exact: true })
          .waitFor();
        const video = page.locator("#feature");
        await video.evaluate((v) => {
          v.muted = true;
          v.textTracks[0].mode = "showing";
        });
        if (f.id === 24) await page.locator("#pause-checks").check();
        await page.locator('.chapters [data-seek="2"]').click();
        if (f.id === 24) {
          await page.locator("#film-problem h3").waitFor();
          assert.ok(await video.evaluate((v) => v.paused));
          await page
            .locator(
              '[data-film-choice="' + filmQuestions(f.id)[0].correct + '"]',
            )
            .click();
          await page.locator("#film-response .success").waitFor();
          await page.locator("#pause-checks").uncheck();
          await page.locator("#film-continue").click();
          await page.locator("#film-problem").waitFor({ state: "hidden" });
        }
        await page.waitForFunction(() => {
          const v = document.querySelector("#feature");
          return (
            v.error ||
            (!v.paused &&
              v.currentTime > 6 &&
              v.readyState >= 2 &&
              v.textTracks[0]?.cues?.length > 10 &&
              v.textTracks[0]?.activeCues?.length > 0)
          );
        });
        const sample = await video.evaluate((v) => {
          v.pause();
          return {
            time: v.currentTime,
            error: v.error?.message,
            width: v.videoWidth,
            height: v.videoHeight,
            seconds: v.duration,
            cues: v.textTracks[0]?.cues?.length,
          };
        });
        assert.ok(!sample.error, f.title + " " + sample.error);
        assert.deepEqual([sample.width, sample.height], [1280, 720]);
        assert.ok(sample.seconds >= 60 && sample.cues >= 14);
        const target = f.scenes[2];
        assert.equal(
          await page.locator("#follow-along .btn").getAttribute("href"),
          target.settings
            ? "#/" + designURL(capstones[f.capstone - 1], target.settings)
            : "#/lab/" + target.lab + "?a=" + target.a + "&b=" + target.b,
        );
        if (f.id === 1) {
          await page.reload();
          await page.locator("#resume-film").click();
          await page.waitForFunction(
            (t) => document.querySelector("#feature").currentTime >= t,
            Math.floor(sample.time),
          );
          await video.evaluate((v) => {
            v.muted = true;
            v.pause();
          });
          await page.locator("#follow-along .btn").click();
          assert.equal(
            await page.locator("#control-0").inputValue(),
            String(target.a),
          );
          assert.equal(
            await page.locator("#control-1").inputValue(),
            String(target.b),
          );
        }
      }
      for (const id of [
        1, 8, 19, 20, 31, 38, 40, 41, 42, 43, 44, 45, 46, 47, 48,
      ]) {
        await page.goto(base + "#/lab/" + id + "?clip=1");
        await page
          .locator('video[src="./clips/' + id + '.mp4"]')
          .evaluate((v) => {
            v.muted = true;
            return v.play();
          });
        await page.waitForFunction(
          () => document.querySelector("video").currentTime > 0.1,
        );
        assert.equal(
          await page.locator("video").evaluate((v) => {
            v.pause();
            return v.duration;
          }),
          18,
        );
      }
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        items.length,
        "films and caption tracks, playback, question pauses, resume, lab settings and 15 lab clips passed",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  if (server) await server.close();
}
