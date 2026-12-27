// Print the same questions, solutions, illustrations and lab readings used online.
import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { books, bookSet, edition, pageCount } from "../src/study/books.js";
import { makeItem, setSelection, right } from "../src/study/sets.js";
import { axesFor, evaluate } from "../src/study/model.js";
import { readable } from "../src/study/plot.js";
import { svg } from "../src/figures/ink.js";
import { labsFor } from "../src/labs.js";
import { fmt } from "../src/experiments/graphics.js";
import { labURL } from "../src/experiments/settings.js";
import { examples } from "../src/content/starter-inputs.js";
import { goal } from "../src/experiments/challenges.js";

const base = "https://dmoliveira.github.io/physics-atlas/#/";
const html = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const link = (url, content) => `<a href="${html(base + url)}">${content}</a>`;
const badge = (n) => String(n).padStart(2, "0");
const letter = (i) => "ABC"[i];
const data = async (file, type) =>
  "data:" + type + ";base64," + (await readFile(file)).toString("base64");
const art = (folder, id) => data(`public/${folder}/${id}.webp`, "image/webp");
const font = async (name, label) =>
  `@font-face {font-family:"${label}";font-weight:200 900;src:url("${await data(`node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`, "font/woff2")}") format("woff2")}`;
const style =
  (await font("dm-sans", "DM Sans Variable")) +
  (await font("manrope", "Manrope")) +
  (await readFile("scripts/books.css", "utf8"));
const mark = (await readFile("public/mark.svg", "utf8")).replaceAll(
  "#64ebcc",
  "#00735e",
);

function header(book, key) {
  return `<header><b>${mark}Physics Atlas</b><strong>Year ${badge(book.year)} &nbsp; / &nbsp; ${key ? "Worked solutions" : "Student workbook"}</strong></header>`;
}
function footer(book, page) {
  return `<footer>${link("workbooks", "dmoliveira.github.io/physics-atlas/#/workbooks")}<b>${badge(page)} &nbsp; / &nbsp; ${pageCount(book)}</b></footer>`;
}

