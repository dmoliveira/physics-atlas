import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { studies } from "../src/solutions/studies.js";
import { program } from "../src/solutions/export.js";

export async function projectTour(page, path) {
  const $ = (s) => page.locator(s);
  const study = studies[path.id];
  const last = study.options.at(-1)[0];
  const source = await readFile(`src/solutions/models/${path.id}.js`, "utf8");
  const run = (await import(`../src/solutions/models/${path.id}.js`)).default;
  await $("#project-solution summary").click();
  await $("#solution-chart svg").waitFor();
  const initial = await $(".solution-result").innerText();
  await $("#solution-input").selectOption(String(last));
  assert.notEqual(
    await $(".solution-result").innerText(),
    initial,
    path.project,
  );
  const data = run(last);
  assert.equal(
    await $(".solution-result").innerText(),
    data.summary,
    path.project,
  );
  assert.equal(
    await $("#solution-chart .reference").count(),
    data.reference ? 1 : 0,
  );
  const slider = $("#solution-point");
  await slider.press("Home");
  assert.equal(await slider.inputValue(), "0");
  await slider.press("End");
  assert.equal(await slider.inputValue(), String(data.rows.length - 1));
  assert.equal(await $("#solution-values dd").count(), data.columns.length);
  await $("#solution-column").selectOption("2");
  assert.equal(
    await $("#solution-chart .chart-label").innerText(),
    data.columns[2],
  );
  assert.doesNotMatch(
    await $("#solution-chart").innerHTML(),
    /NaN|Infinity|undefined/,
  );
  await $("#solution-table summary").click();
  await $("#solution-table tbody tr").first().waitFor();
  assert.equal(await $("#solution-table tbody tr").count(), data.rows.length);
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    path.project,
  );
  const readLink = async (id) => {
    const href = await $("#solution-" + id).getAttribute("href");
    return decodeURIComponent(href.split(",")[1]);
  };
  assert.equal(await readLink("program"), program(source, last), path.project);
  const lines = (await readLink("data")).trim().split("\r\n");
  assert.deepEqual(lines.shift().split(","), data.columns);
  assert.equal(lines.length, data.rows.length);
  // Different JS engines can round trigonometric results a few ulps apart.
  for (const [i, line] of lines.entries()) {
    const cells = line.split(",");
    assert.equal(cells.length, data.columns.length);
    for (const [j, cell] of cells.entries()) {
      const expected = data.rows[i][j];
      if (expected === null) assert.equal(cell, "");
      else {
        assert.notEqual(cell, "");
        assert.ok(
          Math.abs(Number(cell) - expected) <=
            1e-10 * Math.max(1, Math.abs(expected)),
          path.project,
        );
      }
    }
  }
  if (path.id === 20) {
    const download = page.waitForEvent("download");
    await $("#solution-program").click();
    assert.equal(
      await readFile(await (await download).path(), "utf8"),
      program(source, last),
    );
    await $("#solution-share").click();
    const url = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(
      new URL(url).hash,
      "#/project/20?part=solution&run=-30&column=2",
    );
    await page.goto(url);
    await $("#solution-chart svg").waitFor();
    assert.equal(await $("#solution-input").inputValue(), "-30");
    assert.equal(await $("#solution-column").inputValue(), "2");
  }
}
