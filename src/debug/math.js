// This is a small arithmetic language. Acorn supplies JavaScript precedence
// and syntax. Walk an allowlist of numeric nodes to build pure calculations.
// Do not evaluate the submitted string or copy it into a downloadable file.
import { parse } from "acorn";

import { maxLength } from "./titles.js";
export { maxLength };
const ops = new Map([
  ["+", (a, b) => a + b],
  ["-", (a, b) => a - b],
  ["*", (a, b) => a * b],
  ["/", (a, b) => a / b],
  ["**", (a, b) => a ** b],
  ["%", (a, b) => a % b],
]);
const maths = new Map([
  ["sqrt", Math.sqrt],
  ["abs", Math.abs],
  ["sin", Math.sin],
  ["cos", Math.cos],
  ["asin", Math.asin],
  ["exp", Math.exp],
  ["log", Math.log],
  ["log10", Math.log10],
  ["round", Math.round],
  ["floor", Math.floor],
  ["max", Math.max],
  ["min", Math.min],
  ["pow", Math.pow],
  ["hypot", Math.hypot],
]);
export const functions = [...maths.keys()];
const member = (n) =>
  n.type === "MemberExpression" &&
  !n.computed &&
  !n.optional &&
  n.object.type === "Identifier" &&
  n.object.name === "Math" &&
  n.property.type === "Identifier"
    ? n.property.name
    : "";
const invalid =
  "Use numbers, the named inputs, arithmetic and the listed Math functions.";
const check = (n) => {
  if (!Number.isFinite(n))
    throw Error(
      "This calculation is undefined. Check for division by zero, an out-of-range function or overflow.",
    );
  return n;
};
export function compileMath(input, names) {
  if (typeof input !== "string" || input.length > maxLength)
    throw Error("Use at most " + maxLength + " characters.");
  const source = input.trim().replace(/;$/, "").trim();
  if (!source) throw Error("Type the expression that should follow return.");
  if (source.includes("^"))
    throw Error("In JavaScript, raise to a power with **. Try speed ** 2.");
  if (!/^[A-Za-z0-9_. \t\n\r()+*/,%-]+$/.test(source) || /\/[/*]/.test(source))
    throw Error(invalid);
  let ast;
  try {
    ast = parse("(" + source + "\n)", {
      ecmaVersion: 2022,
      sourceType: "module",
    });
  } catch {
    throw Error(
      "Check the parentheses and operators. Write multiplication with * and put a negative base in parentheses.",
    );
  }
  if (ast.body.length !== 1 || ast.body[0].type !== "ExpressionStatement")
    throw Error(invalid);
  function walk(n) {
    if (n.type === "Literal" && typeof n.value === "number") {
      const x = check(n.value);
      return { code: String(x), run: () => x };
    }
    if (n.type === "Identifier") {
      const idx = names.indexOf(n.name);
      if (idx < 0)
        throw Error(
          "Use only " +
            names.join(" and ") +
            " as inputs. Start functions with Math.",
        );
      return { code: names[idx], run: (args) => check(args[idx]) };
    }
    if (member(n) === "PI") return { code: "Math.PI", run: () => Math.PI };
    if (n.type === "UnaryExpression" && ["+", "-"].includes(n.operator)) {
      const child = walk(n.argument);
      return {
        code: "(" + n.operator + child.code + ")",
        run: (args) =>
          n.operator === "-" ? -child.run(args) : child.run(args),
      };
    }
    if (n.type === "BinaryExpression" && ops.has(n.operator)) {
      const left = walk(n.left),
        right = walk(n.right),
        op = ops.get(n.operator);
      return {
        code: "(" + left.code + " " + n.operator + " " + right.code + ")",
        run: (args) => op(left.run(args), right.run(args)),
      };
    }
    if (n.type === "CallExpression" && !n.optional) {
      const name = member(n.callee),
        fn = maths.get(name);
      if (!fn)
        throw Error("Choose a listed Math function, for example Math.sqrt(x).");
      const count = ["max", "min", "pow", "hypot"].includes(name) ? 2 : 1;
      if (n.arguments.length !== count)
        throw Error(
          "Math." +
            name +
            " needs " +
            (count === 1 ? "one argument." : "two arguments."),
        );
      const children = n.arguments.map(walk);
      return {
        code:
          "Math." + name + "(" + children.map((c) => c.code).join(", ") + ")",
        run: (args) => fn(...children.map((c) => c.run(args))),
      };
    }
    throw Error(invalid);
  }
  const program = walk(ast.body[0].expression);
  return { code: program.code, run: (args) => check(program.run(args)) };
}
