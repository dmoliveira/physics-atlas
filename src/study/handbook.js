import {
  ArrowRight,
  ArrowLeftRight,
  Printer,
  Ruler,
  Sigma,
  Atom,
  Copy,
  Link2,
  RotateCcw,
} from "lucide";
import { studyPaths, paths, lessons, problem } from "../course.js";
import { constants, sources, uncertainties } from "./constants.js";
import { unitGroups, convert, settings, scientific } from "./units.js";
import { readable } from "./plot.js";
import "./handbook.css";

const tabs = [
  ["", "Equations", Sigma],
  ["units", "Unit converter", Ruler],
  ["constants", "Constants", Atom],
];
export const handbookRecords = tabs.map(([id, title, i], index) => ({
  url: "handbook" + (id ? "/" + id : ""),
  title: index ? title : "Equation handbook",
  type: "Study tools",
  i,
  words: [
    "formulas formulae symbols flashcards study sheet memorise",
    "conversions temperature angles pressure mass length data rates bytes joule kelvin",
    constants.map((c) => c.name).join(" "),
  ][index],
}));
const label = (slug) => lessons.find((l) => l.slug === slug).title;
const exactValue = (n) =>
  String(n).replace(/e([+-]?\d+)$/, " × 10<sup>$1</sup>");
const subscript = (s) => s.replace(/_([AB])/g, "<sub>$1</sub>");
const safe = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const linkTo = (slug, { go, icon }) =>
  go("lesson/" + slug, label(slug) + icon(ArrowRight, 16));
const option = (val, name) => `<option value="${val}">${name}</option>`;
const source = (key, name) =>
  `<a class="link" href="${sources[key]}" target="_blank" rel="noopener noreferrer">${name}</a>`;
const search = (type, placeholder) =>
  `<label class="hand-search">Find ${type}<input type="search" id="ref-search" maxlength="90" placeholder="${placeholder}" autocomplete="off"></label>`;
