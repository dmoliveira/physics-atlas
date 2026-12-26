import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

export async function notebook(page, visit) {
  const $ = (s) => page.locator(s),
    click = (s) => $(s).click();
  await visit("lab/1?a=20&b=35", "Projectile motion");
  await $("#player").waitFor();
  assert.equal(await $("#control-0").inputValue(), "20");
  await click("#step");
  assert.equal((await $("#play").innerText()).trim(), "Play");
  await $("#speed").selectOption("0.5");
  await click("#expand");
  await $(".expanded[open] canvas").waitFor();
  await page.keyboard.press("Escape");
  await $(".expanded:not([open])").waitFor({ state: "attached" });
  await click("#test-run");
  await $("#test-result .retry").waitFor();
  const exact = page.getByLabel("Exact Launch angle");
  await exact.fill("45");
  await exact.press("Enter");
  await click("#test-run");
  await $("#test-result .success").waitFor();
  await click("#record");
  await click("#record");
  assert.equal(await $("#observations tbody tr").count(), 1);
  await click('[data-preset="0"]');
  await click("#record");
  await click('[data-preset="1"]');
  await click("#record");
  await $("#axis").selectOption("1");
  await $("#reading").selectOption("3");
  assert.equal(await $("#result-chart .pt").count(), 3);
  const name = "angles <b>30 & 60</b>";
  await $("#lab-notes").fill(name);
  const download = async (selector) => {
    const promise = page.waitForEvent("download");
    await click(selector);
    return readFile(await (await promise).path());
  };
  const csv = await download("#csv");
  assert.match(csv.toString(), /25,60,55\.174/);
  const png = await download("#snapshot");
  assert.equal(png.toString("ascii", 1, 4), "PNG");
  await page.reload();
  await $("#result-chart svg").waitFor();
  assert.equal(await $("#lab-notes").inputValue(), name);
  assert.match(await $("#test-result").textContent(), /completed/);
  await click('[data-restore="1"]');
  assert.equal(await $("#control-1").inputValue(), "30");
  await click('[data-drop="2"]');
  assert.equal(await $("#observations tbody tr").count(), 2);
  await visit("learning", "My learning");
  assert.match(
    await page.locator("main").innerText(),
    /1 of 40 challenges completed/,
  );
  const backup = JSON.parse(
    (await download('[data-action="export"]')).toString(),
  );
  assert.deepEqual(backup.runs["1"], [
    [20, 45],
    [25, 30],
  ]);
  assert.equal(backup.labNotes["1"], name);
  assert.deepEqual(backup.challenges, [1]);
  console.log(
    "Shared settings, stepping, precise inputs, challenges, notebook plots, CSV, PNG and backup passed",
  );
}
