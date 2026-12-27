import { Download, Link2 } from "lucide";
import { chart, readable, scrubPlot } from "../study/plot.js";
import { studies } from "./studies.js";
import { program, csv } from "./export.js";
import "./player.css";

const models = import.meta.glob("./models/*.js", { import: "default" });
const sources = import.meta.glob("./models/*.js", {
  query: "?raw",
  import: "default",
});
const format = (n) => (n === null ? "—" : readable(n));

export function workedProject(root, id, params, api) {
  const study = studies[id];
  const request = new URLSearchParams(params);
  const linked = request.get("part") === "solution";
  root.innerHTML = `<summary>Worked solution</summary>
  <h2>${study.title}</h2><p>${study.question}</p>
  <div id="solution-player"><p role="status">Preparing the experiment…</p></div>`;
  const body = root.querySelector("#solution-player");
  let loaded = false;
  async function load() {
    if (loaded || !root.open) return;
    loaded = true;
    const path = `./models/${id}.js`;
    try {
      const [run, source] = await Promise.all([
        models[path](),
        sources[path](),
      ]);
      if (!body.isConnected) return;
      setup(body, study, run, source, request, api);
      if (linked && root.open) {
        root.querySelector("summary").focus({ preventScroll: true });
        root.scrollIntoView();
      }
    } catch {
      body.innerHTML =
        '<p role="alert">Reload the page to try the experiment again.</p>';
    }
  }
  root.ontoggle = load;
  if (linked) root.open = true;
  if (root.open) load();
}

function setup(root, study, run, source, request, { go, icon, notify }) {
  const $ = (s) => root.querySelector(s);
  const settings = study.options
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");
  root.innerHTML = `<div class="solution-options">
    <label>${study.label}<select id="solution-input">${settings}</select></label>
    <label>Plot<select id="solution-column"></select></label>
    </div>
    <p class="solution-result" role="status"></p>
    <div id="solution-chart"></div>
    <label for="solution-point">Inspect a sample</label>
    <input type="range" id="solution-point" min="0" step="1">
    <dl id="solution-values"></dl>
    <div class="actions">
    <a class="link" id="solution-data" download="${study.lesson}.csv">${icon(Download, 16)} CSV</a>
    <a class="link" id="solution-program" download="${study.lesson}.mjs">${icon(Download, 16)} JavaScript</a>
    <button class="link" id="solution-share">${icon(Link2, 16)} Copy run link</button>
    </div>
    <input aria-label="Run link" id="solution-link" readonly hidden>
    <details id="solution-table"><summary>View all data</summary>
      <div class="table-wrap" role="region" tabindex="0" aria-label="Project results"></div></details>
    <details><summary>Read the program</summary>
      <p>Run <code>node ${study.lesson}.mjs</code> to print the same values. The downloaded file includes your selected setting.</p>
      <pre role="region" tabindex="0" aria-label="Complete JavaScript program"><code id="solution-code"></code></pre></details>
    <details><summary>Explain the result</summary><p>${study.reasoning}</p>
      <h3>Try next</h3><p>${study.next}</p>
      ${go("lesson/" + study.lesson, "Review the lesson")}</details>`;
  $("#solution-code").textContent = source.trim();
  const input = $("#solution-input"),
    column = $("#solution-column");
  const slider = $("#solution-point"),
    plot = $("#solution-chart");
  const table = $("#solution-table");
  let result;

  function display() {
    const { columns, rows, reference } = result;
    const index = Number(slider.value),
      value = Number(column.value);
    const active = rows[index];
    const compare = value === 1 && reference !== undefined;
    const series = (j) =>
      rows.filter((r) => r[j] !== null).map((r) => [r[0], r[j]]);
    const points = series(value);
    const marker = active[value] === null ? null : [active[0], active[value]];
    plot.innerHTML = chart({
      points,
      xLabel: columns[0],
      yLabel: columns[value],
      marker,
      origin: false,
      dots: rows.length <= 25,
      reference: compare ? series(reference) : [],
      referenceLabel: compare ? columns[reference] : "",
    });
    slider.setAttribute(
      "aria-valuetext",
      columns[0] +
        " " +
        format(active[0]) +
        ", " +
        columns[value] +
        " " +
        format(active[value]),
    );
    $("#solution-values").innerHTML = columns
      .map(
        (name, i) => `<div><dt>${name}</dt><dd>${format(active[i])}</dd></div>`,
      )
      .join("");
  }
  function showTable() {
    if (!table.open) return;
    const { columns, rows } = result;
    const header = columns
      .map((name) => `<th scope="col">${name}</th>`)
      .join("");
    const data = rows
      .map((r) => `<tr>${r.map((n) => `<td>${format(n)}</td>`).join("")}</tr>`)
      .join("");
    table.querySelector(".table-wrap").innerHTML =
      `<table><thead><tr>${header}</tr></thead><tbody>${data}</tbody></table>`;
  }
  function update() {
    const setting = Number(input.value);
    result = run(setting);
    const { columns, rows, start, summary } = result;
    const previous = column.value;
    column.innerHTML = columns
      .slice(1)
      .map((name, i) => `<option value="${i + 1}">${name}</option>`)
      .join("");
    if (previous) column.value = previous;
    $("#solution-link").hidden = true;
    $(".solution-result").textContent = summary;
    slider.max = rows.length - 1;
    slider.value = rows.reduce(
      (best, r, i) =>
        Math.abs(r[0] - start) < Math.abs(rows[best][0] - start) ? i : best,
      0,
    );
    $("#solution-data").href =
      "data:text/csv;charset=utf-8," +
      encodeURIComponent("\ufeff" + csv(result));
    $("#solution-program").href =
      "data:text/javascript;charset=utf-8," +
      encodeURIComponent(program(source, setting));
    display();
    showTable();
  }

  if (study.options.some(([value]) => String(value) === request.get("run")))
    input.value = request.get("run");
  update();
  if (
    [...column.options].some((option) => option.value === request.get("column"))
  ) {
    column.value = request.get("column");
    display();
  }
  input.onchange = update;
  column.onchange = () => {
    $("#solution-link").hidden = true;
    display();
  };
  slider.oninput = display;
  table.ontoggle = showTable;
  scrubPlot(plot, (fraction) => {
    const { rows } = result;
    const x = rows[0][0] + fraction * (rows.at(-1)[0] - rows[0][0]);
    const index = rows.reduce(
      (best, r, i) =>
        Math.abs(r[0] - x) < Math.abs(rows[best][0] - x) ? i : best,
      0,
    );
    if (index !== Number(slider.value)) {
      slider.value = index;
      display();
    }
  });
  $("#solution-share").onclick = async () => {
    const link = new URL(location.href);
    link.hash =
      link.hash.split("?")[0] +
      "?" +
      new URLSearchParams({
        part: "solution",
        run: input.value,
        column: column.value,
      });
    try {
      await navigator.clipboard.writeText(link.href);
      notify("Copied the experiment settings.");
    } catch {
      const field = $("#solution-link");
      field.hidden = false;
      field.value = link.href;
      field.select();
      notify("Copy the selected link.");
    }
  };
}