async function cover(book, key) {
  return `<section class="page cover">
  ${header(book, key)}
  <img alt="" class="banner" src="${await art("art", book.cover)}">
  <div class="eyebrow">Year ${book.year} · ${book.year <= 2 ? "Core" : "Advanced"} · ${key ? "Worked solutions" : "Student workbook"}</div>
  <h1>${html(book.title)}</h1>
  <p class="intro">${html(book.description)}</p>
  <div class="toc"><div class="toc-head"><span>Path</span><span>Open a practice set online</span><span>Questions</span><span>Labs</span></div>
  ${book.paths.map((p, i) => `<div><b>${badge(p.order)}</b>${link(bookSet(p), html(p.title))}<span>${badge(i * 3 + 2)} - ${badge(i * 3 + 3)}</span><span>${badge(i * 3 + 4)}</span></div>`).join("")}</div>
  <div class="guide">
  <h2>${key ? "How to use this key" : "Before you start"}</h2>
  <p>${key ? "Match the set number and question number to the student page. The lesson links reproduce each numerical example with the exact inputs used here." : "Circle one answer for each concept. For calculations, show the steps and units. Keep intermediate digits and report at least three significant figures when rounding."}</p>
  <p>${key ? "Lab tables show a comparison and one possible solution. Accept other settings that meet the same target with the fixed control unchanged." : "Work offline on the questions. Open each online lab to test your prediction, then write a short explanation of what you saw. Use the separate key to check your reasoning."}</p></div>
  <div class="name">${key ? "48 questions &nbsp; / &nbsp; 12 lab comparisons &nbsp; / &nbsp; 6 coding projects" : "Name <i></i> Date <i></i>"}</div>
  ${footer(book, 1)}</section>`;
}
function heading(p, where) {
  return `<div class="row"><div class="eyebrow">Path ${badge(p.order)} &nbsp; / &nbsp; ${where}</div>
 <b>${link(bookSet(p), "Set " + edition(p).seed + " online")}</b></div><h2>${html(p.title)}</h2>`;
}
function illustration(q, guide, draw) {
  const axes = axesFor(q.l, guide);
  const ex = evaluate(
    q.l,
    axes,
    axes.map((axis) =>
      axis.both ? (q.a - 2) * 8 + q.b - 2 : axis.aFirst ? q.a - 2 : q.b - 2,
    ),
  );
  assert.equal(ex.question, q.question);
  assert.equal(ex.answer, q.answer);
  const view = draw(ex.values[0], ex.values[1], ex.answer);
  return svg(view, q.l.title).replaceAll("fg-", q.l.slug + "-fg-");
}
function question(q, i, key, guides, draw) {
  const linkTo =
    "lesson/" + q.l.slug + (q.concept ? "" : "?example=" + q.a + q.b);
  let content;
  if (key) {
    const answer = q.concept
      ? letter(q.answer) + ". " + q.choices[q.answer]
      : readable(q.answer) + " " + q.l.unit;
    if (!q.concept) assert.ok(right(q, readable(q.answer)));
    content = `<div class="result"><div><strong>${html(answer)}</strong>
  ${q.concept ? "" : `<p class="formula">${html(q.l.formula)}</p>`}
  <p>${html(q.steps)}</p></div>
  ${q.concept ? "" : link(linkTo, illustration(q, guides[q.l.slug], draw[q.l.slug]))}</div>`;
  } else {
    content = q.concept
      ? `<ol type="A">${q.choices.map((c) => `<li>${html(c)}</li>`).join("")}</ol>`
      : `<div class="rule"></div><div class="rule"></div><div class="write">Answer <i></i> ${html(q.l.unit)}</div>`;
  }
  return `<article class="problem ${q.concept ? "concept" : "calc"}"><div class="qnum">${badge(i + 1)}</div><div><div class="row"><h3>${link(linkTo, html(q.l.title))}</h3><small>${q.concept ? "Concept" : "Calculate"}</small></div>
 <p>${html(q.question)}</p>${content}</div></article>`;
}
async function investigation(lab, key) {
  const g = goal(lab);
  const varying = 1 - g.fix;
  const [control, unit, min, max] = lab.controls[varying];
  const measurement = Object.keys(lab.read(...g.inputs)).find(
    (name) => name !== g.label,
  );
  const values = [min, max]
    .map((value) => {
      const pair = [...g.inputs];
      pair[varying] = value;
      return pair;
    })
    .sort(
      (a, b) =>
        Math.abs(lab.read(...b)[g.label] - g.target) -
        Math.abs(lab.read(...a)[g.label] - g.target),
    );
  const trial = values.find((input) => !g.matches(input));
  assert.ok(trial, lab.name);
  const rows = [trial, g.inputs]
    .map((pair, i) => {
      const readings = lab.read(...pair);
      const cells = key
        ? [pair[varying], fmt(readings[g.label]), fmt(readings[measurement])]
        : ["", "", ""];
      return `<tr><th>${key ? link(labURL(lab.id, pair), i ? "Solution" : "Compare") : "Trial " + (i + 1)}</th>${cells.map((x) => `<td>${x}</td>`).join("")}</tr>`;
    })
    .join("");
  return `<article class="investigation">
 <div class="lab-head"><div>
 <small>${html(lab.name)}</small><h3>${link("lab/" + lab.id, html(g.title))}</h3>
 <p>Hold <b>${html(g.anchor.trim())}</b> fixed. Adjust ${html(control[0].toLowerCase() + control.slice(1))} until <b>${html(g.label)} = ${fmt(g.target)}</b>.</p></div>
 <img alt="" src="${await art("posters", lab.id)}"></div>
 <table><thead><tr><th>Run</th><th>${html(control + (unit ? " (" + unit + ")" : ""))}</th><th>${html(g.label)}</th><th>${html(measurement)}</th></tr></thead><tbody>${rows}</tbody></table>
 ${key ? `<p class="formula">${html(lab.formula)}</p><p>${html(g.hint)}</p>` : `<p>How did changing ${html(control[0].toLowerCase() + control.slice(1))} affect the two readings?</p><div class="rule"></div><div class="rule"></div>`}
 </article>`;
}

