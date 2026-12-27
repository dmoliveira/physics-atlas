import {
  ArrowRight,
  Check,
  Lightbulb,
  RotateCcw,
  ChartNoAxesCombined,
  Maximize2,
  Minimize2,
  Table2,
  Shapes,
  Link2,
  Download,
} from "lucide";
import { axesFor, evaluate, sweep, options } from "./model.js";
import { applicationsFor } from "./applications.js";
import { acceptsApplication } from "./application.js";
import { nudge, rounding } from "./feedback.js";
import { recordApplication } from "../progress.js";
import { chart, scrubPlot, readable } from "./plot.js";
import "./examples.css";
import { svg } from "../figures/ink.js";
const figures = import.meta.glob("../figures/[0-9]*.js");

const files = import.meta.glob("./guides/*.js");
const loaded = new Map();
export async function guideFor(id) {
  const load = files[`./guides/${id}.js`];
  if (!load) return null;
  if (!loaded.has(id))
    loaded.set(
      id,
      load().then((module) => module.default),
    );
  return loaded.get(id);
}

export function jumpLinks() {
  return `<div class="jump-links" aria-label="In this lesson">
 ${[
   ["worked", "Example"],
   ["applied", "Application"],
   ["context", "Challenge"],
   ["concept", "Concept"],
   ["numeric", "Practice"],
   ["study-notes", "Notes"],
 ]
   .map(
     ([target, label]) =>
       `<button class="link" data-jump="${target}">${label}</button>`,
   )
   .join("")}</div>`;
}
export function listenText(l) {
  const w = document.querySelector("#worked");
  if (!w) return [l.title, l.idea, l.formula, l.apply];
  return [
    l.title,
    l.idea,
    l.formula,
    document.querySelector("#explain").textContent,
    "Worked example.",
    document.querySelector("#worked-question").textContent,
    document.querySelector("#working").textContent,
    document.querySelector("#worked-answer").textContent,
    "Applied example.",
    document.querySelector("#case-question").textContent,
    ...Array.from(
      document.querySelectorAll("#solution li"),
      (n) => n.textContent,
    ),
    "Try this.",
    l.apply,
    document.querySelector("#context-question")?.textContent || "",
  ];
}

