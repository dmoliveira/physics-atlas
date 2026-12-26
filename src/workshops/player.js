import { Play, Pause, CircleCheck, ArrowRight } from "lucide";
import { labs } from "../labs.js";
import { draw } from "../draw.js";
import { allowed, labURL, maxRows } from "../experiments/settings.js";
import { readable } from "../study/plot.js";
import {
  basePair,
  parsePair,
  choices,
  results,
  describe,
  comparisonURL,
  csvPair,
} from "./model.js";

function file(name, data) {
  const a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(data);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 15000);
}
function snapshot(lab, values, views, callback) {
  const c = document.createElement("canvas");
  c.width = 2400;
  c.height = 1060;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0b1626";
  ctx.fillRect(0, 0, 2400, 1060);
  ctx.fillStyle = "#e6efff";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText("Physics Atlas    /    " + lab.name, 48, 72);
  const readings = results(lab, values);
  for (let i = 0; i < 2; i++) {
    const x = i * 1200;
    ctx.fillStyle = i ? "#ffca7a" : "#65edcb";
    ctx.font = "bold 33px sans-serif";
    ctx.fillText(
      (i ? "B" : "A") + "    " + describe(lab, values.slice(i * 2)),
      x + 48,
      145,
      1090,
    );
    ctx.drawImage(views[i], x + 36, 188, 1128, 564);
    ctx.font = "33px sans-serif";
    ctx.fillStyle = "#e6efff";
    readings.forEach((row, k) =>
      ctx.fillText(
        row[0] + "    " + readable(row[1 + i]),
        x + 48,
        826 + k * 62,
        1090,
      ),
    );
  }
  c.toBlob(callback);
}
export function mountComparison(
  root,
  t,
  params,
  { state, persist, icon, notify },
) {
  const lab = labs[t.id - 1],
    $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)];
  const initial = basePair(t),
    incoming = parsePair(t, params),
    answers = choices(t);
  const views = all("canvas"),
    contexts = views.map((v) => v.getContext("2d", { alpha: false }));
  const play = $("#play-pair"),
    time = $("#pair-time"),
    area = $("#pair-work"),
    metrics = $("#pair-output"),
    prompt = $("#prediction"),
    explain = $("#explanation");
  const status = $("#pair-status"),
    filename = "physics-atlas-compare-" + t.id;
  let values = incoming || initial.slice(),
    position = 145,
    frame = 0;
  const focus = $("#pair-focus"),
    yaw = $("#pair-yaw"),
    tilt = $("#pair-tilt");
  focus.onclick = () => {
    const hidden = area.classList.toggle("pair-condensed");
    focus.textContent = hidden ? "Show inputs" : "Hide inputs";
    focus.setAttribute("aria-pressed", String(hidden));
  };
  if (lab.spatial) {
    yaw.oninput = tilt.oninput = () => {
      $("#pair-yaw-value").textContent = yaw.value + "°";
      $("#pair-tilt-value").textContent = tilt.value + "°";
      paint();
    };
  }
  function paint() {
    time.value = Math.round(position);
    $("#pair-frame").textContent = Math.round(position / 10) + "%";
    time.setAttribute("aria-valuetext", $("#pair-frame").textContent);
    contexts.forEach((ctx, i) =>
      draw(
        ctx,
        t.id,
        values.slice(i * 2, i * 2 + 2),
        position / 100,
        lab.spatial ? (yaw.valueAsNumber * Math.PI) / 180 : undefined,
        lab.spatial ? (tilt.valueAsNumber * Math.PI) / 180 : undefined,
      ),
    );
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.innerHTML = icon(Play, 15) + "Play";
  }
  function run() {
    if (frame) return stop();
    if (position >= 1000) position = 0;
    play.innerHTML = icon(Pause, 15) + "Pause";
    let prev = performance.now();
    function move(now) {
      position = Math.min(
        1000,
        position + Math.min(100, Math.max(0, now - prev)) / 10,
      );
      prev = now;
      paint();
      if (position < 1000) frame = requestAnimationFrame(move);
      else stop();
    }
    frame = requestAnimationFrame(move);
  }
  play.onclick = run;
  time.oninput = () => {
    stop();
    position = Number(time.value);
    paint();
  };
  $("#step-pair").onclick = () => {
    stop();
    position = position >= 1000 ? 0 : Math.min(1000, position + 10);
    paint();
  };
  const range = (i) => $("#slider-pair-" + i),
    exact = (i) => $("#exact-pair-" + i);
  function show() {
    metrics.hidden = false;
    $("#show-metrics").hidden = true;
  }
  $("#show-metrics").onclick = show;
  function update() {
    values.forEach((v, j) => {
      range(j).value = exact(j).value = v;
      range(j).setAttribute("aria-valuetext", v + " " + lab.controls[j % 2][1]);
    });
    views.forEach((v, i) => {
      const pair = values.slice(i * 2, i * 2 + 2);
      v.setAttribute(
        "aria-label",
        (i ? "B" : "A") + " · " + lab.name + " · " + describe(lab, pair),
      );
      $("#full-lab-" + i).href = "#/" + labURL(lab.id, pair);
    });
    const changed = lab.controls.filter((c, i) => values[i] !== values[i + 2]);
    $("#changed").textContent = !changed.length
      ? "The two setups are identical. Change one input to compare them."
      : changed.length === 1
        ? "Only " + changed[0][0].toLowerCase() + " changes."
        : "Both inputs change. Match one control to isolate an effect.";
    $("#pair-output tbody").innerHTML = results(lab, values)
      .map(
        ([name, ...row], i) =>
          `<tr class="${i === t.metric ? "focus-pair" : ""}"><th scope="row">${name}</th>${row.map((value, k) => `<td>${k === 2 && value > 0 ? "+" : ""}${readable(value)}</td>`).join("")}</tr>`,
      )
      .join("");
    $("#pair-link").hidden = true;
    status.textContent = "";
    paint();
  }
  function changed() {
    show();
    update();
    history.replaceState(null, "", "#/" + comparisonURL(t.id, values));
  }
  for (let i = 0; i < 4; i++) {
    const control = lab.controls[i % 2];
    const apply = (field) => {
      if (!allowed(field.valueAsNumber, control)) {
        field.value = values[i];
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
      values[i] = field.valueAsNumber;
      changed();
    };
    range(i).oninput = () => apply(range(i));
    exact(i).onchange = () => apply(exact(i));
    exact(i).onkeydown = (e) => {
      if (e.key === "Enter") e.target.blur();
    };
  }
  function reset() {
    stop();
    position = 145;
    if (lab.spatial) {
      yaw.value = 23;
      tilt.value = 24;
      yaw.oninput();
    }
    values = initial.slice();
    update();
    history.replaceState(null, "", "#/compare/" + t.id);
  }
  $("#pair-reset").onclick = () => {
    reset();
    all("[data-predict]").forEach((b) => b.removeAttribute("data-answer"));
    prompt.hidden = false;
    if (!state.predictions.includes(t.id)) {
      explain.textContent = "";
      metrics.hidden = true;
      $("#show-metrics").hidden = false;
    }
    prompt.scrollIntoView({ block: "start" });
    $("[data-predict]").focus({ preventScroll: true });
  };
  $("#pair-swap").onclick = () => {
    values = [...values.slice(2), ...values.slice(0, 2)];
    changed();
  };
  function inspect() {
    show();
    area.focus({ preventScroll: true });
    area.scrollIntoView({ block: "start" });
  }
  $("#reveal-pair").onclick = inspect;
  all("[data-predict]").forEach((button, i) => {
    button.onclick = () => {
      all("[data-predict]").forEach((b) => b.removeAttribute("data-answer"));
      const correct = answers[i] === t.answer;
      button.dataset.answer = correct ? "yes" : "no";
      if (!correct) {
        explain.innerHTML =
          '<p class="retry">Try again. Compare the original A and B values, or inspect the readings first.</p>';
        return;
      }
      if (!state.predictions.includes(t.id)) {
        state.predictions.push(t.id);
        persist();
      }
      reset();
      show();
      $("#prediction-state").innerHTML = icon(CircleCheck, 16) + " Solved";
      explain.innerHTML = `<p><strong class="success">Correct.</strong> ${t.why}</p>`;
      $("#reveal-pair").innerHTML =
        "Inspect the original pair " + icon(ArrowRight, 16);
    };
  });
  $("#copy-pair").onclick = async () => {
    const url = new URL("./", location.href);
    url.hash = "/" + comparisonURL(t.id, values);
    try {
      await navigator.clipboard.writeText(url.href);
      status.textContent =
        "Comparison copied. Only the four inputs are shared.";
    } catch {
      const link = $("#pair-link");
      link.hidden = false;
      link.value = url.href;
      link.select();
      status.textContent = "Copy the selected link.";
    }
  };
  $("#save-pair").onclick = () => {
    const rows = state.runs[lab.id] || [],
      add = [];
    for (const pair of [values.slice(0, 2), values.slice(2)]) {
      if (![...rows, ...add].some((row) => row.every((v, i) => v === pair[i])))
        add.push(pair);
    }
    if (rows.length + add.length > maxRows) {
      status.textContent =
        "The notebook is full. Export your measurements or make room in the full lab.";
      return;
    }
    state.runs[lab.id] = [...rows, ...add];
    persist();
    status.textContent = add.length
      ? add.length +
        " new " +
        (add.length === 1 ? "run" : "runs") +
        " added to the lab notebook."
      : "These inputs are already in the lab notebook.";
  };
  $("#pair-csv").onclick = () =>
    file(
      filename + ".csv",
      new Blob(["\ufeff", csvPair(lab, values)], {
        type: "text/csv;charset=utf-8",
      }),
    );
  $("#pair-png").onclick = () =>
    snapshot(lab, values, views, (blob) =>
      blob
        ? file(filename + ".png", blob)
        : notify("Could not create the image."),
    );
  if (incoming || state.predictions.includes(t.id)) show();
  update();
  return stop;
}