async function documentFor(book, key) {
  const contents = [await cover(book, key)];
  for (const p of book.paths) {
    const guides = (await import("../src/study/guides/" + p.id + ".js"))
      .default;
    const draw = (await import("../src/figures/" + p.id + ".js")).default;
    const items = setSelection(edition(p)).map((row) => makeItem(row, guides));
    for (const start of [0, 4]) {
      const questions = items
        .slice(start, start + 4)
        .map((q, i) => question(q, i + start, key, guides, draw))
        .join("");
      contents.push(`<section class="page ${key ? "answers" : "student"}">${header(book, key)}
   ${heading(p, (key ? "Solutions " : "Questions ") + (start + 1) + " - " + (start + 4))}
   <div class="blocks">${questions}</div>${footer(book, contents.length + 1)}</section>`);
    }
    const labs = await Promise.all(
      labsFor(p.id).map((l) => investigation(l, key)),
    );
    const starter = (await import("../src/starters/" + p.id + ".js")).default;
    const [label, , , , start, unit] = examples[p.id - 1];
    const value = starter(start);
    assert.ok(Number.isFinite(value), p.title);
    const check = key
      ? `<p><b>Check the starter.</b> ${html(starter.name)}(${start}) gives ${readable(value)} ${html(unit)}.</p>`
      : `<p><b>Predict the starter output.</b> ${html(label)} = ${start} &nbsp; Result ____________ ${html(unit)}</p>`;
    contents.push(`<section class="page experiments">${header(book, key)}${heading(p, "Lab notebook")}
  <div class="blocks">${labs.join("")}
  <div class="project"><small>Programming project</small><h3>${link("project/" + p.id, html(p.project))}</h3>
  <p>${html(p.milestones[key ? 2 : 0])}</p>${check}</div></div>${footer(book, contents.length + 1)}</section>`);
  }
  assert.equal(contents.length, pageCount(book));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
 <title>Physics Atlas | Year ${book.year} | ${html(book.title)} | ${key ? "Worked solutions" : "Student workbook"}</title>
 <style>${style}</style></head><body>${contents.join("")}</body></html>`;
}

const out = "public/workbooks";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print" });
  for (const book of books)
    for (const key of [false, true]) {
      const file = out + "/" + book.filename + (key ? "-key" : "") + ".pdf";
      await page.setContent(await documentFor(book, key), {
        waitUntil: "load",
      });
      const issues = await page.evaluate(async () => {
        // Encode the cover and previews as JPEG for a smaller class download.
        // The worked diagrams remain selectable text and vector geometry.
        await Promise.all(
          [...document.images].map(async (img) => {
            const canvas = document.createElement("canvas");
            canvas.width = Math.min(
              img.naturalWidth,
              img.classList.contains("banner") ? 1000 : 520,
            );
            canvas.height = Math.round(
              (img.naturalHeight * canvas.width) / img.naturalWidth,
            );
            const ctx = canvas.getContext("2d");
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            img.src = canvas.toDataURL("image/jpeg", 0.92);
            await img.decode();
          }),
        );
        await document.fonts.ready;
        const errors = [];
        for (const [index, p] of [
          ...document.querySelectorAll(".page"),
        ].entries()) {
          const footer = p.querySelector("footer").getBoundingClientRect();
          if (footer.bottom > p.getBoundingClientRect().bottom - 25)
            errors.push([index + 1, "footer"]);
          for (const el of p.querySelectorAll(
            ".blocks,article, .project, .result, table,.row,h2,h3,p,ol,.toc>div",
          )) {
            if (
              el.scrollHeight > el.clientHeight + 2 ||
              el.scrollWidth > el.clientWidth + 2
            )
              errors.push([
                index + 1,
                el.className || el.tagName,
                el.scrollHeight - el.clientHeight,
                el.scrollWidth - el.clientWidth,
                el.textContent.slice(0, 50),
              ]);
          }
          for (const img of p.querySelectorAll("img"))
            if (!img.naturalWidth) errors.push([index + 1, "image"]);
        }
        return errors;
      });
      assert.deepEqual(
        issues,
        [],
        file + " has layout issues " + JSON.stringify(issues),
      );
      const pdf = await page.pdf({
        preferCSSPageSize: true,
        printBackground: true,
        tagged: true,
        outline: true,
      });
      assert.equal(
        pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length,
        pageCount(book),
        file,
      );
      await writeFile(file, pdf);
      console.log(file, Math.round(pdf.length / 1024) + " KB");
    }
} finally {
  await browser.close();
}
