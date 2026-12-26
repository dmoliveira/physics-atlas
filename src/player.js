import {
  Download,
  Maximize2,
  Minimize2,
  StepForward,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide";
import { labs } from "./labs.js";
import { draw, format } from "./draw.js";
import { controlsFor, allowed, setup } from "./experiments/settings.js";
import { bindTools } from "./experiments/notebook.js";

export function mountLab(el, labID, options) {
  const { icon, params, notify } = options;
  const lab = labs[labID - 1];
  const controls = controlsFor(lab);
  const initial = setup(lab, params);
  const small = (item) => icon(item, 16);
  el.innerHTML = `<canvas width="1440" height="720" aria-label="${lab.name}. ${lab.description}" role="img"></canvas>
 <div class="measurements" aria-label="Calculated measurements"></div>
 <div class="controls">${controls
   .map(
     (
       [label, unit, min, max, step],
       j,
     ) => `<div class="slider"><div><label for="control-${j}">${label}</label>
 <span><input type="number" step="${step}" min="${min}" max="${max}" aria-label="Exact ${label}" value="${initial[j]}">${unit}</span></div>
 <input id="control-${j}" type="range" min="${min}" max="${max}" step="${step}" value="${initial[j]}" aria-label="${label}"></div>`,
   )
   .join("")}</div>
 <div class="actions playback"><button id="play" class="btn small"></button>
 <button id="step" class="btn small" title="Advance 0.1 seconds of animation">${small(StepForward)}Step</button>
 <select id="speed" aria-label="Animation speed">${[0.25, 0.5, 1, 1.5, 2].map((v) => `<option ${v === 1 ? "selected" : ""} value="${v}">${v}×</option>`).join("")}</select>
 <button class="btn small" id="reset">${small(RotateCcw)} Reset</button>
 ${labID === 3 ? `<button class="btn small" id="tone">${small(Volume2)} Play tones</button>` : ""}
 <button id="expand" class="icon" title="Larger view" aria-label="Larger view">${small(Maximize2)}</button>
 <button id="snapshot" class="icon" aria-label="Save diagram as PNG" title="Save diagram as PNG">${small(Download)}</button></div>
 ${lab.spatial ? "<small>Drag the scene or use the rotation controls for a different 3D view.</small>" : ""}
 <div class="presets"><span>Try a setup</span>${lab.shots.map(([a, b], i) => `<button data-preset="${i}" class="btn small" aria-label="Setup ${i + 1}, ${lab.controls.map(([n, u], k) => n + " " + [a, b][k] + " " + u).join(", ")}">${i + 1}</button>`).join("")}</div>
 <p class="setup-info" aria-live="polite"></p>`;
  const $ = (s) => el.querySelector(s);
  const canvas = $("canvas"),
    c = canvas.getContext("2d");
  const inputs = Array.from(el.querySelectorAll("input[type=range]"));
  const manual = Array.from(el.querySelectorAll("input[type=number]"));
  const presets = Array.from(el.querySelectorAll("[data-preset]"));
  const play = $("#play"),
    tone = $("#tone"),
    speed = $("#speed");
  let time = 0,
    frame,
    old,
    values,
    context,
    voices,
    refresh,
    inView = true;
  let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  function paint() {
    const yaw = lab.spatial ? (values[2] * Math.PI) / 180 : undefined,
      pitch = lab.spatial ? (values[3] * Math.PI) / 180 : undefined;
    draw(c, labID, values, time, yaw, pitch);
  }
  function change() {
    const before = values;
    values = inputs.map((node, i) => {
      const v = Number(node.value);
      manual[i].value = String(v);
      node.setAttribute("aria-valuetext", v + " " + controls[i][1]);
      return v;
    });
    if (!before || before[0] !== values[0] || before[1] !== values[1]) {
      $(".measurements").innerHTML = Object.entries(lab.read(...values))
        .map(([n, v]) => `<div>${n}<strong>${format(v)}</strong></div>`)
        .join("");
      const active = lab.shots.findIndex(
        ([a, b]) => a === values[0] && b === values[1],
      );
      presets.forEach((btn, i) =>
        btn.setAttribute("aria-pressed", String(active === i)),
      );
      $(".setup-info").textContent = lab.shots[active]?.[2] || "";
      voices?.forEach((node, i) =>
        node.frequency.setTargetAtTime(values[i], context.currentTime, 0.012),
      );
      refresh?.();
    }
    paint();
  }
  function apply(params) {
    inputs.forEach((node, j) => {
      if (allowed(params[j], controls[j])) node.value = String(params[j]);
    });
    time = 0;
    change();
  }
  function loop(now) {
    time += Math.min(0.08, Math.max(0, now - old) / 1000) * Number(speed.value);
    old = now;
    paint();
    frame = requestAnimationFrame(loop);
  }
  function run() {
    cancelAnimationFrame(frame);
    old = performance.now();
    play.innerHTML = playing ? small(Pause) + "Pause" : small(Play) + "Play";
    if (playing && inView && !document.hidden)
      frame = requestAnimationFrame(loop);
  }
  play.onclick = () => {
    playing = !playing;
    run();
  };
  $("#step").onclick = () => {
    playing = false;
    run();
    time += 0.1;
    paint();
  };
  $("#reset").onclick = () => {
    speed.value = 1;
    apply(controls.map((c) => c[5]));
  };
  presets.forEach(
    (btn, i) => (btn.onclick = () => apply(lab.shots[i].slice(0, 2))),
  );
  inputs.forEach((input, i) => {
    input.oninput = change;
    manual[i].onchange = () => {
      const v = manual[i].valueAsNumber;
      if (allowed(v, controls[i])) {
        input.value = String(v);
        change();
      } else {
        const [name, , min, max, step] = controls[i];
        manual[i].value = String(values[i]);
        notify(
          name +
            " ranges from " +
            min +
            " to " +
            max +
            " in steps of " +
            step +
            ".",
        );
      }
    };
    manual[i].onkeydown = (e) => {
      if (e.key === "Enter") manual[i].blur();
    };
  });
  if (lab.spatial) {
    canvas.className = "drag";
    let start;
    canvas.onpointerdown = (e) => {
      if (e.button !== 0) return;
      start = { x: e.clientX, y: e.clientY, yaw: values[2], pitch: values[3] };
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (!canvas.hasPointerCapture(e.pointerId)) return;
      inputs[2].value = ((start.yaw + e.clientX - start.x + 3780) % 360) - 180;
      inputs[3].value = start.pitch + e.clientY - start.y;
      change();
    };
  }
  function stop() {
    context?.close();
    context = null;
    voices = null;
    if (tone) tone.innerHTML = small(Volume2) + "Play tones";
  }
  if (tone)
    tone.onclick = () => {
      if (context) {
        stop();
        return;
      }
      if (!window.AudioContext) {
        tone.textContent = "Audio unavailable";
        return;
      }
      context = new AudioContext();
      context.resume();
      const gain = context.createGain();
      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(0.035, context.currentTime + 0.06);
      gain.connect(context.destination);
      voices = values.slice(0, 2).map((v) => {
        const node = context.createOscillator();
        node.frequency.value = v;
        node.connect(gain);
        node.start();
        return node;
      });
      tone.innerHTML = small(VolumeX) + "Stop tones";
    };
  $("#snapshot").onclick = () => {
    const out = document.createElement("canvas");
    out.width = 1440;
    out.height = 928;
    const ctx = out.getContext("2d");
    ctx.fillStyle = "#101d2d";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 78);
    ctx.font = "bold 34px sans-serif";
    ctx.fillStyle = "#6bf0cf";
    ctx.fillText("Physics Atlas   /   " + lab.name, 36, 52, 1368);
    ctx.font = "28px sans-serif";
    ctx.fillStyle = "#d2dfef";
    ctx.fillText(
      lab.controls
        .map(([name, u], j) => name + " " + values[j] + " " + u)
        .join("     ·     "),
      36,
      849,
      1368,
    );
    ctx.fillStyle = "#ffce81";
    ctx.fillText(
      Object.entries(lab.read(...values))
        .map(([n, v]) => n + " " + format(v))
        .join("     ·     "),
      36,
      899,
      1368,
    );
    const a = document.createElement("a");
    a.href = out.toDataURL();
    a.download = "physics-atlas-lab-" + labID + ".png";
    a.click();
  };
  const overlay = document.createElement("dialog");
  overlay.className = "expanded";
  overlay.setAttribute("aria-label", lab.name + " enlarged");
  el.after(overlay);
  const resize = $("#expand");
  function resizeLabel(open) {
    resize.innerHTML = small(open ? Minimize2 : Maximize2);
    resize.title = open ? "Exit larger view" : "Larger view";
    resize.setAttribute("aria-label", resize.title);
  }
  resize.onclick = () => {
    if (overlay.open) {
      overlay.close();
      return;
    }
    overlay.append(el);
    resizeLabel(true);
    overlay.showModal();
    resize.focus({ preventScroll: true });
  };
  overlay.onclose = () => {
    if (overlay.isConnected) {
      overlay.before(el);
      resizeLabel(false);
      resize.focus({ preventScroll: true });
    }
  };
  const onVisibility = () => {
    if (document.hidden) stop();
    run();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const viewer = new IntersectionObserver((entries) => {
    inView = entries.at(-1).isIntersecting;
    run();
  });
  viewer.observe(el);
  change();
  run();
  refresh = bindTools(lab, { ...options, get: () => values, apply });
  return () => {
    cancelAnimationFrame(frame);
    viewer.disconnect();
    stop();
    if (overlay.open) overlay.close();
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
