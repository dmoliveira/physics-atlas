import {
  Play,
  Pause,
  Check,
  CircleCheck,
  Target,
  ArrowUpRight,
  Trash2,
} from "lucide";
import { drawCapstone, selectedRow } from "./draw.js";
import {
  csv,
  report,
  designURL,
  designValues,
  designProgress,
  recordTrial,
  validDesign,
} from "./records.js";
const sources = import.meta.glob("./models/*.js", {
  eager: true,
  query: "?raw",
  import: "default",
});

function download(name, data, mime) {
  const url = URL.createObjectURL(
    data instanceof Blob ? data : new Blob([data], { type: mime }),
  );
  const a = document.createElement("a");
  a.download = name;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}
const rounded = (v, digits = 5) => Number(v.toPrecision(digits));
const extra = [
  (m) =>
    `The projected flight lasts ${rounded(m.duration)} s. The dashed height check is reached after ${rounded(m.crossing)} s. Blue and gold arrows show horizontal and vertical velocity.`,
  (m) =>
    `The analogue peak is ${rounded(m.peak)} V. The apparent input frequency is ${m.alias} Hz. Gold dots mark reconstructed sample values.${m.peak > 3.3 ? " The wave exceeds the converter’s rail." : ""}`,
  () =>
    "The upper trace shows board temperature. The lower trace shows fan power. The area under the power curve gives total fan energy.",
  (m) =>
    `The dip in this noisy run is ${rounded(m.estimate * 1e6)} parts per million, with a predicted standard uncertainty of ${rounded(m.uncertainty * 1e6)} parts per million. ${m.estimate > 0 ? "Estimated planet radius is " + rounded(m.inferred * 100) + "% of the star’s radius." : "No positive radius can be inferred from this run."}`,
];

