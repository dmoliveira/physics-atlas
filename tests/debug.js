import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { problems } from "../src/debug/problems.js";
import { runChecks, programText, checkData } from "../src/debug/runner.js";

export async function debugTour(page, visit) {
  const $ = (s) => page.locator(s);
  async function download(s) {
    const file = page.waitForEvent("download");
    await $(s).click();
    return readFile(await (await file).path(), "utf8");
  }
  const fits = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  await visit("debug", "Debug the model");
  await $(".debug-tile").first().waitFor();
  assert.equal(await $(".debug-tile").count(), problems.length);
  assert.ok(await fits());
  await $('.d-filters [href="#/debug?year=4"]').click();
  await $('.d-filters [aria-current="page"][href="#/debug?year=4"]').waitFor();
  assert.equal(await $(".debug-tile").count(), 6);
  assert.equal(
    await $('[href="#/debug/24"] img').getAttribute("src"),
    "./art/28.webp",
  );
  for (const p of problems) {
    await visit("debug/" + p.id, p.title);
    await $("#db-editor").waitFor();
    assert.equal(await $("#db-editor").inputValue(), p.initial);
    assert.equal(
      await $("#db-count").textContent(),
      runChecks(p, p.initial).passed + " / 25 passed",
    );
    assert.equal(await $("#db-values tr").count(), 5);
    const series = await $("#db-series").inputValue();
    await $("#db-series").selectOption(series === "4" ? "3" : "4");
    await $('[data-case="2"]').click();
    assert.equal(
      await $('[data-case="2"]').getAttribute("aria-pressed"),
      "true",
    );
    await $("#db-first").click();
    assert.equal(await $("#db-series").inputValue(), series);
    assert.ok(await fits(), p.title);
    if (p.id === 1) {
      await $('[data-save="debug/1"]').click();
      await $("#db-editor").fill("speed / (angle - 45)");
      await $("#db-run").click();
      assert.match(await $("#db-values").innerText(), /Undefined/);
      await $("#db-editor").fill("x = 1");
      await $("#db-run").click();
      assert.ok(await $("#db-results").isHidden());
      assert.equal(await $("#db-editor").getAttribute("aria-invalid"), "true");
      await page.reload();
      assert.equal(await $("#db-editor").inputValue(), "x = 1");
      await $("#db-reset").click();
      assert.equal(await $("#db-editor").inputValue(), p.initial);
      await $("#db-undo").click();
      assert.equal(await $("#db-editor").inputValue(), "x = 1");
      await $("#db-solution summary").click();
      await $("#db-use").click();
      assert.equal(await $("#db-editor").inputValue(), p.solution);
    } else await $("#db-editor").fill(p.solution);
    assert.ok(await $(".db-files").isHidden());
    if (p.id % 2 === 0) await $("#db-run").click();
    else await $("#db-editor").press("Control+Enter");
    assert.equal(await $("#db-count").textContent(), "25 / 25 passed");
    assert.equal(await $("#db-done").innerText(), "Repaired");
    assert.equal(await $(".d-legend").innerText(), "Curves overlap");
    assert.ok(await fits(), p.title);
    if (p.id === 1 || p.id === 20) {
      const success = runChecks(p, p.solution);
      assert.equal(await download("#db-js"), programText(p, success));
      assert.equal(await download("#db-csv"), checkData(p, success));
    }
  }
  await visit("learning", "My learning");
  const data = JSON.parse(await download('[data-action="export"]'));
  assert.equal(data.repairs.length, problems.length);
  assert.ok(data.saved.includes("debug/1"));
  assert.equal(data.programs[problems.at(-1).id], problems.at(-1).solution);
  await visit("debug", "Debug the model");
  await $(".debug-tile").first().waitFor();
  assert.equal(await $(".debug-tile .success").count(), problems.length);
  await visit("bookmarks", "Bookmarks");
  await $('.bookmark [href="#/debug/1"]').click();
  await $("#db-editor").waitFor();
  assert.equal(await $("#db-count").textContent(), "25 / 25 passed");
  console.log(
    "All 24 editable models, plots, 600 checks, input errors, undo, exports, persistence and bookmarks passed",
  );
}