const display = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[’']/g, "")
    .replaceAll("−", "-")
    .replaceAll("×", "*");
function words(term, s) {
  const haystack = display(s);
  return display(term)
    .trim()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}
const topSlot = `<div id="ref-count" role="status"></div><div id="ref-results"></div>`;

export function handbook(api, id) {
  const { back, icon } = api;
  const active = tabs.find(([key]) => key === id)?.[0] || "";
  return `<section class="wrap section handbook" id="reference" data-tab="${active}">
 ${back()}<h1>Physics handbook</h1>
 <div class="hand-tabs" role="group" aria-label="Handbook sections">${tabs.map(([key, name, I]) => `<a href="#/handbook${key ? "/" + key : ""}" ${key === active ? 'aria-current="page"' : ""}>${icon(I, 18)}${name}</a>`).join("")}</div>
 ${active === "units" ? converter(api) : active === "constants" ? constantIndex() : formulaIndex(icon)}
 <input id="ref-clipboard" hidden readonly aria-label="Text to copy">
 </section>`;
}

function formulaIndex(icon) {
  return `<div class="hand-intro"><h2>Equations</h2>
 <p>Find a relationship or hide the equations to practise recalling them. Expand any card for the assumptions and a calculation.</p></div>
 <div class="hand-form">${search("an equation", "Try momentum, spring or λ")}
 <label>Learning path<select id="ref-path">${option("", "All " + studyPaths.length + " paths")}${studyPaths.map((p) => option(p.id, String(p.order).padStart(2, "0") + " · " + p.title)).join("")}</select></label></div>
 <div class="hand-tools"><label><input type="checkbox" id="ref-saved"> Bookmarks only</label>
 <label><input type="checkbox" id="ref-recall"> Hide equations</label>
 <button class="link" id="ref-print">${icon(Printer, 17)} Print selection</button></div>
 ${topSlot}`;
}
function card(l, api, recall) {
  const { save, go, icon } = api;
  const p = paths[l.path - 1],
    ex = problem(l, 4, 3);
  return `<article class="panel ref-card">
 <div class="row"><small>Year ${p.year} · ${p.title}</small>${save("lesson/" + l.slug)}</div>
 <h3>${l.title}</h3>
 <div class="ref-eq">${recall ? '<button class="btn reveal-formula">Reveal equation</button>' : ""}<span ${recall ? "hidden" : ""}>${safe(l.formula)}</span></div>
 <details><summary>Model and example</summary>
 <p>${l.idea}</p>
 <strong>${ex.question}</strong><p>${ex.steps}</p><div class="ref-answer">${readable(ex.answer)} ${l.unit}</div>
 ${go("lesson/" + l.slug + "?example=43", "Change the inputs " + icon(ArrowRight, 16))}</details>
 ${go("lesson/" + l.slug, "Open lesson " + icon(ArrowRight, 16))}
 </article>`;
}
function constantIndex() {
  return `<div class="hand-intro"><h2>Physical constants</h2>
 <p>Use the values specified by a problem when checking a result. Some lessons round constants to make the arithmetic easier.</p>
 <p>Data from the ${source("constants", "NIST 2022 CODATA table")}. A rounded entry shows a finite number of digits of an exact constant. Measured values list the standard uncertainty in the same units.</p></div>
 <div class="hand-form">${search("a constant", "Try gravity, Planck or μ₀")}</div>
 ${topSlot}`;
}
function constantCard(c, api) {
  const { icon } = api;
  return `<article class="panel ref-card constant-card">
 <div class="row"><b class="symbol">${subscript(c.symbol)}</b><small>${c.status}</small></div>
 <h3>${c.name}</h3><div class="ref-number">${exactValue(c.value)} <span>${c.unit}</span></div>
 ${uncertainties[c.symbol] ? `<small>Standard uncertainty &nbsp; ${exactValue(uncertainties[c.symbol])} ${c.unit}</small>` : ""}
 <p>${subscript(c.example)}</p>
 <div class="row">${linkTo(c.lesson, api)}
 <button class="icon" title="Copy value" aria-label="Copy value of ${c.name}" data-number="${c.value}">${icon(Copy, 17)}</button></div></article>`;
}

function converter({ icon }) {
  return `<div class="hand-intro"><h2>Unit converter</h2><p>Choose a quantity for a worked example, or enter your own value. Scientific notation such as 2.5e-6 works too.</p></div>
 <div class="convert-grid">
 <div>
 <div class="panel" id="convert-box">
 <div class="hand-form"><label>Quantity<select id="unit-group">${unitGroups.map((g) => option(g.id, g.title)).join("")}</select></label>
 <label>Value<input id="unit-value" type="text" maxlength="48" spellcheck="false" autocomplete="off" inputmode="text"></label></div>
 <div class="unit-row"><label>From<select id="unit-from"></select></label>
 <button id="unit-swap" class="icon" aria-label="Swap units and convert back" title="Swap units and convert back">${icon(ArrowLeftRight)}</button>
 <label>To<select id="unit-to"></select></label></div>
 <output id="unit-answer" for="unit-value unit-from unit-to" aria-live="polite"></output>
 <div class="actions"><button id="unit-copy" class="link">${icon(Copy, 16)}Copy value</button><button id="unit-share" class="link">${icon(Link2, 16)}Copy link</button>
 <button id="unit-reset" class="link">${icon(RotateCcw, 16)}Reset example</button></div>
 <div id="unit-maths"></div></div>
 <div class="unit-example" id="unit-case"></div></div>
 <aside class="panel" id="unit-table"></aside></div>
 <div class="hand-sources">NIST references ${source("units", "Conversion factors")} ${source("temperature", "Temperature")} ${source("binary", "Binary prefixes")} ${source("constants", "Physical constants")}</div>`;
}

export function setupHandbook(root, api, params) {
  const $ = (s) => root.querySelector(s);
  const query = new URLSearchParams(params);
  const { state, notify } = api;
  const copy = async (value, success) => {
    const input = $("#ref-clipboard");
    try {
      await navigator.clipboard.writeText(value);
      input.hidden = true;
      notify(success);
    } catch {
      input.hidden = false;
      input.value = value;
      input.focus();
      input.select();
      notify("Copy the selected text.");
    }
  };
  if (root.dataset.tab === "units") {
    setupConverter($, api, params, copy);
    return;
  }
  const equations = root.dataset.tab !== "constants";
  const search = $("#ref-search"),
    path = $("#ref-path");
  search.value = (query.get("q") || "").slice(0, 90);
  if (path && studyPaths.some((p) => String(p.id) === query.get("path")))
    path.value = query.get("path");
  const draw = () => {
    const results = equations
      ? lessons.filter((l) => {
          const p = paths[l.path - 1];
          return (
            (!path.value || String(p.id) === path.value) &&
            (!$("#ref-saved").checked ||
              state.saved.includes("lesson/" + l.slug)) &&
            words(
              search.value,
              [l.title, l.formula, l.idea, l.slug, p.title, l.unit].join(" "),
            )
          );
        })
      : constants.filter((c) =>
          words(search.value, [c.symbol, c.name, c.unit, c.example].join(" ")),
        );
    const noun = equations ? "equation" : "constant";
    $("#ref-count").textContent =
      results.length + " " + noun + (results.length === 1 ? "" : "s");
    $("#ref-results").innerHTML = results.length
      ? results
          .map((l) =>
            equations
              ? card(l, api, $("#ref-recall").checked)
              : constantCard(l, api),
          )
          .join("")
      : `<div class="panel">No matches. <button class="link" id="clear-refs">Clear filters</button></div>`;
    if ($("#ref-print")) $("#ref-print").disabled = !results.length;
  };
  search.oninput = draw;
  if (equations) {
    for (const el of [path, $("#ref-recall"), $("#ref-saved")])
      el.onchange = draw;
    $("#ref-print").onclick = () => window.print();
  }
  root.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.number)
      copy(b.dataset.number, "Constant copied as a number.");
    if (b.classList.contains("reveal-formula")) {
      const formula = b.nextElementSibling;
      formula.hidden = !formula.hidden;
      b.textContent = formula.hidden ? "Reveal equation" : "Hide equation";
    }
    if (b.id === "clear-refs") {
      search.value = "";
      if (equations) {
        path.value = "";
        $("#ref-saved").checked = false;
      }
      draw();
      search.focus();
    }
    if (equations && b.dataset.save && $("#ref-saved").checked)
      requestAnimationFrame(() => {
        if (!root.isConnected) return;
        draw();
        $("#ref-saved").focus({ preventScroll: true });
      });
  };
  draw();
}