export async function mountExamples(
  root,
  l,
  { icon, state, persist, notify, params },
) {
  let group, draw, task;
  try {
    const [guide, module, tasks] = await Promise.all([
      guideFor(l.path),
      figures[`../figures/${l.path}.js`]?.().catch(() => null),
      applicationsFor(l.path).catch(() => null),
    ]);
    group = guide;
    draw = module?.default[l.slug];
    task = tasks?.[l.slug];
  } catch {
    if (root.isConnected)
      notify(
        "The extended example could not load. The core lesson is available. Reload to retry.",
      );
    return;
  }
  if (!root.isConnected || !group) return;
  const g = group[l.slug];
  const axes = axesFor(l, g),
    indices = axes.map((a) => a.initial),
    choices = options(l.slug, g);
  const output = g.result + (l.unit ? " (" + l.unit + ")" : "");
  const request = new URLSearchParams(params);
  const seed = request.get("example");
  const linked = /^[2-9]{2}$/.test(seed);
  if (linked)
    axes.forEach((a, i) => {
      indices[i] = a.both
        ? (Number(seed[0]) - 2) * 8 + Number(seed[1]) - 2
        : Number(seed[a.aFirst ? 0 : 1]) - 2;
    });
  let axis = linked && axes.length === 2 && request.get("axis") === "1" ? 1 : 0,
    display =
      linked && ["plot", "table"].includes(request.get("view"))
        ? request.get("view")
        : draw
          ? "figure"
          : "plot",
    visible = 0;
  root.innerHTML = `<details class="why"><summary>${icon(Lightbulb, 17)} Why this works</summary><p id="explain">${g.why}</p></details>
 <section id="worked" class="worked" tabindex="-1">
 <div class="row"><h2>Worked example</h2><div class="actions"><button id="model-reset" class="link">${icon(RotateCcw, 15)}Reset</button><button class="icon" id="model-enlarge" aria-label="Larger view" title="Larger view">${icon(Maximize2, 17)}</button></div></div>
 <p id="worked-question"></p>
 <div class="panel explorer">
 <div class="model-inputs">${axes
   .map(
     ({ label, data, initial }, i) => `<div>
   <div class="row"><label for="variable-${i}">${label}</label><b id="value-${i}"></b></div>
   <input type="range" min="0" max="${data.length - 1}" step="1" id="variable-${i}" value="${initial}">
   </div>`,
   )
   .join("")}</div>
 <div class="model-result"><span>${g.result}</span><output id="worked-answer" for="${axes.map((_, i) => "variable-" + i).join(" ")}"></output></div>
 <div class="row plot-controls">
 ${axes.length > 1 ? `<label id="vary">Vary <select id="sweep-axis" aria-label="Graph input">${axes.map(({ label }, i) => `<option value="${i}">${label}</option>`).join("")}</select></label>` : ""}
 <div class="switch" aria-label="Example view">${draw ? `<button data-display="figure">${icon(Shapes, 15)}Diagram</button>` : ""}<button data-display="plot" aria-pressed="true">${icon(ChartNoAxesCombined, 15)}Graph</button><button data-display="table" aria-pressed="false">${icon(Table2, 15)}Table</button></div>
 </div>
 <figure id="model-figure" hidden></figure><div id="model-plot"></div><div id="model-table" hidden></div><small id="model-tip"></small>
 <div class="actions example-tools"><button class="link" id="copy-example">${icon(Link2, 16)}Copy example link</button>
 <button class="link" id="save-figure">${icon(Download, 16)}Save SVG</button></div>
 <input id="example-url" aria-label="Example link" readonly hidden>
 </div>
 <dialog class="expanded big-example" aria-label="${l.title} enlarged"><div class="row big-heading"><b>${l.title}</b><button id="model-close" class="btn small">${icon(Minimize2, 16)}Close</button></div></dialog>
 <p id="working"></p></section>
 <section class="applied" id="applied" tabindex="-1">
 <h2>Applied example</h2><p id="case-question">${g.caseQuestion}</p>
 <div class="actions"><button class="btn small" id="case-next">First step ${icon(ArrowRight, 16)}</button><button class="link" id="case-all">Show all steps</button></div>
 <ol id="solution" aria-live="polite">${g.steps.map((s) => `<li hidden>${s}</li>`).join("")}</ol>
 </section>
 <section class="callout practice" id="context" tabindex="-1">
 <div class="row"><h2>${icon(Lightbulb)} Try it in context</h2><span class="success" ${state.applications.includes(l.slug) ? "" : "hidden"}>${icon(Check, 18)} Solved</span></div>
 <p>${l.apply}</p>
 ${
   task
     ? `<p id="context-question">${task.question}</p>
 <form id="context-check" class="actions">
 <label for="context-answer">Your answer</label>
 <input id="context-answer" type="number" step="any" required aria-describedby="context-unit context-rounding">
 <b id="context-unit">${task.unit}</b><button class="btn primary small">Check answer</button>
 </form>
 <small id="context-rounding">${rounding}</small>
 <div id="context-feedback" role="status"></div>
 ${nudge(l, task.hint)}
 <details id="context-solution"><summary>Show reasoning</summary><p>${task.steps}</p><b class="success">${readable(task.answer)} ${task.unit}</b></details>`
     : "<small>Reload to try the numerical challenge.</small>"
 }
 </section>
 <section class="panel practice" id="concept" tabindex="-1">
 <div class="row"><h2>Concept check</h2><span class="success" ${state.concepts.includes(l.slug) ? "" : "hidden"}>${icon(Check, 18)} Solved</span></div>
 <p>${g.prompt}</p>
 <div class="choices">${choices.map((text, i) => `<button data-option="${i}"><span>${String.fromCharCode(65 + i)}</span>${text}</button>`).join("")}</div>
 <div id="concept-feedback" role="status"></div>
 </section>`;
  const $ = (s) => root.querySelector(s),
    all = (s) => root.querySelectorAll(s);
  const plot = $("#model-plot"),
    table = $("#model-table");
  const inputs = Array.from(all(".model-inputs input"));
  const figure = $("#model-figure");
  const dialog = $(".big-example");
  const panel = $(".explorer");
  $("#model-enlarge").onclick = () => {
    dialog.append(panel);
    dialog.showModal();
    const viewport = $(".svg-viewport");
    if (viewport) {
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.tabIndex = viewport.scrollWidth > viewport.clientWidth ? 0 : -1;
    }
  };
  $("#model-close").onclick = () => dialog.close();
  dialog.onclose = () => {
    if (!root.isConnected) return;
    dialog.before(panel);
    if ($(".svg-viewport")) $(".svg-viewport").tabIndex = -1;
    $("#model-enlarge").focus({ preventScroll: true });
  };
  function refresh() {
    const ex = evaluate(l, axes, indices);
    const points = display === "figure" ? [] : sweep(l, axes, indices, axis);
    $("#worked-question").textContent = ex.question;
    $("#working").textContent = ex.steps;
    $("#worked-answer").textContent = readable(ex.answer) + " " + l.unit;
    inputs.forEach((input, i) => {
      input.value = indices[i];
      input.setAttribute("aria-valuetext", readable(ex.values[i]));
      $("#value-" + i).textContent = readable(ex.values[i]);
    });
    const xLabel = axes[axis].label;
    $("#example-url").hidden = true;
    if ($("#vary")) $("#vary").hidden = display === "figure";
    if ($("#sweep-axis")) $("#sweep-axis").value = String(axis);
    all("[data-display]").forEach((btn) =>
      btn.setAttribute("aria-pressed", String(display === btn.dataset.display)),
    );
    figure.hidden = display !== "figure";
    $("#save-figure").hidden = figure.hidden;
    plot.hidden = display !== "plot";
    table.hidden = display !== "table";
    if (display === "figure") {
      const scene = draw(ex.values[0], ex.values[1], ex.answer);
      const view =
        '<div class="svg-viewport" tabindex="0" role="region" aria-label="Lesson diagram">' +
        svg(
          scene,
          l.title + ". " + ex.question + " " + $("#worked-answer").textContent,
        ) +
        "</div><figcaption></figcaption>";
      const last = $(".svg-viewport")?.scrollLeft;
      figure.innerHTML = view;
      const viewport = $(".svg-viewport");
      viewport.tabIndex = viewport.scrollWidth > viewport.clientWidth ? 0 : -1;
      if (dialog.open)
        viewport.scrollLeft =
          last ?? (viewport.scrollWidth - viewport.clientWidth) / 2;
      figure.querySelector("figcaption").textContent = scene.caption;
    } else if (display === "plot") {
      plot.innerHTML = chart({
        points,
        xLabel,
        yLabel: output,
        marker: points[indices[axis]],
        dots: points.length <= 8,
        origin: false,
      });
    } else {
      const y = table.querySelector(".table-wrap")?.scrollTop ?? 0;
      table.innerHTML = `<div class="table-wrap" role="region" aria-label="Example values" tabindex="0"><table><thead><tr><th>${xLabel}</th><th>${output}</th></tr></thead>
     <tbody>${points.map(([x, y], i) => `<tr class="${indices[axis] === i ? "selected" : ""}"><td><button data-value="${i}" class="link">${readable(x)}</button></td><td>${readable(y)}</td></tr>`).join("")}</tbody></table></div>`;
      table.querySelector(".table-wrap").scrollTop = y;
    }
    $("#model-tip").hidden = display === "figure";
    const fixed =
      axes.length > 1
        ? `Holding ${axes[1 - axis].label} at ${readable(ex.values[1 - axis])}. `
        : "";
    $("#model-tip").textContent =
      fixed +
      (display === "plot"
        ? "Drag along the graph or use the sliders. The line connects available inputs."
        : "Choose a value in the first column to update the example.");
  }
  $("#copy-example").onclick = async () => {
    const ex = evaluate(l, axes, indices);
    const url = new URL(location.href);
    url.hash = `/lesson/${l.slug}?example=${ex.a}${ex.b}&view=${display}&axis=${axis}`;
    try {
      await navigator.clipboard.writeText(url.href);
      notify("Example link copied. Your study record stays private.");
    } catch {
      const el = $("#example-url");
      el.value = url.href;
      el.hidden = false;
      el.select();
      notify("Copy the selected example link.");
    }
  };
  $("#save-figure").onclick = () => {
    const source = new XMLSerializer().serializeToString(
      figure.querySelector("svg"),
    );
    const a = document.createElement("a");
    a.download = `physics-atlas-${l.slug}.svg`;
    a.href = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };
  function change(x) {
    indices[axis] = x;
    refresh();
  }
  inputs.forEach(
    (input, k) =>
      (input.oninput = () => {
        indices[k] = Number(input.value);
        refresh();
      }),
  );
  if ($("#sweep-axis"))
    $("#sweep-axis").onchange = (e) => {
      axis = Number(e.target.value);
      refresh();
    };
  all("[data-display]").forEach(
    (b) =>
      (b.onclick = () => {
        display = b.dataset.display;
        refresh();
      }),
  );
  scrubPlot(plot, (f) => {
    const data = axes[axis].data;
    const x = data[0].value + f * (data.at(-1).value - data[0].value);
    const i = data.reduce(
      (best, d, k) =>
        Math.abs(x - d.value) < Math.abs(x - data[best].value) ? k : best,
      0,
    );
    if (i !== indices[axis]) change(i);
  });
  table.onclick = (e) => {
    const btn = e.target.closest("[data-value]");
    if (!btn) return;
    change(Number(btn.dataset.value));
    $(`[data-value="${indices[axis]}"]`).focus({ preventScroll: true });
  };
  $("#model-reset").onclick = () => {
    axes.forEach((a, i) => (indices[i] = a.initial));
    refresh();
  };
  function reveal(n) {
    visible = n;
    all("#solution li").forEach((li, i) => (li.hidden = i >= n));
    $("#case-next").innerHTML =
      n === g.steps.length
        ? icon(RotateCcw, 15) + "Start over"
        : (n ? "Next step" : "First step") + icon(ArrowRight, 16);
    $("#case-all").hidden = n === g.steps.length;
  }
  $("#case-next").onclick = () =>
    reveal(visible === g.steps.length ? 0 : visible + 1);
  $("#case-all").onclick = () => reveal(g.steps.length);
  all("[data-option]").forEach(
    (b) =>
      (b.onclick = () => {
        const ok = choices[Number(b.dataset.option)] === g.correct;
        all("[data-option]").forEach((btn) => {
          btn.classList.toggle("right", btn === b && ok);
          btn.classList.toggle("wrong", btn === b && !ok);
        });
        if (ok && !state.concepts.includes(l.slug)) {
          state.concepts.push(l.slug);
          persist();
        }
        $("#concept .success").hidden = !state.concepts.includes(l.slug);
        $("#concept-feedback").innerHTML =
          `<p class="${ok ? "success" : "retry"}">${ok ? "Correct. " : "Try again. "}${g.because}</p>`;
      }),
  );
  if (task) {
    const field = $("#context-answer");
    const status = $("#context-feedback");
    field.oninput = () => (status.textContent = "");
    $("#context-check").onsubmit = (e) => {
      e.preventDefault();
      const correct = acceptsApplication(field.value, task.answer);
      status.className = correct ? "success" : "retry";
      status.textContent = correct
        ? "Correct. " + task.steps
        : "Try again. " + task.hint;
      if (correct && !state.applications.includes(l.slug)) {
        recordApplication(state, l.slug);
        $("#context .row .success").hidden = false;
        persist();
      }
    };
  }
  refresh();
  if (request.get("part") === "context") {
    $("#context").focus({ preventScroll: true });
    $("#context").scrollIntoView();
  } else if (linked) $("#worked").scrollIntoView();
}
