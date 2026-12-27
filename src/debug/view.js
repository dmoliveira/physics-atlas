import {
  ArrowRight,
  BookOpen,
  Bug,
  CircleCheck,
  ChevronRight,
  CodeXml,
  Download,
  FolderCode,
  Lightbulb,
  Play,
  RotateCcw,
  Undo2,
} from "lucide";
import { studyPaths, lessons } from "../course.js";
import { problems, byID } from "./problems.js";
import { functions, maxLength } from "./math.js";
import { runChecks, programText, checkData } from "./runner.js";
import { number, compareChart } from "./chart.js";
import "./view.css";
const getPath = (id) => studyPaths.find((p) => p.id === id);
const arg = (a, n) => a.name + " = " + n + (a.unit ? " " + a.unit : "");
const axis = (a) => a.name + (a.unit ? " (" + a.unit + ")" : "");

function list({ icon, go, state }, params) {
  const value = Number(new URLSearchParams(params).get("year"));
  const year = [1, 2, 3, 4].includes(value) ? value : 0;
  const pool = problems.filter((p) => !year || getPath(p.id).year === year);
  const next = pool.find((p) => !state.repairs.includes(p.id));
  return `<div class="debug-hero">
 <div><div class="eyebrow">${icon(CodeXml, 19)} JavaScript practice</div>
 <h2>Can you spot the bug?</h2>
 <p>Edit one line of physics code. Compare its curve with a reference, test 25 input pairs and take the program home.</p>
 ${next ? go("debug/" + next.id, (state.repairs.length ? "Continue" : "Try the first model") + icon(ArrowRight, 17), "btn primary") : go("learning", "View my progress " + icon(ArrowRight, 17), "btn primary")}</div>
 <div class="demo"><div>${icon(Bug, 19)} <b>First test</b></div><pre><code>function beats(tone, tuning) {
  return <span>tone - tuning</span>
}</code></pre><div class="demo-comparison"><b>beats(220, 222)</b><span>−2 Hz</span><span>Expected 2 Hz</span></div>
 ${go("debug/3", "Fix the beat detector " + icon(ArrowRight, 16))}</div></div>
 <div class="row d-filters"><h2>${state.repairs.length} of ${problems.length} repaired</h2><div class="actions">
 ${[0, 1, 2, 3, 4].map((y) => `<a href="#/debug${y ? "?year=" + y : ""}" class="btn small" ${y === year ? 'aria-current="page"' : ""}>${y ? "Year " + y : "All years"}</a>`).join("")}</div></div>
 <div class="debug-grid">${pool
   .map((p) => {
     const path = getPath(p.id),
       done = state.repairs.includes(p.id),
       draft = Object.hasOwn(state.programs, p.id);
     return go(
       "debug/" + p.id,
       `<img src="./art/${path.film}.webp" alt="" loading="lazy">
 <span><small>Year ${path.year} · ${path.title}</small><strong>${p.title}</strong>
 <small class="${done ? "success" : ""}">${icon(done ? CircleCheck : CodeXml, 15)} ${done ? "Repaired" : draft ? "Resume draft" : "25 checks"}</small></span>${icon(ChevronRight, 20)}`,
       "debug-tile",
     );
   })
   .join("")}</div>`;
}
function editor(p, { icon, go, state }) {
  const next = problems[problems.indexOf(p) + 1],
    lesson = lessons.find((l) => l.slug === p.slug);
  return `<p class="lead debug-task">${p.task}</p>
 <div class="debug-layout">
 <div>
 <section class="panel code-panel">
 <div class="row"><h2>${icon(CodeXml)} Repair the function</h2><small id="db-done" class="success">${state.repairs.includes(p.id) ? "Repaired" : ""}</small></div>
 <label for="db-editor">Edit the expression after <code>return</code></label>
 <div class="d-code">
 <div><span>function</span> calculate(${p.x.name}, ${p.y.name}) {</div>
 <div class="d-body"><span>return</span> (
 <textarea id="db-editor" aria-describedby="db-guide" maxlength="${maxLength}" rows="3" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
 )</div>
 <div>}</div></div>
 <small id="db-guide">Use ${axis(p.x)} and ${axis(p.y)}. Write powers with **. Run with Ctrl + Enter or ⌘ + Enter.</small>
 <div class="actions db-run"><button id="db-run" class="btn primary">${icon(Play, 16)} Run 25 checks</button>
 <button id="db-reset" class="link">${icon(RotateCcw, 15)} Restart</button>
 <button id="db-undo" class="link" hidden>${icon(Undo2, 14)} Undo</button></div>
 <div role="status" id="db-message"></div>
 <details class="syntax"><summary>Expression guide</summary>
 <p>Use the two named inputs, numbers, parentheses and <code>+ - * / ** %</code>. Use <code>Math.PI</code> for π and radians for angles in trig functions.</p>
 <code>${functions.map((n) => "Math." + n).join(" · ")}</code>
 <p>For example, <code>Math.sqrt(3 ** 2 + 4 ** 2)</code> gives 5. Functions such as <code>Math.max(2, 3)</code> take two arguments. This editor accepts one expression with up to ${maxLength} characters. Download the file to write longer code.</p></details>
 </section>
 <section class="panel debug-help"><h2>${icon(Lightbulb)} Reason it out</h2>
 <details><summary>Get a hint</summary><p>${p.hint}</p></details>
 <details id="db-solution"><summary>See a worked repair</summary><p>${p.why}</p><code class="d-fix">${p.solution}</code>
 <button id="db-use" class="btn small">Load expression</button></details>
 ${go("lesson/" + p.slug, icon(BookOpen, 16) + lesson.title)}
 ${p.id === 15 ? go("lesson/sampling", icon(BookOpen, 16) + "Review sampling and aliasing") : ""}
 </section>
 </div>
 <section class="panel test-panel" id="db-results" aria-labelledby="db-heading">
 <div class="row"><h2 id="db-heading">Test results</h2><span id="db-count"></span></div>
 <progress id="db-meter" max="25" value="0" aria-label="Passing checks"></progress>
 <div id="db-summary"></div>
 <div class="d-control"><label for="db-series">${axis(p.y)}</label>
 <select id="db-series">${p.y.values.map((v, k) => `<option value="${k}">${v}${p.y.unit ? " " + p.y.unit : ""}</option>`).join("")}</select>
 <button id="db-first" class="link">First mismatch</button></div>
 <div id="db-plot"></div>
 <p class="d-instructions">Choose a row to mark it on the plot. Change <code>${p.y.name}</code> to see five more tests.</p>
 <div class="db-scroll" role="region" aria-label="Check results for one input setting" tabindex="0">
 <table class="db-table"><thead><tr><th scope="col">${axis(p.x)}</th><th scope="col">Reference</th><th scope="col">Your model</th><th scope="col">Check</th></tr></thead>
 <tbody id="db-values"></tbody></table></div>
 <div class="actions db-files"><a id="db-js" class="link" download="physics-${p.slug}.mjs">${icon(Download, 16)} JavaScript</a><a id="db-csv" class="link" download="checks-${p.slug}.csv">${icon(Download, 16)} All results (CSV)</a></div>
 <small>Run <code>node physics-${p.slug}.mjs</code> to repeat these tests locally.</small>
 </section></div>
 <div class="callout db-extension"><h2>Take it further</h2><p>${p.extension}</p><div class="actions">
 ${go("project/" + p.id, icon(FolderCode, 17) + getPath(p.id).project)}
 ${go(next ? "debug/" + next.id : "debug", (next ? "Next model" : "All models") + icon(ArrowRight, 16))}</div></div>`;
}

