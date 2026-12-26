import assert from "node:assert/strict";
import { unitGroups, convert, scientific } from "../src/study/units.js";
import { constants } from "../src/study/constants.js";

export async function checkHandbook(page, visit) {
  const $ = (s) => page.locator(s);
  const open = (url) => visit("handbook" + url, "Physics handbook");
  const noOverflow = () =>
    page.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        ![
          ...document.querySelectorAll(".ref-card,#convert-box,#unit-table"),
        ].some((el) => el.scrollWidth > el.clientWidth + 1),
    );
  await open("");
  assert.equal(await $(".ref-card").count(), 160);
  assert.ok(await noOverflow());
  await $("#ref-path").selectOption("1");
  assert.equal(await $(".ref-card").count(), 8);
  await $("#ref-search").fill("projectile");
  assert.equal(await $(".ref-card").count(), 1);
  await $("#ref-recall").check();
  assert.ok(await $(".ref-eq span").isHidden());
  await page.emulateMedia({ media: "print" });
  assert.ok(await $(".ref-eq span").isHidden());
  assert.ok(await $(".hand-tabs").isHidden());
  await page.emulateMedia({ media: "screen" });
  await $(".reveal-formula").click();
  assert.match(await $(".ref-eq span").innerText(), /R =/);
  await $(".ref-card summary").click();
  assert.match(await $(".ref-answer").innerText(), /m/);
  const bookmark = $(".ref-card [data-save]");
  if ((await bookmark.getAttribute("aria-pressed")) === "false")
    await bookmark.click();
  await $("#ref-saved").check();
  assert.equal(await $(".ref-card").count(), 1);
  await bookmark.click();
  await $("#clear-refs").click();
  assert.equal(await $(".ref-card").count(), 160);
  await open("?path=13");
  assert.equal(await $(".ref-card").count(), 8);
  await open("/constants");
  assert.equal(await $(".constant-card").count(), constants.length);
  assert.ok(await noOverflow());
  await $("#ref-search").fill("Planck constant");
  assert.equal(await $(".constant-card").count(), 2);
  await $(".constant-card button[data-number]").first().click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "6.62607015e-34",
  );
  await open("/units");
  for (const group of unitGroups) {
    await $("#unit-group").selectOption(group.id);
    const [value, a, b] = group.sample;
    assert.equal(await $("#unit-value").inputValue(), String(value));
    assert.equal(
      await $("#unit-table dd").count(),
      Object.keys(group.units).length,
    );
    assert.ok(await noOverflow(), group.id);
    await $("#unit-swap").click();
    assert.equal(await $("#unit-from").inputValue(), b);
    assert.equal(
      await $("#unit-value").inputValue(),
      scientific(convert(group, value, a, b).result),
    );
    await $("#unit-reset").click();
    assert.equal(await $("#unit-from").inputValue(), a);
  }
  await $("#unit-group").selectOption("temperature");
  await $("#unit-value").fill("-300");
  assert.match(await $("#unit-answer").innerText(), /absolute zero/);
  assert.ok(await $("#unit-copy").isDisabled());
  await $("#unit-value").fill("3.7e1");
  await $("#unit-to").selectOption("°F");
  assert.match(await $("#unit-answer strong").innerText(), /98.6/);
  await $("#unit-share").click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(link, /handbook\/units\?group=temperature/);
  await page.goto(link);
  await page.waitForFunction(
    () => document.querySelector("#unit-value")?.value === "37",
  );
  assert.equal(await $("#unit-to").inputValue(), "°F");
  assert.match(await $("#unit-answer strong").innerText(), /98.6/);
  await $("#unit-copy").click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "98.6",
  );
  console.log(
    "Handbook filters, bookmarking, printed recall, constants, 23 unit examples, swaps and sharing passed",
  );
}
