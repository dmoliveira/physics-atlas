// Each challenge adds a concrete calculation to the open question in a
// lesson. The same data supply the lesson, a practice set and its answer key.
export function application(question, unit, answer, hint, steps) {
  return { question, unit, answer, hint, steps };
}
