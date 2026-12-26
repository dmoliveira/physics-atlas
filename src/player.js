import { labs } from "./labs.js";
import { draw, format } from "./draw.js";

export function mountLab(
  el,
  id,
  icon,
  { Play, Pause, RotateCcw, Volume2, VolumeX },
) {
  const lab = labs[id - 1];
  const controls = [...lab.controls];
  if (lab.spatial)
    controls.push(
      ["View rotation", "°", -180, 180, 1, 23],
      ["View tilt", "°", -35, 35, 1, 24],
    );
  el.innerHTML = `<canvas width="1280" height="640" aria-label="${lab.name}. ${lab.description}" role="img"></canvas>
 <div class="measurements"></div><div class="controls">${controls.map(([label, unit, min, max, step, v]) => `<label><span>${label}<b></b></span><input type="range" min="${min}" max="${max}" value="${v}" step="${step}" aria-label="${label}"></label>`).join("")}</div>
 <div class="actions"><button id="play" class="btn small"></button><button class="btn small" id="reset">${icon(RotateCcw, 16)} Reset</button>
 ${id === 3 ? `<button class="btn small" id="tone">${icon(Volume2, 16)} Play tones</button>` : ""}
 ${lab.spatial ? "<small>Drag the scene to rotate in 3D.</small>" : ""}</div>`;
  const canvas = el.querySelector("canvas"),
    c = canvas.getContext("2d"),
    inputs = Array.from(el.querySelectorAll("input"));
  const play = el.querySelector("#play"),
    tone = el.querySelector("#tone");
  let time = 0,
    frame,
    old = performance.now(),
    values,
    context,
    voices,
    playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  function paint() {
    draw(
      c,
      id,
      values,
      time,
      lab.spatial ? (values[2] * Math.PI) / 180 : undefined,
      lab.spatial ? (values[3] * Math.PI) / 180 : undefined,
    );
  }
  function change() {
    values = inputs.map((input, j) => {
      const val = Number(input.value);
      input.previousElementSibling.querySelector("b").textContent =
        val + " " + controls[j][1];
      return val;
    });
    el.querySelector(".measurements").innerHTML = Object.entries(
      lab.read(...values),
    )
      .map(
        ([name, value]) =>
          `<div>${name}<strong>${format(value)}</strong></div>`,
      )
      .join("");
    voices?.forEach((node, i) =>
      node.frequency.setTargetAtTime(values[i], context.currentTime, 0.008),
    );
    paint();
  }
  function loop(now) {
    time += Math.min(0.08, Math.max(0, now - old) / 1000);
    old = now;
    paint();
    frame = requestAnimationFrame(loop);
  }
  function run() {
    cancelAnimationFrame(frame);
    old = performance.now();
    play.innerHTML = playing
      ? icon(Pause, 16) + "Pause"
      : icon(Play, 16) + "Play";
    if (playing) frame = requestAnimationFrame(loop);
  }
  play.onclick = () => {
    playing = !playing;
    run();
  };
  el.querySelector("#reset").onclick = () => {
    time = 0;
    inputs.forEach((input, i) => (input.value = controls[i][5]));
    change();
  };
  el.oninput = change;
  if (lab.spatial) {
    canvas.className = "drag";
    let start;
    canvas.onpointerdown = (e) => {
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
    if (tone) tone.innerHTML = icon(Volume2, 16) + "Play tones";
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
      gain.gain.linearRampToValueAtTime(0.04, context.currentTime + 0.06);
      gain.connect(context.destination);
      voices = values.map((v) => {
        const node = context.createOscillator();
        node.frequency.value = v;
        node.connect(gain);
        node.start();
        return node;
      });
      tone.innerHTML = icon(VolumeX, 16) + "Stop tones";
    };
  change();
  run();
  return () => {
    cancelAnimationFrame(frame);
    stop();
  };
}
