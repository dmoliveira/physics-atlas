import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { options } from "../src/study/model.js";
import guides from "../src/study/guides/1.js";
export async function exampleTour(page) {
  const $ = (s) => page.locator(s),
    click = (s) => $(s).click();
  await $("#worked-answer").waitFor();
  assert.equal(await $("#worked-answer").innerText(), "12 cm");
  await click('[data-jump="worked"]');
  assert.ok(await $("#worked").evaluate((n) => n === document.activeElement));
  await $("#variable-0").press("ArrowRight");
  assert.equal(await $("#worked-answer").innerText(), "15 cm");
  assert.match(await $("#worked-question").innerText(), /50 pixels/);
  await $("#model-figure svg").waitFor();
  await click("#model-enlarge");
  await $(".big-example[open] .svg-viewport svg").waitFor();
  await $("#variable-1").press("ArrowRight");
  assert.equal(await $("#worked-answer").innerText(), "20 cm");
  await page.keyboard.press("Escape");
  await $("#worked > .explorer").waitFor();
  await $("#variable-1").press("ArrowLeft");
  const download = page.waitForEvent("download");
  await click("#save-figure");
  const file = await download;
  assert.equal(file.suggestedFilename(), "physics-atlas-units.svg");
  const contents = await readFile(await file.path(), "utf8");
  assert.match(contents, /50 pixels/);
  assert.match(contents, /15 cm/);
  assert.doesNotMatch(contents, /NaN|undefined|Infinity|<script/);
  assert.ok(
    await page.evaluate(
      (xml) =>
        !new DOMParser()
          .parseFromString(xml, "image/svg+xml")
          .querySelector("parsererror"),
      contents,
    ),
  );
  await click('[data-display="plot"]');
  await $("#sweep-axis").selectOption("1");
  await click('[data-display="table"]');
  assert.equal(await $("#model-table tbody tr").count(), 8);
  await click('#model-table [data-value="4"]');
  assert.equal(await $("#worked-answer").innerText(), "30 cm");
  assert.equal(await $("#value-1").innerText(), "6");
  assert.equal(await $("#model-table tr.selected button").innerText(), "6");
  await click('[data-display="plot"]');
  const box = await $("#model-plot svg").boundingBox();
  await page.mouse.click(box.x + box.width * 0.94, box.y + box.height * 0.5);
  assert.equal(await $("#worked-answer").innerText(), "45 cm");
  const address = page.url();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await click("#copy-example");
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(shared, address + "?example=59&view=plot&axis=1");
  await page.goto(shared);
  await $("#model-plot svg").waitFor();
  assert.equal(await $("#worked-answer").innerText(), "45 cm");
  assert.equal(await $("#sweep-axis").inputValue(), "1");
  await page.goto(address);
  await $("#model-figure svg").waitFor();
  await click("#model-reset");
  assert.equal(await $("#worked-answer").innerText(), "12 cm");
  await click('[data-jump="applied"]');
  assert.equal(await $("#solution li:visible").count(), 0);
  await click("#case-next");
  assert.equal(await $("#solution li:visible").count(), 1);
  await click("#case-all");
  assert.equal(await $("#solution li:visible").count(), 3);
  await click("#case-next");
  assert.equal(await $("#solution li:visible").count(), 0);
  await click('[data-jump="context"]');
  assert.ok(await $("#context").evaluate((n) => n === document.activeElement));
  assert.ok(await $("#context .row .success").isHidden());
  assert.equal(await $("#context-unit").innerText(), "mm");
  await click("#context .first-step summary");
  assert.match(
    await $("#context .first-step p").innerText(),
    /millimetres per pixel/,
  );
  await $("#context-answer").fill("32");
  await $("#context-answer").press("Enter");
  await $("#context-feedback.retry").waitFor();
  assert.ok(await $("#context .row .success").isHidden());
  await click("#context-solution summary");
  assert.match(await $("#context-solution p").innerText(), /25.6 mm/);
  await $("#context-answer").fill("25.6");
  await click("#context-check button");
  await $("#context-feedback.success").waitFor();
  assert.ok(await $("#context .row .success").isVisible());
  const correct = options("units", guides.units).indexOf(guides.units.correct);
  await click('[data-jump="concept"]');
  await click('[data-option="' + ((correct + 1) % 3) + '"]');
  await $("#concept-feedback .retry").waitFor();
  assert.ok(await $("#concept span.success").isHidden());
  await click('[data-option="' + correct + '"]');
  await $("#concept-feedback .success").waitFor();
  assert.ok(await $("#concept span.success").isVisible());
  await page.reload();
  await $("#concept span.success").waitFor();
  await $("#context .row .success").waitFor();
  console.log(
    "Worked calculations, graph and table selection, step reveal, concept retries and saved progress passed",
  );
}

export async function exampleOnPhone(page, l) {
  const $ = (s) => page.locator(s);
  await $("#worked-answer").waitFor();
  assert.ok(await $("#context-answer").isVisible(), l.slug);
  const result = await page.evaluate(() => {
    const v = document.querySelector("#variable-0"),
      old = document.querySelector("#worked-question").textContent;
    v.value = 0;
    v.dispatchEvent(new Event("input"));
    const a = document.querySelector("#worked-question").textContent;
    const w = document.documentElement.scrollWidth - innerWidth;
    const svg = document.querySelector("#model-figure svg");
    const box = svg.getBBox();
    const fits =
      box.x >= -1 &&
      box.y >= -1 &&
      box.x + box.width <= 601 &&
      box.y + box.height <= 281;
    document.querySelector('[data-display="plot"]').click();
    const markup =
      svg.innerHTML + document.querySelector("#model-plot svg").innerHTML;
    document.querySelector('[data-display="table"]').click();
    const n = document.querySelectorAll("#model-table tr.selected").length;
    const extra = document.documentElement.scrollWidth - innerWidth;
    return {
      changed: a !== old,
      overflow: Math.max(0, w, extra),
      active: n,
      finite: fits && !/(NaN|Infinity|undefined)/.test(markup),
    };
  });
  assert.deepEqual(
    result,
    { changed: true, overflow: 0, active: 1, finite: true },
    l.slug,
  );
}
