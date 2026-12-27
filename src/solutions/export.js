// The downloadable module runs the same calculation at the selected setting.
// Both values and column names come from the trusted project sources.
export function program(source, setting) {
  const name = source.match(/export default function (\w+)/)[1];
  return `${source.trim()}

const result = ${name}(${setting});
console.log(result.summary);
console.table(result.rows.map((row) =>
  Object.fromEntries(result.columns.map((name, i) => [name, row[i]]))
));
`;
}
export function csv({ columns, rows }) {
  return [columns, ...rows].map((row) => row.join(",")).join("\r\n") + "\r\n";
}
