import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { workshops, trialFor } from "../src/workshops/catalog.js";
import {
  basePair,
  choices,
  comparisonURL,
  results,
} from "../src/workshops/model.js";
import { labs } from "../src/labs.js";
import { paths } from "../src/course.js";
import { readable } from "../src/study/plot.js";
export async function workshopTour(page, visit) {
  const $ = (s) => page.locator(s),
    click = (s) => $(s).click();
  const values = () =>
    $(".pair-control input[type=number]").evaluateAll((nodes) =>
      nodes.map((n) => n.valueAsNumber),
    );
  const narrow = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  async function download(button) {
    const pending = page.waitForEvent("download");
    await click(button);
    return readFile(await (await pending).path());
  }
  await visit("workshops", "Guided workshops");
  assert.equal(await $(".w-card").count(), workshops.length);
  await click('[href="#/workshops?area=2"]');
  await $('.w-filters [href="#/workshops?area=2"][aria-current]').waitFor();
  assert.equal(await $(".w-card").count(), 4);
  for (const w of workshops) {
    await visit("workshop/" + w.slug, w.title);
    assert.equal(await $(".w-step").count(), 4);
    for (const t of w.trials) {
      const lab = labs[t.id - 1],
        options = choices(t);
      await visit("compare/" + t.id, lab.name);
      await $("#compare:not([inert])").waitFor();
      assert.equal(
        await $('.pair-after a[href^="#/film/"]').getAttribute("href"),
        "#/film/" + paths[lab.path - 1].film,
      );
      assert.deepEqual(await values(), basePair(t));
      assert.equal(await $(".pair-side canvas").count(), 2);
      if (lab.spatial) {
        await click("#pair-camera summary");
        const before = await $(".pair-side canvas").evaluateAll((nodes) =>
          nodes.map((n) => n.toDataURL()),
        );
        await $("#pair-yaw").press("ArrowLeft");
        assert.equal(await $("#pair-yaw-value").textContent(), "22°");
        const after = await $(".pair-side canvas").evaluateAll((nodes) =>
          nodes.map((n) => n.toDataURL()),
        );
        assert.ok(
          before.every((img, i) => img !== after[i]),
          lab.name + " camera rotation",
        );
      }
      assert.equal(await $("#pair-output").isHidden(), true);
      if (t.id === 13) {
        await click('[data-predict="' + options.indexOf(t.others[0]) + '"]');
        await $("#explanation .retry").waitFor();
        assert.equal(await $("#prediction-state").innerText(), "");
      }
      await click('[data-predict="' + options.indexOf(t.answer) + '"]');
      await $("#explanation .success").waitFor();
      assert.ok(await $("#pair-output").isVisible());
      const target = results(lab, basePair(t))[t.metric];
      const numbers = await $(".focus-pair td").allTextContents();
      assert.equal(numbers[1], readable(target[2]), t.lesson);
      const old = await $("#pair-time").inputValue();
      await click("#step-pair");
      assert.notEqual(await $("#pair-time").inputValue(), old);
      await click("#pair-swap");
      assert.deepEqual(await values(), [...t.b, ...t.a]);
      await $("#slider-pair-0").press("Home");
      assert.equal(
        Number(await $("#exact-pair-0").inputValue()),
        lab.controls[0][2],
      );
      assert.ok(await narrow(), t.lesson + " readings overflow");
    }
  }
  await visit("compare/13", "Vector components");
  await click('[data-save="compare/13"]');
  await click("#pair-focus");
  assert.ok(await $("#slider-pair-0").isHidden());
  await click("#pair-focus");
  assert.ok(await $("#slider-pair-0").isVisible());
  await click("#play-pair");
  await page.waitForFunction(
    () => document.querySelector("#pair-time").valueAsNumber > 165,
  );
  await click("#play-pair");
  await $("#exact-pair-3").fill("-60");
  await $("#exact-pair-3").press("Enter");
  assert.deepEqual(await values(), [8, 0, 8, -60]);
  await click("#copy-pair");
  const url = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(new URL(url).hash, "#/" + comparisonURL(13, [8, 0, 8, -60]));
  assert.equal(url, page.url());
  await click("#save-pair");
  await click("#save-pair");
  assert.match(await $("#pair-status").innerText(), /already/);
  const png = await download("#pair-png");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [2400, 1060]);
  const csv = (await download("#pair-csv")).toString();
  assert.match(csv, /Heading.*0,-60,-60/);
  assert.match(csv, /East.*8,4/);
  await page.reload();
  await $("#pair-work").waitFor();
  assert.deepEqual(await values(), [8, 0, 8, -60]);
  assert.ok(await $("#prediction").isHidden());
  await click("#pair-reset");
  assert.deepEqual(await values(), basePair(trialFor(13)));
  await click("#full-lab-0");
  await $("#lab-notebook").waitFor();
  assert.equal(await $("#observations tbody tr").count(), 2);
  await $("#control-0").press("End");
  await click("#compare-lab");
  await $("#pair-work").waitFor();
  assert.deepEqual((await values()).slice(0, 2), [10, 0]);
  await visit("workshop/robotics", "Build a robot arm");
  await click('[data-save="workshop/robotics"]');
  await click('.workshop-guide [href="#/community?topic=robotics"]');
  await $("#topic-name").waitFor();
  assert.equal(await $("#topic-name").inputValue(), "robotics");
  await visit("community", "Community");
  assert.equal(await $(".forum-doors a").count(), 3);
  await $("#topic-name").selectOption("electronics");
  await $("#topic-trial").selectOption("36");
  await click("#copy-starter");
  const text = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(text.includes(comparisonURL(36, basePair(trialFor(36)))));
  assert.ok(!text.includes("private note") && !text.includes("angles <b>"));
  assert.equal(text, await $("#starter-text").inputValue());
  assert.equal(await $("#topic-trial option").count(), 4);
  assert.ok(await narrow());
  await page.reload();
  await $("#topic-trial").waitFor();
  assert.equal(await $("#topic-trial").inputValue(), "36");
  await visit("learning", "My learning");
  const data = JSON.parse(await download('[data-action="export"]'));
  assert.equal(data.predictions.length, labs.length);
  assert.ok(data.saved.includes("workshop/robotics"));
  assert.ok(data.saved.includes("compare/13"));
  console.log(
    "Twelve workshops, all 48 comparisons, notebook transfer, PNG, CSV, private setup links and community prompts passed",
  );
}
