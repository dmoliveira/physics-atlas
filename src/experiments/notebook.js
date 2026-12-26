import { fromLab } from "../workshops/model.js";
import { Columns2 } from "lucide";
import {
  ArrowUpFromLine,
  Check,
  Download,
  Link,
  NotebookPen,
  Plus,
  Trash2,
  Target,
} from "lucide";
import { fmt } from "./graphics.js";
import { csv, dataTable, labURL, maxRows } from "./settings.js";
import { goal } from "./challenges.js";
import { chart, readable } from "../study/plot.js";

export function labTools(lab, icon, state) {
  const task = goal(lab);
  return `<div class="lab-tools">
 <div class="actions">
 <button id="record" class="btn primary small">${icon(Plus, 17)} Record run</button>
 <a class="btn small" id="compare-lab">${icon(Columns2, 16)} Compare setups</a>
 <button class="btn small" id="share">${icon(Link, 16)} Copy setup link</button>
 </div><small id="record-status" role="status"></small>
 <input hidden aria-label="Setup link" readonly type="text" id="copy-url">
 <details id="lab-notebook" ${state.runs[lab.id]?.length || state.labNotes[lab.id] ? "open" : ""}>
 <summary>${icon(NotebookPen, 18)} Lab notebook <span id="run-count"></span></summary>
 <div id="observations"></div>
 <label class="note-caption" for="lab-notes">Predictions and observations</label>
 <textarea maxlength="4000" id="lab-notes" placeholder="What changed? What did you hold fixed?"></textarea>
 <small>Runs and notes stay in this browser. Only the control settings go into a shared link.</small>
 </details>
 <section class="panel challenge">
 <div class="eyebrow">${icon(Target, 18)} Lab challenge</div><h2>${task.title}</h2>
 <p>Set <b>${task.anchor.trim()}</b>. Adjust the other control until the display matches the target.</p>
 <div class="row target"><span>${task.label}</span><strong>${fmt(task.target)}</strong></div>
 <div class="actions"><button class="btn small" id="test-run">${icon(Check, 17)}Check setup</button>
 <button class="link" id="anchor">Set fixed value</button></div>
 <div role="status" id="test-result">${state.challenges.includes(lab.id) ? '<p class="success">Challenge completed</p>' : ""}</div>
 <details><summary>Show hint</summary><p>${task.hint}</p>
 <details><summary>One solution</summary><p>${lab.controls.map(([name, unit], k) => name + " = " + task.inputs[k] + " " + unit).join(" · ")}</p></details></details></section>
 </div>`;
}