export function mountDesign(
  root,
  cap,
  params,
  { icon, state, persist, notify },
) {
  const $ = (s) => root.querySelector(s),
    session = state.designs[cap.id];
  const file = "atlas-year-" + cap.id;
  const source = sources["./models/" + cap.id + ".js"];
  const name = source.match(/export default function (\w+)/)[1];
  const canvas = $("canvas"),
    ctx = canvas.getContext("2d", { alpha: false });
  const scrub = $("#d-scrub"),
    play = $("#d-play"),
    screen = $("#design-screen"),
    full = $("#design-full");
  const slider = (i) => $("#d-slider-" + i),
    exact = (i) => $("#d-value-" + i);
  let values,
    run,
    frame = 0,
    ratio = 0.55;
  const program = () =>
    `${source.trim()}\n\n// ${cap.controls.map(([n, u]) => n + (u ? " (" + u + ")" : "")).join(", ")}\nconst simulation = ${name}(${values.join(", ")});\nconsole.table(simulation.rows.slice(0, 10));\nconsole.log("Metrics", simulation.metrics);\nconsole.log("Goals", simulation.pass);\n`;
  function paint(p) {
    ratio = Math.max(0, Math.min(1, p));
    const index = selectedRow(run, ratio);
    const row = run.rows[index];
    scrub.value = index;
    drawCapstone(ctx, cap.id, values, run, ratio);
    const time = rounded(row[0], 5) + " s";
    $("#d-time").textContent = time;
    scrub.setAttribute(
      "aria-valuetext",
      time + " · sample " + (index + 1) + " of " + run.rows.length,
    );
    $("#d-read").innerHTML = row
      .slice(1)
      .map(
        (v, i) =>
          `<span><small>${run.headers[i + 1]}</small><b>${rounded(v, 6)}</b></span>`,
      )
      .join("");
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    play.innerHTML = icon(Play, 16) + "Play";
  }
  function animate() {
    if (frame) {
      stop();
      return;
    }
    if (ratio >= 1) ratio = 0;
    play.innerHTML = icon(Pause, 16) + "Pause";
    const start = performance.now() - ratio * 10000;
    let old = -1;
    function tick(t) {
      const p = Math.max(0, Math.min(1, (t - start) / 10000));
      const index = selectedRow(run, p);
      if (old !== index || p === 1) {
        paint(p);
        old = index;
      }
      if (p >= 1) stop();
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  play.onclick = animate;
  function jump(n) {
    stop();
    paint(n / (run.rows.length - 1));
  }
  scrub.oninput = () => jump(Number(scrub.value));
  $("#d-first").onclick = () => jump(0);
  $("#d-prev").onclick = () => jump(Number(scrub.value) - 1);
  $("#d-next").onclick = () => jump(Number(scrub.value) + 1);
  $("#d-large").onclick = () => {
    full.append(screen);
    $("#d-large").hidden = true;
    $("#d-shrink").hidden = false;
    full.showModal();
    $("#d-shrink").focus();
  };
  $("#d-shrink").onclick = () => full.close();
  full.onclose = () => {
    if (!root.isConnected) return;
    $("#design-home").append(screen);
    $("#d-large").hidden = false;
    $("#d-shrink").hidden = true;
    $("#d-large").focus({ preventScroll: true });
  };
  function updateStatus() {
    const { done, count, success } = designProgress(cap, session);
    $("#d-complete").innerHTML = done
      ? `<strong class="success">${icon(CircleCheck, 17)} Project complete</strong>`
      : count +
        " of 3 tasks completed · " +
        (success
          ? "Passing design saved"
          : "Save a trial that meets all targets to finish.");
  }
  function showTrials() {
    $("#d-runs").innerHTML = session.trials.length
      ? session.trials
          .map((trial, j) => {
            const m = cap.model(...trial),
              score = m.pass.filter(Boolean).length;
            return `<div class="design-trial">
       <button data-load="${j}" title="Load trial ${j + 1}">
       <strong class="${score === cap.goals.length ? "success" : ""}">${score}/${cap.goals.length}</strong>
       <span>${cap.controls.map(([title, unit], i) => title + " " + trial[i] + " " + unit).join(" · ")}
       <small>${cap.goals.map(([title, unit], i) => title + " " + rounded(m.metrics[i]) + " " + unit).join(" · ")}</small></span>
       ${icon(ArrowUpRight, 17)}</button>
       <button data-remove="${j}" class="icon" aria-label="Remove trial ${j + 1}" title="Remove trial">${icon(Trash2, 17)}</button></div>`;
          })
          .join("")
      : '<div class="panel">No trials yet. Adjust the inputs and choose <b>Save trial</b> to compare runs here.</div>';
    updateStatus();
  }
  function compare() {
    const n = run.pass.filter(Boolean).length;
    $("#d-score").textContent = n + " / " + run.pass.length + " targets met";
    $("#d-score").classList.toggle("success", n === run.pass.length);
    $("#target-list").innerHTML = cap.goals
      .map(
        (
          [label, unit, test, hint],
          i,
        ) => `<div class="panel target-card ${run.pass[i] ? "met" : ""}">
    <div>${icon(run.pass[i] ? Check : Target, 17)} ${run.pass[i] ? "Met" : "Adjust"}</div>
    <small>${label}</small><strong>${rounded(run.metrics[i], 6)} ${unit}</strong>
    <span>${test}</span>${run.pass[i] ? "" : `<details><summary>Hint</summary><p>${hint}</p></details>`}</div>`,
      )
      .join("");
    $("#d-extra").textContent = extra[cap.id - 1](run);
  }
  function remember() {
    session.values = [...values];
    if (location.hash.includes("?"))
      history.replaceState(null, "", "#/capstone/" + cap.id);
    persist();
  }
  function update(next, save = true) {
    if (!validDesign(cap, next)) return;
    stop();
    values = [...next];
    run = cap.model(...values);
    values.forEach((value, i) => {
      slider(i).value = value;
      exact(i).value = value;
    });
    const preset = cap.presets.findIndex(([, ...s]) =>
      s.every((v, i) => values[i] === v),
    );
    $("#design-preset").value = preset === -1 ? "" : String(preset);
    $("#d-url").hidden = true;
    scrub.max = run.rows.length - 1;
    paint(ratio);
    compare();
    $("#design-source").textContent = program();
    if (save) remember();
  }
  cap.controls.forEach((control, i) => {
    const apply = (input) => {
      const trial = [...values];
      trial[i] = input.valueAsNumber;
      if (!validDesign(cap, trial)) {
        input.value = values[i];
        notify(
          "Use " +
            control[2] +
            " to " +
            control[3] +
            " in steps of " +
            control[4] +
            ".",
        );
        return;
      }
      update(trial);
    };
    slider(i).oninput = () => apply(slider(i));
    exact(i).onchange = () => apply(exact(i));
  });
  $("#design-preset").onchange = (e) => {
    if (e.target.value !== "")
      update(cap.presets[Number(e.target.value)].slice(1));
  };
  $("#d-reset").onclick = () => {
    ratio = 0.55;
    update(cap.presets[0].slice(1));
  };
  const returnToView = () => {
    $("#d-play").focus({ preventScroll: true });
    $("#design-home").scrollIntoView({ block: "center" });
  };
  $("#try-design").onclick = () => {
    update(cap.solution);
    returnToView();
  };
  $("#d-record").onclick = () => {
    recordTrial(session, values);
    remember();
    showTrials();
    notify("Trial saved in this browser.");
  };
  $("#d-runs").onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-load")) {
      update(session.trials[Number(button.dataset.load)]);
      returnToView();
    } else if (button.hasAttribute("data-remove")) {
      const j = Number(button.dataset.remove);
      const deleted = session.trials.splice(j, 1)[0];
      persist();
      showTrials();
      $("#d-runs").insertAdjacentHTML(
        "afterbegin",
        '<p class="trial-undo">Trial removed. <button class="link">Undo</button></p>',
      );
      const undo = $(".trial-undo button");
      undo.focus({ preventScroll: true });
      undo.onclick = () => {
        session.trials.splice(j, 0, deleted);
        persist();
        showTrials();
        $('[data-load="' + j + '"]').focus({ preventScroll: true });
      };
    }
  };
  $("#d-share").onclick = async () => {
    const link = new URL(location.href);
    link.hash = "/" + designURL(cap, values);
    try {
      await navigator.clipboard.writeText(link.href);
      notify("Setup copied. Notes and other trials stay private.");
    } catch {
      const el = $("#d-url");
      el.hidden = false;
      el.value = link.href;
      el.select();
      notify("Copy the selected link.");
    }
  };
  $("#d-code").onclick = () =>
    download(file + ".mjs", program(), "text/javascript");
  $("#d-data").onclick = () =>
    download(file + ".csv", csv(run), "text/csv;charset=utf-8");
  $("#d-png").onclick = () =>
    canvas.toBlob((blob) => {
      if (blob) download(file + ".png", blob);
      else notify("Could not create the image. Please try again.");
    });
  $("#d-report").onclick = () =>
    download(
      file + ".txt",
      report(cap, session, values),
      "text/plain;charset=utf-8",
    );
  $("#d-notes").value = session.notes;
  $("#d-notes").oninput = (e) => {
    session.notes = e.target.value;
    persist();
  };
  root.querySelectorAll("[data-milestone]").forEach((el, i) => {
    el.checked = session.tasks[i];
    el.onchange = () => {
      session.tasks[i] = el.checked;
      persist();
      updateStatus();
    };
  });
  update(designValues(cap, params, session.values), false);
  showTrials();
  return () => {
    stop();
    if (full.open) full.close();
  };
}
