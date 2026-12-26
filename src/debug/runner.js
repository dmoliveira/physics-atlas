import { compileMath } from "./math.js";

export const matches = (value, target) =>
  Number.isFinite(value) &&
  Math.abs(value - target) <= 1e-8 * Math.max(1, Math.abs(target));

function measure(p, program, x, y) {
  const target = p.reference(x, y);
  let value = null;
  try {
    value = program.run([x, y]);
  } catch {
    // Singularities in a proposed expression should leave the other tests visible.
  }
  return { x, y, target, value, pass: matches(value, target) };
}

export function runChecks(p, input) {
  const program = compileMath(input, [p.x.name, p.y.name]);
  const rows = p.y.values.map((y) =>
    p.x.values.map((x) => measure(p, program, x, y)),
  );
  const checks = rows.flat(),
    first = checks.find((r) => !r.pass);
  const passed = checks.filter((r) => r.pass).length;
  return {
    program,
    rows,
    checks,
    first,
    passed,
    solved: passed === checks.length,
  };
}

// The graph is a continuous sweep of x for a single fixed y. Include all
// five physical test points in the sample, even on irregularly spaced grids.
export function sweep(p, run, iy) {
  const [start] = p.x.values,
    end = p.x.values.at(-1);
  const xs = new Set(p.x.values);
  // The launch exercise begins with a rapidly oscillating degree/radian error.
  const steps = p.id === 1 ? 640 : 160;
  for (let i = 1; i < steps; i++) xs.add(start + ((end - start) * i) / steps);
  return [...xs]
    .sort((a, b) => a - b)
    .map((x) => measure(p, run.program, x, p.y.values[iy]));
}

export function programText(p, run) {
  const names = [p.x.name, p.y.name].join(", ");
  const fixtures = run.checks
    .map((r) => "  [" + [r.x, r.y, r.target].join(", ") + "],")
    .join("\n");
  return `// Physics Atlas · ${p.title}
// ${p.task}
// Run with Node.js. The fixtures contain [${names}, expected].
// Change the expression, then rerun the file to check all cases.
export function calculate(${names}) {
  return ${run.program.code};
}

const tests = [
${fixtures}
];
const results = tests.map(([${names}, expected]) => {
  const actual = calculate(${names});
  const pass = Number.isFinite(actual) &&
    Math.abs(actual - expected) <= 1e-8 * Math.max(1, Math.abs(expected));
  return { ${names}, expected, actual, pass };
});
console.table(results);
console.log(results.filter(row => row.pass).length + " / " + tests.length + " passed");
`;
}
export function checkData(p, run) {
  const lines = [
    [
      p.x.name + (p.x.unit ? " (" + p.x.unit + ")" : ""),
      p.y.name + (p.y.unit ? " (" + p.y.unit + ")" : ""),
      "Reference " + p.output,
      "Your " + p.output,
      "Pass",
    ],
    ...run.checks.map((r) => [
      r.x,
      r.y,
      r.target,
      r.value ?? "undefined",
      r.pass ? "yes" : "no",
    ]),
  ];
  return lines.map((r) => r.join(",")).join("\r\n") + "\r\n";
}
