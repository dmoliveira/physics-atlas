import { books, bookSet } from "../src/study/books.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  config,
  setKey,
  setSelection,
  makeItem,
  scopes,
} from "../src/study/sets.js";
import pathOne from "../src/study/guides/1.js";
import applications from "../src/study/applications/2.js";
export async function checkPractice(page, visit) {
  const $ = (s) => page.locator(s),
    click = (s) => $(s).click();
  const cfg = config("scope=p1&seed=116&kind=mix&count=4");
  const questions = setSelection(cfg).map((row) => makeItem(row, pathOne));
  await visit("practice", "Practice sets");
  await $("#set-size").selectOption("16");
  await $("#set-scope").selectOption("p1");
  assert.equal(await $("#set-size").inputValue(), "8");
  await $("#set-size").selectOption("4");
  await $("#set-number").fill("116");
  await click('#make-set [value="set"]');
  await $("#set-prompt").waitFor();
  assert.equal(await $("#set-prompt").innerText(), questions[0].question);
  assert.equal(new URL(page.url()).hash, "#/set?" + setKey(cfg));
  await click('[data-pick="' + ((questions[0].answer + 1) % 3) + '"]');
  await $("#set-feedback h3.retry").waitFor();
  await click("#next-item");
  await click("#set-question .first-step summary");
  await $("#set-question .first-step p").waitFor();
  assert.equal(await $("#set-feedback").count(), 0);
  await $("#set-check input").fill(String(questions[1].answer));
  await click("#set-check button");
  await $("#set-feedback .success").waitFor();
  await visit("learning", "My learning");
  const pending = page.waitForEvent("download");
  await click('[data-action="export"]');
  const buffer = await readFile(await (await pending).path());
  const exported = JSON.parse(buffer);
  assert.equal(exported.sets[0].answers.filter((v) => v !== null).length, 2);
  await page.evaluate(() => localStorage.removeItem("physics-atlas.v1"));
  await page.reload();
  page.once("dialog", (d) => d.accept());
  await $("#backup").setInputFiles({
    name: "practice.json",
    mimeType: "application/json",
    buffer,
  });
  await page.getByText("Backup imported.").waitFor();
  await click(".mobile");
  await click(".study-menu summary");
  await click('.study-menu [href="#/practice"]');
  await click('main .entry[href^="#/set?"]');
  await $("#set-prompt").waitFor();
  assert.equal(await $("#set-prompt").innerText(), questions[2].question);
  await click('[data-pick="' + questions[2].answer + '"]');
  await click("#next-item");
  await click("#skip-item");
  await click("#next-item");
  assert.equal(await $(".score").innerText(), "2 / 4");
  await click("#retry-set");
  await click('[data-pick="' + questions[0].answer + '"]');
  await click("#next-item");
  await $("#set-check input").fill(String(questions[3].answer));
  await click("#set-check button");
  await click("#next-item");
  assert.equal(await $(".score").innerText(), "2 / 2");
  await click("#first-results");
  assert.equal(await $(".score").innerText(), "2 / 4");
  await page.reload();
  await $("#round-result").waitFor();
  assert.equal(await $(".score").innerText(), "2 / 4");
  await click('.set-nav [href^="#/worksheet"]');
  await $("#with-key").waitFor();
  assert.equal(await $(".paper > ol li").count(), 4);
  assert.equal(
    await $(".paper > ol li p").first().innerText(),
    questions[0].question,
  );
  assert.ok(await $("#key-set").isHidden());
  await page.emulateMedia({ media: "print" });
  assert.ok(await $("header").isHidden());
  assert.ok(await $("#key-set").isHidden());
  const noKey = await page.pdf({ format: "A4" });
  assert.equal(noKey.toString("ascii", 0, 4), "%PDF");
  await page.emulateMedia({ media: "screen" });
  await $("#with-key").check();
  assert.ok(await $("#key-set").isVisible());
  assert.equal(await $("#key-set li").count(), 4);
  const withKey = await page.pdf({ format: "A4" });
  assert.ok(withKey.byteLength > noKey.byteLength);
  await click("#copy-set");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    page.url(),
  );
  await visit(
    "worksheet?scope=y4&kind=numbers&seed=113&count=16",
    "Practice worksheet",
  );
  await $("#with-key").waitFor();
  assert.equal(await $(".paper > ol li").count(), 16);
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  const appConfig = config("scope=p2&kind=applications&count=4&seed=10");
  const tasks = setSelection(appConfig).map((r) => makeItem(r, applications));
  const first = tasks[0];
  await visit("practice?" + setKey(appConfig), "Practice sets");
  assert.equal(await $('#make-set [name="kind"]').inputValue(), "applications");
  await click('#make-set [value="set"]');
  await $("#set-prompt").waitFor();
  assert.equal(await $("#set-prompt").innerText(), first.question);
  assert.equal(await $("#set-check b").innerText(), first.unit);
  await click("#set-question .first-step summary");
  assert.equal(await $("#set-question .first-step p").innerText(), first.hint);
  await $("#set-check input").fill(String(first.answer * 10));
  await click("#set-check button");
  await $("#set-feedback h3.retry").waitFor();
  assert.ok((await $("#set-feedback").innerText()).includes(first.hint));
  const lesson = "#/lesson/" + first.l.slug + "?part=context";
  await click('#set-feedback a[href="' + lesson + '"]');
  await $("#context-answer").waitFor();
  assert.equal(await $("#context-question").innerText(), first.question);
  assert.ok(await $("#context").evaluate((n) => n === document.activeElement));
  await visit("set?" + setKey(appConfig), scopes[appConfig.scope]);
  await $("#set-check").waitFor();
  const second = tasks[1];
  await $("#set-check input").fill(second.answer.toPrecision(3));
  await click("#set-check button");
  await $("#set-feedback .success").waitFor();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("physics-atlas.v1")),
  );
  assert.ok(state.applications.includes(second.l.slug));
  assert.ok(!state.applications.includes(first.l.slug));
  await click('.set-nav [href^="#/worksheet"]');
  await $("#with-key").check();
  assert.equal(await $(".paper > ol li p").first().innerText(), first.question);
  assert.equal(await $("#key-set li p").first().innerText(), first.steps);
  assert.ok(
    (await $(".paper .working-space").first().innerText()).endsWith(first.unit),
  );
  await visit("workbooks", "Workbooks");
  assert.equal(await $(".book .entry").count(), 24);
  assert.equal(await $(".book a[download]").count(), 8);
  for (const link of await $(".book a[download]").all()) {
    const url = await link.evaluate((a) => a.href);
    const head = await page.request.head(url);
    assert.ok(head.ok(), url);
    assert.match(head.headers()["content-type"], /application\/pdf/);
  }
  await $(".book summary").last().click();
  await $(".book .entry").last().click();
  await $("#set-prompt").waitFor();
  assert.equal(new URL(page.url()).hash, "#/" + bookSet(books[3].paths.at(-1)));
  console.log(
    "Practice selection, resume, backup, feedback, retries, private sharing and printable keys passed",
  );
}
