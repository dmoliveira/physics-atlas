import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { capstones } from "../src/capstones/catalog.js";
import { designURL } from "../src/capstones/records.js";
import { stories } from "../src/film/stories.js";
export async function capstoneTour(page, visit) {
  const $ = (s) => page.locator(s),
    click = (s) => $(s).click();
  const inputs = () =>
    $(".design-control input[type=number]").evaluateAll((list) =>
      list.map((el) => el.valueAsNumber),
    );
  async function download(selector) {
    const pending = page.waitForEvent("download");
    await click(selector);
    return readFile(await (await pending).path());
  }
  const note = "A private note about this model <test> & more.";
  await visit("capstones", "Capstone projects");
  assert.equal(await $(".design-card").count(), 4);
  for (const c of capstones) {
    await visit("capstone/" + c.id, c.title);
    await $("#design:not([inert])").waitFor();
    const start = c.presets[0].slice(1);
    assert.deepEqual(await inputs(), start);
    const slider = $("#d-slider-0");
    await slider.press(
      start[0] === c.controls[0][3] ? "ArrowLeft" : "ArrowRight",
    );
    assert.notDeepEqual(await inputs(), start);
    await $("#d-value-0").fill(String(start[0]));
    await $("#d-value-0").press("Tab");
    assert.equal(Number(await slider.inputValue()), start[0]);
    await $("#design-preset").selectOption("1");
    assert.deepEqual(await inputs(), c.presets[1].slice(1));
    await click("#d-reset");
    assert.deepEqual(await inputs(), start);
    await $("#d-scrub").press("Home");
    await click("#d-next");
    assert.equal(await $("#d-scrub").inputValue(), "1");
    await click("#d-play");
    await page.waitForFunction(
      () => document.querySelector("#d-scrub").valueAsNumber > 2,
    );
    await click("#d-play");
    await click("#d-large");
    await $("#design-full[open]").waitFor();
    await page.keyboard.press("Escape");
    await $("#design-home #d-large").waitFor();
    await click("#d-record");
    await $("#d-notes").fill(note + c.id);
    for (const box of await $("#design-tasks [data-milestone]").all())
      await box.check();
    await click("details:has(#try-design) summary");
    await click("#try-design");
    assert.deepEqual(await inputs(), c.solution);
    assert.equal(await $(".target-card.met").count(), c.goals.length);
    await click("#d-record");
    assert.equal(await $(".design-trial").count(), 2);
    assert.match(await $("#d-complete").innerText(), /Project complete/);
    await click('[data-remove="0"]');
    assert.equal(await $(".design-trial").count(), 1);
    await click(".trial-undo button");
    assert.equal(await $(".design-trial").count(), 2);
    assert.match(await $("#d-complete").innerText(), /Project complete/);
    await click("#d-share");
    const url = new URL(
      await page.evaluate(() => navigator.clipboard.readText()),
    );
    assert.equal(url.hash, "#/" + designURL(c, c.solution));
    const data = (await download("#d-data")).toString().trimEnd().split("\r\n");
    const model = c.model(...c.solution);
    assert.equal(data.shift(), model.headers.join(","));
    assert.equal(data.length, model.rows.length);
    // Math.exp and trigonometric functions may differ in their last bit across engines.
    data.forEach((row, i) => {
      const cells = row.split(",");
      assert.equal(cells.length, model.headers.length);
      cells.forEach((v, j) => {
        const ref = model.rows[i][j];
        assert.ok(
          v.trim() &&
            Math.abs(Number(v) - ref) <= 1e-10 * Math.max(1, Math.abs(ref)),
          c.title +
            " row " +
            i +
            " column " +
            j +
            " expected " +
            ref +
            " got " +
            v,
        );
      });
    });
    const img = await download("#d-png");
    assert.equal(img.readUInt32BE(16), 1800);
    assert.equal(img.readUInt32BE(20), 900);
    const report = (await download("#d-report")).toString();
    assert.ok(report.includes(note + c.id));
    assert.ok(report.includes("Saved trial 2"));
    await click('[data-jump="design-code"]');
    const js = (await download("#d-code")).toString();
    assert.ok(
      js.startsWith(
        (await readFile("src/capstones/models/" + c.id + ".js", "utf8")).trim(),
      ),
    );
    assert.ok(js.includes("(" + c.solution.join(", ") + ");"));
    await click('[data-save="capstone/' + c.id + '"]');
    const story = stories.find((f) => f.id === c.film);
    await visit("film/" + c.film, story.title);
    await click(".transcript summary");
    const links = $(".transcript a[href^='#/capstone/']");
    assert.equal(await links.count(), 5);
    const settings = story.scenes.filter((s) => s.settings)[1].settings;
    await links.nth(1).click();
    await $("#design:not([inert])").waitFor();
    assert.deepEqual(await inputs(), settings);
    await click('[data-load="0"]');
    assert.deepEqual(await inputs(), c.solution);
  }
  await visit("learning", "My learning");
  const buffer = await download('[data-action="export"]');
  assert.equal(
    Object.keys(JSON.parse(buffer).designs).length,
    capstones.length,
  );
  await page.evaluate(() => localStorage.removeItem("physics-atlas.v1"));
  await page.reload();
  page.once("dialog", (d) => d.accept());
  await $("#backup").setInputFiles({
    name: "capstone.json",
    mimeType: "application/json",
    buffer,
  });
  await page.getByText("Backup imported.").waitFor();
  await visit("bookmarks", "Bookmarks");
  assert.equal(await $(".bookmark [href^='#/capstone/']").count(), 4);
  for (const c of capstones) {
    await visit("capstone/" + c.id, c.title);
    await $("#design:not([inert])").waitFor();
    assert.deepEqual(await inputs(), c.solution);
    assert.equal(await $("#d-notes").inputValue(), note + c.id);
    assert.match(await $("#d-complete").innerText(), /Project complete/);
    assert.equal(await $(".design-trial").count(), 2);
  }
  console.log(
    "Four capstones, playback, milestones, mobile inputs, video deep links, private reports, source and data downloads, and backup restore passed",
  );
}
