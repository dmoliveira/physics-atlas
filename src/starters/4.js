// Time in seconds to cross 3 V on a 5 V step.
export default function delay(kilohms) {
  const resistance = kilohms * 1000;
  const capacitance = 250e-6;
  return -resistance * capacitance * Math.log(1 - 3 / 5);
}
