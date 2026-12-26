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
