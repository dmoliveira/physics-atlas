// Relative error of the low-speed approximation, in percent.
export default function errorPercent(beta) {
  const exact = 1 / Math.sqrt(1 - beta ** 2);
  const estimate = 1 + beta ** 2 / 2;
  return (100 * Math.abs(exact - estimate)) / exact;
}
