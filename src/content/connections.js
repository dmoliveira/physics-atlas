import { lessons } from "../course.js";

// Each pair connects a familiar calculation to its use in a later path.
const pairs = [
  ["units", "resolution"],
  ["tangent", "line-fit"],
  ["measurement-error", "product-uncertainty"],
  ["phase", "phase-lag"],
  ["capacitor", "capacitive-reactance"],
  ["inductor", "inductive-reactance"],
  ["resonance", "series-resonance"],
  ["rms", "ac-power"],
  ["conduction", "heat-flux"],
  ["cooling", "rod-mode"],
  ["diffusion-width", "diffusion"],
  ["diffusion-step", "stability"],
  ["dot-product", "cross-product"],
  ["index", "wave-medium"],
  ["polarisation", "plane-wave"],
  ["light-time", "line-delay"],
  ["impedance", "reflection-coefficient"],
];

const bySlug = new Map(lessons.map((l) => [l.slug, l]));
export const connections = pairs.map(([from, to]) => [
  bySlug.get(from),
  bySlug.get(to),
]);

export function foundations(path) {
  return connections
    .filter(([, next]) => next.path === path.id)
    .map(([first]) => first);
}

export function related(lesson) {
  const pair = connections.find(
    ([first, next]) => first === lesson || next === lesson,
  );
  if (!pair) return;
  return pair[0] === lesson ? pair[1] : pair[0];
}
