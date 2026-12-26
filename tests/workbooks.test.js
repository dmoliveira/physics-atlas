import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { books, bookSet, edition } from "../src/study/books.js";
import { setSelection } from "../src/study/sets.js";
import { labsFor } from "../src/labs.js";
import { goal } from "../src/experiments/challenges.js";
import { labURL } from "../src/experiments/settings.js";

test("all workbook links match the live edition, input pairs and lab targets", async () => {
  const tested = new Set();
  for (const book of books) {
    assert.equal(book.paths.length, 5);
    const shared = [],
      answers = [];
    for (const p of book.paths) {
      shared.push(bookSet(p), "project/" + p.id);
      for (const { l, a, b, concept } of setSelection(edition(p))) {
        shared.push("lesson/" + l.slug + (concept ? "" : "?example=" + a + b));
        tested.add(l.slug);
      }
      for (const lab of labsFor(p.id)) {
        shared.push("lab/" + lab.id);
        answers.push(labURL(lab.id, goal(lab).inputs));
      }
    }
    for (const key of [false, true]) {
      const pdf = await readFile(
        "public/workbooks/" + book.filename + (key ? "-key" : "") + ".pdf",
        "latin1",
      );
      assert.ok(pdf.startsWith("%PDF-"));
      assert.equal(pdf.match(/\/Type \/Page\b/g).length, 16);
      assert.match(pdf, /\/StructTreeRoot/);
      const links = new Set(
        Array.from(
          pdf.matchAll(
            /\/URI \(https:\/\/dmoliveira\.github\.io\/physics-atlas\/#\/([^)]*)\)/g,
          ),
          (m) => m[1],
        ),
      );
      for (const url of ["workbooks", ...shared])
        assert.ok(links.has(url), url);
      for (const url of answers) assert.equal(links.has(url), key, url);
    }
  }
  assert.equal(tested.size, 160);
});