function download(content, file) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff", content], { type: "text/csv;charset=utf-8" }),
  );
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function bindTools(lab, api) {
  const { state, icon, persist, notify, get, apply } = api;
  const task = goal(lab);
  const $ = (selector) => document.querySelector(selector);
  const root = $(".lab-tools");
  const rows = state.runs[lab.id] ?? [];
  const out = $("#observations");
  const notebook = $("#lab-notebook");
  const test = $("#test-result");
  let output = 2,
    axis = -1;
  const speak = (message) => {
    $("#record-status").textContent = message;
  };
  function sync() {
    if (rows.length) state.runs[lab.id] = rows;
    else delete state.runs[lab.id];
    persist();
    render();
  }
  function graph() {
    const [labels, ...data] = dataTable(lab, rows);
    const points = data.map((row, k) => [
      axis === -1 ? k + 1 : row[axis],
      row[output],
    ]);
    $("#result-chart").innerHTML = chart({
      points,
      xLabel: labels[axis] || "Recorded run",
      yLabel: labels[output],
      dots: true,
      marker: points.at(-1),
      connect: axis === -1,
      origin: false,
    });
    const delta = data.at(-1)[output] - data[0][output];
    $("#delta").textContent =
      "First → latest · " +
      labels[output] +
      " · " +
      (delta > 0 ? "+" : "") +
      readable(delta);
  }
  function render() {
    $("#run-count").textContent = "(" + rows.length + ")";
    if (!rows.length) {
      out.innerHTML =
        "<p>Record two settings to compare the readouts on a graph. Each row keeps both physical inputs.</p>";
      return;
    }
    const [labels, ...data] = dataTable(lab, rows);
    out.innerHTML = `<div class="row"><p>${rows.length} of ${maxRows} runs</p><button id="csv" class="link">${icon(Download, 16)}Download CSV</button></div>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Recorded measurements">
   <table><thead><tr><th scope="col">Run</th>${labels.map((name) => `<th scope="col">${name}</th>`).join("")}<th scope="col">Remove</th></tr></thead>
   <tbody>${data
     .map(
       (
         line,
         i,
       ) => `<tr><th scope="row"><button data-restore="${i}" class="link" aria-label="Restore run ${i + 1}" title="Restore settings">${icon(ArrowUpFromLine, 15)}${i + 1}</button></th>
    ${line.map((value) => `<td>${readable(value)}</td>`).join("")}<td><button class="icon" data-drop="${i}" aria-label="Remove run ${i + 1}">${icon(Trash2, 16)}</button></td></tr>`,
     )
     .join("")}</tbody>
   </table></div>
  <small>Select a run number to restore the settings.</small>
  ${
    rows.length < 2
      ? "<p>Change one input and record a second run to see a comparison.</p>"
      : `<div class="plot-options">
    <label>Horizontal axis<select id="axis"><option value="-1">Recorded run</option>${labels
      .slice(0, 2)
      .map((name, i) => `<option value="${i}">${name}</option>`)
      .join("")}</select></label>
    <label>Measurement<select id="reading">${labels
      .slice(2)
      .map((name, i) => `<option value="${i + 2}">${name}</option>`)
      .join("")}</select></label></div>
    <div id="result-chart"></div><p id="delta" aria-live="polite"></p>`
  }`;
    if (rows.length > 1) {
      $("#axis").value = axis;
      $("#reading").value = output;
      $("#axis").onchange = (e) => {
        axis = Number(e.target.value);
        graph();
      };
      $("#reading").onchange = (e) => {
        output = Number(e.target.value);
        graph();
      };
      graph();
    }
  }
  $("#record").onclick = () => {
    const pair = get().slice(0, 2);
    if (rows.length >= maxRows)
      return speak(
        "The notebook is full. Download a CSV and remove a row to make room.",
      );
    if (rows.at(-1)?.every((v, i) => v === pair[i]))
      return speak(
        "These settings match the last run. Change a physical input to record a new run.",
      );
    rows.push(pair);
    sync();
    notebook.open = true;
    speak("Recorded run " + rows.length + ".");
  };
  out.onclick = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.id === "csv")
      download(csv(lab, rows), "physics-atlas-lab-" + lab.id + ".csv");
    if (btn.dataset.restore !== undefined) {
      apply(rows[Number(btn.dataset.restore)]);
      $("#player").scrollIntoView({ block: "start" });
      notify("Restored run " + (Number(btn.dataset.restore) + 1));
    }
    if (btn.dataset.drop !== undefined) {
      rows.splice(Number(btn.dataset.drop), 1);
      sync();
      speak("Run removed.");
    }
  };
  $("#share").onclick = async () => {
    const url = new URL(location.href);
    url.search = "";
    url.hash = "/" + labURL(lab.id, get());
    const field = $("#copy-url");
    field.hidden = true;
    try {
      await navigator.clipboard.writeText(url.href);
      speak("Copied settings. Your notebook stays private.");
    } catch {
      field.value = url.href;
      field.hidden = false;
      field.select();
      speak("Select and copy this setup link.");
    }
  };
  $("#anchor").onclick = () => {
    const values = [...get()];
    values[task.fix] = task.inputs[task.fix];
    apply(values);
    $("#player").scrollIntoView({ block: "start" });
    $("#control-" + (1 - task.fix)).focus({ preventScroll: true });
  };
  $("#test-run").onclick = () => {
    const values = get();
    const actual = Object.values(lab.read(...values))[task.index];
    const ok = task.matches(values);
    if (ok && !state.challenges.includes(lab.id)) {
      state.challenges.push(lab.id);
      persist();
    }
    test.innerHTML = ok
      ? `<p class="success">Challenge completed · ${task.label} = ${fmt(actual)}. ${task.hint}</p>`
      : `<p class="retry">${values[task.fix] !== task.inputs[task.fix] ? "First set " + task.anchor.trim() + "." : "Your reading of " + fmt(actual) + " is " + (actual > task.target ? "above" : "below") + " the target. Try changing " + lab.controls[1 - task.fix][0].toLowerCase() + "."}</p>`;
  };
  const notes = $("#lab-notes");
  notes.value = state.labNotes[lab.id] || "";
  notes.oninput = () => {
    if (notes.value) state.labNotes[lab.id] = notes.value;
    else delete state.labNotes[lab.id];
    persist();
  };
  const compareLink = () => {
    $("#compare-lab").href = "#/" + fromLab(lab.id, get());
  };
  render();
  compareLink();
  return () => {
    if (!root.isConnected) return;
    compareLink();
    test.textContent = "";
    $("#copy-url").hidden = true;
    speak("");
  };
}