export function mountDebug(root, id, api, params) {
  const { state, persist } = api;
  const p = byID(id);
  if (!p) {
    root.innerHTML = list(api, params);
    return;
  }
  root.innerHTML = editor(p, api);
  const $ = (s) => root.querySelector(s),
    field = $("#db-editor"),
    panel = $("#db-results"),
    message = $("#db-message"),
    series = $("#db-series"),
    body = $("#db-values");
  const linkData = (s, data, type) => {
    $(s).href = "data:" + type + ";charset=utf-8," + encodeURIComponent(data);
  };
  let last,
    run,
    ix = 2,
    iy = 2;
  function plot() {
    $("#db-plot").innerHTML = compareChart(p, run, iy, ix);
    for (const btn of body.querySelectorAll("button")) {
      btn.setAttribute("aria-pressed", String(Number(btn.dataset.case) === ix));
      btn
        .closest("tr")
        .classList.toggle("focused-case", Number(btn.dataset.case) === ix);
    }
  }
  function focusRow(index) {
    ix = index;
    plot();
  }
  function table() {
    series.value = String(iy);
    body.innerHTML = run.rows[iy]
      .map(
        (
          r,
          i,
        ) => `<tr><th scope="row"><button class="link" data-case="${i}" aria-label="${arg(p.x, r.x)}">${r.x}</button></th>
  <td>${number(r.target)}</td><td>${number(r.value)}</td>
  <td class="${r.pass ? "success" : "retry"}">${r.pass ? "Pass" : "Miss"}</td></tr>`,
      )
      .join("");
    body.querySelectorAll("tr").forEach((row, i) => {
      row.onclick = () => focusRow(i);
    });
    plot();
  }
  function firstMiss() {
    const r = run.first;
    if (r) {
      ix = p.x.values.indexOf(r.x);
      iy = p.y.values.indexOf(r.y);
    }
    table();
  }
  function explain(text, kind = "") {
    message.className = kind;
    message.textContent = text;
  }
  function check() {
    try {
      run = runChecks(p, field.value);
    } catch (e) {
      run = null;
      field.setAttribute("aria-invalid", "true");
      panel.hidden = true;
      explain(e.message, "retry");
      return;
    }
    field.removeAttribute("aria-invalid");
    panel.hidden = false;
    panel.classList.remove("stale");
    $("#db-count").textContent =
      run.passed + " / " + run.checks.length + " passed";
    $("#db-count").className = run.solved ? "success" : "retry";
    $("#db-meter").value = run.passed;
    $("#db-first").hidden = !run.first;
    const r = run.first;
    if (r) {
      $("#db-summary").textContent =
        `Check ${arg(p.x, r.x)} and ${arg(p.y, r.y)}. Expected ${number(r.target)}, got ${number(r.value)}.`;
      explain(
        run.passed +
          " of " +
          run.checks.length +
          " checks passed. " +
          (r.value === null
            ? "Look for undefined results in the table."
            : "Inspect the first mismatch and try another expression."),
        "retry",
      );
    } else {
      $("#db-summary").textContent =
        "The model matches all 25 reference values. What other input would you test?";
      explain(
        "All checks passed. This repair counts toward My learning.",
        "success",
      );
      if (!state.repairs.includes(p.id)) {
        state.repairs.push(p.id);
        persist();
      }
      $("#db-done").textContent = "Repaired";
    }
    if (r) firstMiss();
    else table();
    linkData("#db-js", programText(p, run), "text/javascript");
    linkData("#db-csv", checkData(p, run), "text/csv");
    $(".db-files").hidden = false;
  }
  function edit() {
    field.removeAttribute("aria-invalid");
    if (field.value === p.initial) delete state.programs[p.id];
    else state.programs[p.id] = field.value;
    persist();
    panel.classList.add("stale");
    $(".db-files").hidden = true;
    explain("Expression changed. Run the checks to update the results.");
  }
  function replace(value, undo = false) {
    last = undo ? undefined : field.value;
    $("#db-undo").hidden = last === undefined || last === value;
    field.value = value;
    edit();
    field.focus();
  }
  field.value = state.programs[p.id] ?? p.initial;
  field.oninput = edit;
  field.onkeydown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      check();
    }
  };
  $("#db-run").onclick = () => check();
  $("#db-use").onclick = () => replace(p.solution);
  $("#db-reset").onclick = () => {
    replace(p.initial);
    check();
  };
  $("#db-undo").onclick = () => {
    replace(last, true);
    check();
  };
  $("#db-first").onclick = firstMiss;
  series.onchange = () => {
    iy = Number(series.value);
    table();
  };
  check();
}
