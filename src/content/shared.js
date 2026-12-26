// Authored problem inputs are integers from 2 to 9. Substitution is done in course.js.
export function lesson(
  slug,
  title,
  idea,
  formula,
  question,
  unit,
  solve,
  steps,
  apply,
) {
  return { slug, title, idea, formula, question, unit, solve, steps, apply };
}
export function path(title, description, requires, project, milestones, items) {
  return { title, description, requires, project, milestones, items };
}
export const deg = Math.PI / 180;

// The course sweeps integer angles. Keep a perpendicular projection exactly
// zero so that a graph of floating point residue cannot suggest a trend.
export const cosDegrees = (angle) =>
  Math.abs(angle % 180) === 90 ? 0 : Math.cos(angle * deg);
