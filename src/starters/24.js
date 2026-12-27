// Reflected voltage for an incident pulse of 1 V on a lossless 50 Ω line.
export default function echoVoltage(loadOhms) {
  const ratio = (loadOhms - 50) / (loadOhms + 50);
  return 1 * ratio;
}
