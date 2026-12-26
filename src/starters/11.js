// Acceptance probability for state n = 2 in a 2 nm well.
export default function acceptAt(xNm) {
  const n = 2,
    width = 2;
  return Math.sin((n * Math.PI * xNm) / width) ** 2;
}
