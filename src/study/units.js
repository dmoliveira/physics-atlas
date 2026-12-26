import {
  elementaryCharge as e,
  atmosphere,
  standardGravity,
} from "./constants.js";

// Each unit has a scale relative to the first entry. For absolute temperatures
// a second number is the reading on this scale at zero kelvin.
const groups = [
  [
    "length",
    "Length",
    "units",
    {
      m: 1,
      km: 1e3,
      cm: 1e-2,
      mm: 1e-3,
      µm: 1e-6,
      nm: 1e-9,
      pm: 1e-12,
      in: 0.0254,
      ft: 0.3048,
      mi: 1609.344,
    },
    [480, "mm", "m"],
    "A camera calibration gives 480 mm. Convert the reading to metres before dividing by the frame interval.",
  ],
  [
    "area",
    "Area",
    "section",
    { "m²": 1, "cm²": 1e-4, "mm²": 1e-6, "µm²": 1e-12, "km²": 1e6 },
    [25, "cm²", "m²"],
    "A square sensor is 5 cm on each side. Square the length factor when converting its active area.",
  ],
  [
    "volume",
    "Volume",
    "gas",
    { "m³": 1, L: 1e-3, mL: 1e-6, "cm³": 1e-6, "mm³": 1e-9 },
    [2.5, "L", "m³"],
    "A 2.5 L cylinder goes into pV = nRT. Use cubic metres if pressure is in pascals.",
  ],
  [
    "time",
    "Time",
    "light-time",
    {
      s: 1,
      ms: 1e-3,
      µs: 1e-6,
      ns: 1e-9,
      ps: 1e-12,
      min: 60,
      h: 3600,
      d: 86400,
    },
    [250, "µs", "s"],
    "A sensor takes a reading every 250 microseconds. Convert the interval to seconds, then take its reciprocal to get the sample rate.",
  ],
  [
    "mass",
    "Mass",
    "newton",
    { kg: 1, g: 1e-3, mg: 1e-6, µg: 1e-9, t: 1e3, lb: 0.45359237 },
    [75, "g", "kg"],
    "Use kilograms for a 75 g cart when computing force in newtons.",
  ],
  [
    "density",
    "Density",
    "density",
    { "kg/m³": 1, "g/cm³": 1e3, "g/L": 1, "kg/L": 1e3, "mg/mL": 1 },
    [2.7, "g/cm³", "kg/m³"],
    "A metal sample has density 2.7 g per cubic centimetre. Convert the mass and the volume separately.",
  ],
  [
    "speed",
    "Speed",
    "velocity",
    {
      "m/s": 1,
      "km/h": 1 / 3.6,
      "cm/s": 1e-2,
      "km/s": 1e3,
      "mi/h": 0.44704,
      "ft/s": 0.3048,
    },
    [72, "km/h", "m/s"],
    "A robot simulator advances in seconds. Convert 72 km/h before multiplying by a time step.",
  ],
  [
    "acceleration",
    "Acceleration",
    "acceleration",
    { "m/s²": 1, "cm/s²": 1e-2, "mm/s²": 1e-3, gₙ: standardGravity },
    [0.5, "gₙ", "m/s²"],
    "An accelerometer logs half of standard gravity. The symbol gₙ here denotes a reference acceleration.",
  ],
  [
    "angle",
    "Angle",
    "radians",
    {
      rad: 1,
      "°": Math.PI / 180,
      mrad: 1e-3,
      µrad: 1e-6,
      turn: 2 * Math.PI,
      arcsec: Math.PI / 648000,
    },
    [60, "°", "rad"],
    "A robot joint turns by 60 degrees. JavaScript’s sine and cosine functions take radians.",
  ],
  [
    "frequency",
    "Frequency & rotation",
    "angular",
    {
      Hz: 1,
      kHz: 1e3,
      MHz: 1e6,
      GHz: 1e9,
      THz: 1e12,
      rpm: 1 / 60,
      "rad/s": 1 / (2 * Math.PI),
    },
    [1500, "rpm", "rad/s"],
    "A shaft spins at 1,500 revolutions per minute. Each turn is 2π radians, and each minute is 60 seconds.",
  ],
  [
    "force",
    "Force",
    "newton",
    { N: 1, kN: 1e3, mN: 1e-3, µN: 1e-6, kgf: standardGravity },
    [350, "mN", "N"],
    "A tiny actuator delivers 350 millinewtons. Compare the output to the weight of a 35 g mass.",
  ],
  [
    "pressure",
    "Pressure",
    "pressure",
    {
      Pa: 1,
      kPa: 1e3,
      MPa: 1e6,
      GPa: 1e9,
      hPa: 100,
      bar: 1e5,
      atm: atmosphere,
    },
    [1, "atm", "kPa"],
    "One standard atmosphere is a reference pressure. Keep gauge and absolute pressures distinct in a gas calculation.",
  ],
  [
    "energy",
    "Energy",
    "photon",
    {
      J: 1,
      mJ: 1e-3,
      µJ: 1e-6,
      kJ: 1e3,
      MJ: 1e6,
      Wh: 3600,
      kWh: 3.6e6,
      eV: e,
      keV: 1e3 * e,
      MeV: 1e6 * e,
      GeV: 1e9 * e,
    },
    [2.4, "eV", "J"],
    "A photon carries 2.4 electronvolts. Convert its energy to joules before dividing by Planck’s constant in joule seconds.",
  ],
  [
    "power",
    "Power",
    "power",
    { W: 1, mW: 1e-3, µW: 1e-6, nW: 1e-9, kW: 1e3, MW: 1e6 },
    [450, "mW", "W"],
    "A board draws 450 mW. To get energy in joules, multiply watts by the running time in seconds.",
  ],
  [
    "temperature",
    "Temperature",
    "temperature",
    { K: 1, "°C": [1, -273.15], "°F": [5 / 9, -459.67] },
    [20, "°C", "K"],
    "A gas sample is at 20 °C. Use the absolute temperature in kelvins for the ideal gas law.",
  ],
  [
    "change",
    "Temperature change",
    "heating",
    { ΔK: 1, "Δ°C": 1, "Δ°F": 5 / 9 },
    [20, "Δ°C", "Δ°F"],
    "A chip warms by 20 Celsius degrees. Differences have no zero-point offset. The sign tells you whether it warmed or cooled.",
  ],
  [
    "current",
    "Electric current",
    "current",
    { A: 1, mA: 1e-3, µA: 1e-6, nA: 1e-9, kA: 1e3 },
    [60, "µA", "A"],
    "A photodiode produces 60 microamps. Use amperes with resistance in ohms to get volts.",
  ],
  [
    "voltage",
    "Potential difference",
    "voltage",
    { V: 1, mV: 1e-3, µV: 1e-6, kV: 1e3 },
    [3300, "mV", "V"],
    "The reference on a circuit drawing says 3,300 mV. Convert it to volts to compare with a meter.",
  ],
  [
    "resistance",
    "Resistance",
    "ohm",
    { Ω: 1, mΩ: 1e-3, kΩ: 1e3, MΩ: 1e6, GΩ: 1e9 },
    [4.7, "kΩ", "Ω"],
    "A divider has a 4.7 kΩ upper resistor. The lowercase k stands for one thousand.",
  ],
  [
    "capacitance",
    "Capacitance",
    "rc",
    { F: 1, mF: 1e-3, µF: 1e-6, nF: 1e-9, pF: 1e-12 },
    [220, "µF", "F"],
    "A 220 microfarad capacitor charges through a resistor. Multiply farads by ohms to get seconds.",
  ],
  [
    "field",
    "Magnetic flux density",
    "lorentz",
    { T: 1, mT: 1e-3, µT: 1e-6, nT: 1e-9 },
    [35, "µT", "T"],
    "A sensor reads 35 microteslas. Convert to teslas before using charge in coulombs and speed in metres per second.",
  ],
  [
    "storage",
    "Data size",
    "digitisation",
    {
      B: 1,
      bit: 1 / 8,
      kB: 1e3,
      MB: 1e6,
      GB: 1e9,
      KiB: 1024,
      MiB: 1024 ** 2,
      GiB: 1024 ** 3,
    },
    [8, "MiB", "MB"],
    "A sample buffer occupies 8 MiB. Binary prefixes count powers of 1,024. Decimal prefixes count powers of 1,000.",
  ],
  [
    "rate",
    "Data rate",
    "sampling",
    {
      "bit/s": 1,
      "kbit/s": 1e3,
      "Mbit/s": 1e6,
      "Gbit/s": 1e9,
      "B/s": 8,
      "kB/s": 8e3,
      "MB/s": 8e6,
      "MiB/s": 8 * 1024 ** 2,
    },
    [96, "Mbit/s", "MB/s"],
    "A link carries 96 million bits per second. Each byte is eight bits. Ignore packet overhead in this example.",
  ],
];
export const unitGroups = groups.map(
  ([id, title, lesson, units, sample, note]) => ({
    id,
    title,
    lesson,
    note,
    sample,
    base: Object.keys(units)[0],
    units: Object.fromEntries(
      Object.entries(units).map(([key, spec]) => {
        const [scale, zero = 0] = Array.isArray(spec) ? spec : [spec];
        return [key, { scale, zero }];
      }),
    ),
  }),
);
export const scientific = (n) => Number(n.toPrecision(11)).toString();
export function parseNumber(value) {
  const s = String(value).trim().replace(/^−/, "-");
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s) || s.length > 48)
    return NaN;
  const n = Number(s);
  // Leave headroom for the largest scale ratios in the table.
  if (
    !Number.isFinite(n) ||
    Math.abs(n) > 1e270 ||
    (n !== 0 && Math.abs(n) < 1e-270) ||
    (n === 0 && /[1-9]/.test(s.split(/e/i)[0]))
  )
    return NaN;
  return n;
}
export function convert(group, value, from, to) {
  const n = parseNumber(value);
  if (!Number.isFinite(n))
    return {
      error: "Enter a number from 1e−270 to 1e270 in magnitude, or zero.",
    };
  if (!Object.hasOwn(group.units, from) || !Object.hasOwn(group.units, to))
    return { error: "Choose two units for the same quantity." };
  const input = group.units[from],
    output = group.units[to];
  if (group.id === "temperature" && n < input.zero)
    return {
      error:
        "This temperature is below absolute zero. For a drop in temperature choose Temperature change.",
    };
  const base = (n - input.zero) * input.scale;
  let result = from === to ? n : base / output.scale + output.zero;
  // At a scale's origin, discard round-off from adding two nearly equal offsets.
  if (
    output.zero &&
    from !== to &&
    Math.abs(result) <= Math.abs(output.zero) * Number.EPSILON
  )
    result = 0;
  return { result, base, input, output };
}
export function settings(params = "") {
  const query = new URLSearchParams(params);
  const group =
    unitGroups.find((g) => g.id === query.get("group")) || unitGroups[0];
  const [n, from, to] = group.sample;
  const key = (k, fallback) =>
    Object.hasOwn(group.units, query.get(k)) ? query.get(k) : fallback;
  const value = parseNumber(query.get("value") ?? "");
  return {
    group,
    from: key("from", from),
    to: key("to", to),
    value: Number.isFinite(value) ? value : n,
  };
}
