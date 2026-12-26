import { test } from "node:test";
import assert from "node:assert/strict";
import {
  byteRange,
  layout,
  group,
  packs,
  validFile,
} from "../src/offline/common.js";
import { inventory } from "../src/offline/store.js";

test("offline storage and downloads stay under each project's own path", () => {
  const root = "https://example.org/catalogue/atlas/";
  assert.deepEqual(layout(root + "index.html#/lesson/units").root, root);
  assert.notEqual(layout(root).prefix, layout(root + "another/").prefix);
  for (const f of [
    "https://example.org/a.mp4",
    "../main.js",
    "index.html?x=1",
    "audio/../x.mp3",
    "audio/%2f.mp3",
    "article.json",
    "/films/1.mp4",
    "downloads.json",
    "worker.js",
    "__atlas_saved_core",
  ])
    assert.equal(validFile(f), false, f);
  for (const f of [
    "audio/units.mp3",
    "assets/index-Kyc7j.js",
    "workbooks/year-1-key.pdf",
    "index.html",
    "art/9.webp",
  ])
    assert.ok(validFile(f));
  assert.equal(group("films/1.vtt"), "films");
  assert.equal(group("assets/index.js"), "core");
});

test("a corrupt or unexpected file list is rejected before saving any files", () => {
  const edition = "f".repeat(64);
  const files = [
    "index.html",
    "audio/a.mp3",
    "clips/9.mp4",
    "films/1.mp4",
    "workbooks/year-1.pdf",
  ];
  const root = {
    version: 1,
    packs: Object.fromEntries(
      packs.map((id, i) => [
        id,
        { bytes: 5, items: [[files[i], 5, edition]], edition },
      ]),
    ),
  };
  assert.equal(inventory(root).films.bytes, 5);
  for (const path of [
    "../index.html",
    "audio/a.mp3",
    "index.html?token=secret",
    "assets/1.js",
  ]) {
    const d = structuredClone(root);
    d.packs.core.items[0][0] = path;
    assert.throws(() => inventory(d));
  }
  const changed = structuredClone(root);
  changed.packs.audio.bytes++;
  assert.throws(() => inventory(changed));
  assert.throws(() => inventory({ version: 2 }));
});
test("media ranges support suffix, seeking, clamped end and unsatisfied requests", () => {
  assert.deepEqual(byteRange("bytes=1-3", 10), { start: 1, end: 3 });
  assert.deepEqual(byteRange("bytes=8-", 10), { start: 8, end: 9 });
  assert.deepEqual(byteRange("bytes=-2", 10), { start: 8, end: 9 });
  assert.deepEqual(byteRange("bytes=0-100", 10), { start: 0, end: 9 });
  assert.deepEqual(byteRange("bytes=-20", 10), { start: 0, end: 9 });
  for (const range of ["bytes=11-", "bytes=17-19", "bytes=3-1", "bytes=-0"])
    assert.ok(byteRange(range, 10).invalid);
  for (const range of ["bytes=0-8,10-12", "bytes=-", "pixels=0-4", ""])
    assert.equal(byteRange(range, 10), null);
});
