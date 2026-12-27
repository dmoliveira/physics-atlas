// Each challenge adds a concrete calculation to the open question in a
// lesson. The same data supply the lesson, a practice set and its answer key.
export function application(question, unit, answer, hint, steps) {
  return { question, unit, answer, hint, steps };
}

// The application problems span many scales. An absolute rounding allowance
// in the displayed units would accept zero for a small nonzero measurement.
export function acceptsApplication(input, answer) {
  const value = Number(input);
  return (
    String(input).trim() !== "" &&
    Number.isFinite(value) &&
    Math.abs(value - answer) <= Math.abs(answer) * 0.005
  );
}
