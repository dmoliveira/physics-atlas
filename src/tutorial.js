const functions = import.meta.glob("./starters/*.js", {
  eager: true,
  import: "default",
});
const source = import.meta.glob("./starters/*.js", {
  eager: true,
  query: "?raw",
  import: "default",
});
const examples = [
  ["Angle (°)", 5, 85, 1, 30, "m"],
  ["Second velocity (m/s)", -5, 5, 0.5, -1, "m/s"],
  ["Second tone (Hz)", 220, 240, 1, 223, "mean square"],
  ["Resistance (kΩ)", 1, 10, 0.25, 4, "s"],
  ["Field (T)", -4, 4, 0.25, 2, "m/s"],
  ["Incidence (°)", 0, 80, 1, 30, "°"],
  ["Elapsed time (s)", 0, 600, 1, 60, "K"],
  ["Inlet speed (m/s)", 1, 5, 0.25, 2, "Pa"],
  ["Radius (km)", 7000, 28000, 500, 8000, "min"],
  ["Steps per second", 5, 100, 1, 10, "J"],
  ["Position (nm)", 0, 2, 0.01, 0.25, "probability"],
  ["Speed (fraction of c)", 0, 0.95, 0.01, 0.6, "%"],
  ["Sensor count", 228, 628, 1, 548, "cm"],
  ["Damping ratio", 0.05, 0.9, 0.05, 0.2, "cm"],
  ["Frequency bin", 1, 160, 1, 64, "amplitude"],
  ["Optical power (µW)", 0, 200, 1, 100, "counts"],
  ["Height (mm)", 5, 30, 1, 10, "mm"],
  ["Gain (1/s)", 0, 22, 1, 12, "m"],
  ["F-number", 1, 22, 0.5, 4, "pixels"],
  ["Dip (%)", 0.01, 4, 0.01, 1, "km"],
];
export function tutorial(el, id) {
  const path = "./starters/" + id + ".js";
  const [label, min, max, step, start, unit] = examples[id - 1];
  const code = source[path],
    fn = functions[path];
  const name = code.match(/export default function (\w+)/)[1];
  el.innerHTML = `<div class="row"><h3>JavaScript starter</h3><a class="link" download="${name}.mjs">Download .mjs</a></div>
 <pre><code></code></pre>
 <label>${label} <b></b><input aria-label="${label}" type="range" min="${min}" max="${max}" value="${start}" step="${step}"></label>
 <output></output><small>Move the slider to run the function. Download the example and run <code>node ${name}.mjs</code> to continue locally.</small>`;
  el.querySelector("code").textContent = code.trim();
  const input = el.querySelector("input");
  input.oninput = () => {
    const n = Number(input.value),
      result = fn(n);
    el.querySelector("b").textContent = n;
    el.querySelector("output").textContent =
      `${name}(${n}) → ${typeof result === "number" ? Number(result.toFixed(5)) + " " + unit : result}`;
    const program = code + `\nconsole.log(${name}(${n}));\n`;
    el.querySelector("a").href =
      "data:text/javascript;charset=utf-8," + encodeURIComponent(program);
  };
  input.oninput();
}
