import { examples } from "./content/starter-inputs.js";
import { workedProject } from "./solutions/player.js";
const functions = import.meta.glob("./starters/*.js", {
  eager: true,
  import: "default",
});
const source = import.meta.glob("./starters/*.js", {
  eager: true,
  query: "?raw",
  import: "default",
});
export function tutorial(el, id, params, api) {
  workedProject(el.nextElementSibling, id, params, api);
  const path = "./starters/" + id + ".js";
  const [label, min, max, step, start, unit] = examples[id - 1];
  const code = source[path],
    fn = functions[path];
  const name = code.match(/export default function (\w+)/)[1];
  el.innerHTML = `<div class="row"><h2>JavaScript starter</h2><a class="link" download="${name}.mjs">Download .mjs</a></div>
 <pre role="region" tabindex="0" aria-label="JavaScript source code"><code></code></pre>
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
