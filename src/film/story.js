// The narration is also the accessible transcript. Settings in every shot
// double as deep links, so learners can change the model shown on screen.
export function movie(id, lesson, title, question, opening, ...scenes) {
  return {
    id,
    lesson,
    title,
    question,
    scenes: [{ heading: "The question", speech: opening }, ...scenes],
  };
}
export const shot = (heading, lab, a, b, takeaway, speech) => ({
  heading,
  lab,
  a,
  b,
  takeaway,
  speech,
});
export const board = (heading, steps, speech) => ({ heading, steps, speech });
