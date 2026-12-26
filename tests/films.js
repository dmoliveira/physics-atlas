import assert from "node:assert/strict";
import { stories } from "../src/film/stories.js";

export async function filmTour(page, visit) {
  const $ = (s) => page.locator(s),
    click = (s) => $(s).click();
  await visit("videos", "Videos & audio");
  assert.equal(await $("#shelf .card").count(), stories.length);
  await $("#media-year").selectOption("2");
  assert.equal(await $("#shelf .card").count(), 6);
  await click('[data-kind="clips"]');
  assert.equal(await $("#shelf .card").count(), 10);
  await click('[data-kind="audio"]');
  assert.equal(await $(".audio-item").count(), 40);
  await $("#media-filter").fill("refraction");
  await $("#media-filter").fill("Snell");
  await $(".listen-link").first().click();
  await $("#narration").waitFor();
  await page.goto(new URL("#/videos?type=clips", page.url()).href);
  await click('#shelf a[href="#/lab/20?clip=1"]');
  await $("#clip").waitFor();
  assert.equal(await $("video").getAttribute("src"), "./clips/20.mp4");
  for (const f of stories) {
    await visit("film/" + f.id, f.title);
    assert.equal(await $(".chapters .seek").count(), 7);
    assert.equal(await $(".transcript .link").count(), 5);
    assert.equal(
      await $("#feature track").getAttribute("src"),
      "./films/" + f.id + ".vtt",
    );
    assert.equal(await $("#feature").getAttribute("preload"), "none");
    if (f.id === 24) {
      await click('[data-jump="film-text"]');
      await $("#film-text[open]").waitFor();
      assert.ok(
        await $("#film-text").evaluate((el) => el === document.activeElement),
      );
    }
    const initial = await $("#film-x").textContent();
    await $("#film-input").press("Home");
    if ((await $("#film-x").textContent()) === initial)
      await $("#film-input").press("End");
    assert.notEqual(await $("#film-x").textContent(), initial, f.title);
    await click("#film-reset");
    assert.equal(await $("#film-x").textContent(), initial);
  }
  await click('[data-save="film/24"]');
  await click("#watched");
  await page.reload();
  await $("#watched").waitFor();
  assert.equal(await $("#watched").getAttribute("aria-pressed"), "true");
  await visit("bookmarks", "Bookmarks");
  assert.equal(await $(".bookmark [href='#/film/24']").count(), 1);
  console.log(
    "All 24 films, 168 chapters, captions, linked labs, interactive plots and watch state passed",
  );
}
