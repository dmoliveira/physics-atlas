import { problem } from "../course.js";

// The labels follow the quantities as they appear in the question, followed
// by the result. A decimal built from two digits varies as one quantity.
export function detail(
  fields,
  why,
  caseQuestion,
  solution,
  prompt,
  choices,
  because,
) {
  const names = fields.split("|"),
    result = names.pop();
  const [correct, ...distractors] = choices.split("|");
  return {
    names,
    result,
    why,
    caseQuestion,
    steps: solution.split("|"),
    prompt,
    correct,
    distractors,
    because,
  };
}
const parse = (token, a, b) =>
  Number(
    token
      .replace("{A}", a)
      .replace("{B}", b)
      .replace("{X}", b / 10),
  );
export function axesFor(l, detail) {
  const tokens = l.question.match(/[\d.]*(?:\{[ABX]\}[\d.]*)+/g);
  return tokens.map((pattern, i) => {
    const token = pattern.replace(/\.$/, "");
    const both = tokens.length === 1;
    const aFirst = token.includes("{A}");
    const data = Array.from({ length: both ? 64 : 8 }, (_, v) => {
      const a = both ? 2 + Math.floor(v / 8) : aFirst ? 2 + v : 4;
      const b = both ? 2 + (v % 8) : aFirst ? 3 : 2 + v;
      return { a, b, value: parse(token, a, b) };
    });
    return {
      label: detail.names[i],
      both,
      aFirst,
      data,
      initial: data.findIndex((d) => d.a === 4 && d.b === 3),
    };
  });
}

export function evaluate(l, axes, indices) {
  let a = 4,
    b = 3;
  const values = axes.map(({ data, both, aFirst }, k) => {
    const d = data[indices[k]];
    if (both || aFirst) a = d.a;
    if (both || !aFirst) b = d.b;
    return d.value;
  });
  return { ...problem(l, a, b), a, b, values };
}
export function sweep(l, axes, indices, axis) {
  return axes[axis].data.map(({ value }, i) => {
    const next = [...indices];
    next[axis] = i;
    return [value, evaluate(l, axes, next).answer];
  });
}
export function options(slug, guide, offset = 0) {
  const order = [...guide.distractors];
  const n = [...slug].reduce((sum, c) => sum + c.charCodeAt(0), offset);
  if (n % 2 === 1) order.reverse();
  order.splice(n % 3, 0, guide.correct);
  return order;
}