function setupConverter($, api, params, copy) {
  const initial = settings(params);
  const category = $("#unit-group"),
    value = $("#unit-value");
  const from = $("#unit-from"),
    to = $("#unit-to"),
    swap = $("#unit-swap");
  let group = initial.group;
  const num = (n) => exactValue(scientific(n));
  const reset = (v, a, b) => {
    category.value = group.id;
    value.value = v;
    from.innerHTML = to.innerHTML = Object.keys(group.units)
      .map((u) => option(u, u))
      .join("");
    from.value = a;
    to.value = b;
    $("#unit-case").innerHTML =
      `<h3>Try the example</h3><p>${group.note}</p>${linkTo(group.lesson, api)}`;
    draw();
  };
  function draw() {
    const a = from.value,
      b = to.value;
    const { input, output, result, base, error } = convert(
      group,
      value.value,
      a,
      b,
    );
    const out = $("#unit-answer"),
      maths = $("#unit-maths"),
      table = $("#unit-table");
    const btn = $("#unit-copy"),
      share = $("#unit-share");
    const invalid = !!error;
    btn.disabled = share.disabled = invalid;
    swap.disabled = invalid || a === b;
    value.setAttribute("aria-invalid", String(invalid));
    table.hidden = maths.hidden = invalid;
    out.classList.toggle("invalid", invalid);
    if (invalid) {
      out.textContent = error;
      return;
    }
    const n = Number(value.value.trim().replace(/^−/, "-"));
    out.innerHTML = `<small>${num(n)} ${a} in ${b}</small><strong>${num(result)} <span>${b}</span></strong>`;
    const rise = input.zero ? `(${num(n)} + ${num(-input.zero)})` : num(n);
    const drop = output.zero ? ` − ${num(-output.zero)}` : "";
    const step1 = `${rise} × ${num(input.scale)} ≈ <b>${num(base)} ${group.base}</b>`;
    const step2 = `${num(base)} ÷ ${num(output.scale)}${drop} ≈ <b>${num(result)} ${b}</b>`;
    const lines = [];
    if (a === b)
      lines.push(
        "Both units are the same. The numerical value stays unchanged.",
      );
    else {
      if (a !== group.base) lines.push(step1);
      if (b !== group.base) lines.push(step2);
    }
    maths.innerHTML = `<h3>Calculation</h3><ol>${lines.map((text) => `<li>${text}</li>`).join("")}</ol>
   <small>Displayed values use up to 11 significant digits. Intermediate calculations keep full browser precision.</small>`;
    table.innerHTML = `<h3>Equivalent values</h3>
    <dl>${Object.keys(group.units)
      .map(
        (unit) =>
          `<div class="${unit === b ? "selected" : ""}"><dt>${unit}</dt><dd>${num(convert(group, n, a, unit).result)}</dd></div>`,
      )
      .join("")}</dl>`;
    btn.onclick = () => copy(scientific(result), "Value copied.");
    share.onclick = () => {
      const link = new URL(location.href);
      link.hash =
        "/handbook/units?" +
        new URLSearchParams({ group: group.id, from: a, to: b, value: n });
      copy(link.href, "Conversion link copied.");
    };
    swap.onclick = () => {
      value.value = scientific(result);
      from.value = b;
      to.value = a;
      draw();
    };
  }
  category.onchange = () => {
    group = unitGroups.find((g) => g.id === category.value);
    reset(...group.sample);
  };
  from.onchange = to.onchange = value.oninput = draw;
  $("#unit-reset").onclick = () => reset(...group.sample);
  reset(initial.value, initial.from, initial.to);
}
