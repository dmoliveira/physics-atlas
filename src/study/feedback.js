import { accepts } from "../course.js";
import { hints } from "./hints.js";

// A matching value suggests a line of enquiry. It cannot establish which
// steps a student took. Check the correct answer first, since some inputs
// produce the same result by two different routes.
export const alternatives = {
  resolution: [
    (a, b) => (10 * b) / a,
    "That uses the full step. With nearest-step rounding, how far can the true value lie from its closest mark?",
  ],
  "pooled-mean": [
    () => 13.5,
    "That gives each batch equal weight. Each individual reading needs equal weight, so check the two counts.",
  ],
  scatter: [
    (a, b) => Math.sqrt((2 * (a * a + b * b + a * b)) / 9),
    "That divides the squared deviations by the number of readings. For this sample estimate use one fewer degree of freedom.",
  ],
  "mean-uncertainty": [
    (a, b) => a / (10 * b),
    "The variance of the mean falls with the count. Standard error is the square root of that variance.",
  ],
  "line-fit": [
    (a, b) => (10 * b - a) / 5,
    "Check the distance between the two endpoints. The middle point is halfway along that span.",
  ],
  "product-uncertainty": [
    (a, b) => a + b,
    "That adds two percentage changes. For independent standard uncertainties, combine the variances instead.",
  ],
  "phase-lag": [
    (a, b) => 0.001 * a * b,
    "That is the fraction of a cycle. How many degrees correspond to a full cycle?",
  ],
  "inductive-reactance": [
    (a, b) => 0.1 * a * b,
    "That multiplies frequency in cycles per second by inductance. Use radians per second for the angular frequency.",
  ],
  "capacitive-reactance": [
    (a, b) => 1000 / (a * b),
    "That uses cycles per second. Include the radians in one cycle in the denominator.",
  ],
  impedance: [
    (a, b) => 10 * (a + b),
    "That adds perpendicular components as if they were parallel. Use the length of the impedance vector.",
  ],
  "series-resonance": [
    (a, b) => 10000 / Math.sqrt(a * b),
    "That gives angular frequency. Convert radians per second into cycles per second.",
  ],
  "ac-power": [
    (a, b) => 10 * a * b,
    "That is the apparent power in volt-amperes. Apply the load’s power factor to obtain watts.",
  ],
  layers: [
    (a, b) => 30 / a + 30 / b,
    "That would put both layers across the full temperature difference. Here they share it in series.",
  ],
  "rod-mode": [
    (a, b) => (100 * a * a) / b,
    "That is the characteristic scale L²/α. For the lowest sine mode with fixed ends, include the curvature factor.",
  ],
  "diffusion-width": [
    (a, b) => 2 * a * b,
    "That is the variance. The specified width is the square root of the variance.",
  ],
  "diffusion-step": [
    (a, b) => (a * a) / b,
    "That puts the update ratio at one. Each of the two neighbours needs a share of the total weight.",
  ],
  "wave-medium": [
    (a, b) => 30 / b,
    "That is the wavelength in vacuum. The index reduces the phase speed in this material.",
  ],
  "em-intensity": [
    (a, b) => (100 * a * a * b) / 377,
    "That uses peak intensity throughout the cycle. The mean of a squared cosine over one cycle is one half.",
  ],
  "light-pressure": [
    (a, b) => (a * b) / 3,
    "That is the force for complete absorption. A mirror reverses the incoming momentum.",
  ],
  "line-delay": [
    (a, b) => (200 * a) / b,
    "That gives the round trip. The question asks for one transit along the line.",
  ],
  "reflection-coefficient": [
    (a, b) => (a - b) / (a + b),
    "Check the subtraction order. A load smaller than the line impedance returns an inverted pulse.",
  ],
  vectors: [
    (a, b) => a + b,
    "That matches the total distance driven. Draw the straight segment joining the start and finish.",
  ],
  velocity: [
    (a, b) => a / b,
    "That would work for a cart starting at zero. Where does the cart actually begin?",
  ],
  newton: [
    (a, b) => (10 * a) / b,
    "That matches the acceleration from the drive alone. Include the force opposing the motion.",
  ],
  projectiles: [
    (a, b) => (a * b) / 9.81,
    "This is the horizontal distance at the highest point. The ball still has to descend to the launch height.",
  ],
  kinetic: [
    (a, b) => a * b,
    "That number matches momentum in kg·m/s. What additional factor turns it into kinetic energy?",
  ],
  restitution: [
    (a, b) => (a * b) / 10,
    "That scales height in direct proportion to the speed ratio. Compare how speed enters kinetic energy.",
  ],
  collision: [
    (_, b) => b,
    "That is the initial speed of the moving cart. Both masses share the momentum after they stick together.",
  ],
  standing: [
    (a, b) => (5 * a) / b,
    "That would fit just one loop between the two ends. Count the loops in the requested harmonic.",
  ],
  sampling: [
    (a, b) => 100 * a + 10 * b,
    "That gives the original tone. Does it fall inside the observable band? Try reflecting it around the Nyquist frequency.",
  ],
  radians: [
    (a, b) => 10 * a * b,
    "That uses the angle in degrees as a multiplier. Express the angle as a fraction of a full turn first.",
  ],
  "measurement-error": [
    (a, b) => a + b,
    "That adds the uncertainties as worst-case bounds. For independent standard uncertainties, combine the variances.",
  ],
  "natural-frequency": [
    (a, b) => (10 * a) / b,
    "The stiffness-to-mass ratio gives angular frequency squared. What units do you have so far?",
  ],
  modes: [
    (a, b) => Math.sqrt(a + b),
    "This matches the frequency with the far end of the coupling spring held fixed. Here the other cart also moves.",
  ],
  network: [
    (a, b) => a + b,
    "That is the series combination. In parallel each branch offers an additional route for the current.",
  ],
  divider: [
    (a, b) => (5 * a) / (a + b),
    "That is the voltage drop across the top resistor. Measure the midpoint relative to ground.",
  ],
  flux: [
    (a, b) => a * b,
    "That would apply if the field pointed along the area vector. Project the field onto the normal.",
  ],
  induction: [
    (_, b) => b / 10,
    "That is the voltage magnitude for one turn. Check how many turns experience the same flux change.",
  ],
  reflection: [
    (a, b) => a + b / 10,
    "That is the angle to the mirror surface. Draw its perpendicular and identify the angle to that line.",
  ],
  lens: [
    (a, b) => 1 / 10 - 1 / (10 * a + b),
    "This looks like a reciprocal distance in inverse centimetres. The answer asks for centimetres.",
  ],
  quantisation: [
    (a, b) => (1000 * a) / b,
    "That divides by the number of bits. A bit doubles the number of possible patterns. Count those patterns instead.",
  ],
  "moving-average": [
    (a, b) => a / (2 * b),
    "That counts one interval per sample. Draw the samples and count just the gaps between the first and last.",
  ],
  amplifier: [
    (a, b) => (10 * a) / b,
    "That is the resistor ratio alone. Even a voltage follower with zero feedback resistance has unity gain.",
  ],
  bridge: [
    (a, b) => (4 * b) / (a + b),
    "That is the first midpoint relative to ground. Compare it with the midpoint of the reference branch.",
  ],
  balance: [
    (a, b) => 10 * (a + b),
    "That adds both energy transfers. Sketch the directions of the heat and the work across the boundary.",
  ],
  cooling: [
    (a, b) => 10 * a * Math.exp(-b / 10),
    "That matches the remaining excess temperature. What is the reference temperature in the room?",
  ],
  continuity: [
    (a, b) => (a * b) / 10,
    "That scales speed in proportion to the opening. With constant volume flow, should a smaller opening make the flow slower?",
  ],
  bernoulli: [
    (a, b) => 0.5 * (a + b / 10 - 1) ** 2,
    "That squares the change of speed. Compare the kinetic energy densities of the two states separately.",
  ],
  gravity: [
    (a, b) => a / b,
    "That uses the first power of the distance ratio. What happens to the area of a sphere when its radius doubles?",
  ],
  angular: [
    (a, b) => (a * b) / 10,
    "That treats one revolution as one radian. How far does a point on the rim travel during a full turn?",
  ],
  section: [
    (a, b) => (a ** 3 * b) / 12,
    "That would give the second moment about the vertical centroidal axis. Check which dimension is perpendicular to the stated axis.",
  ],
  shaft: [
    (a, b) => (a * b * 100) / 60,
    "That gives torque times revolutions per second. How many radians make up one revolution?",
  ],
  arm: [
    (a, b) => (a + b) / 2,
    "That would point both links at 60°. Combine the shoulder and relative elbow angles for the second link.",
  ],
  integral: [
    (a, b) => (a * b) / 10,
    "That is the increment over this interval. Check what was already in the accumulator at the start.",
  ],
  differences: [
    (a, b) => (1000 * (a - 1)) / b,
    "That uses only the time from the centre to one reading. The two readings span both sides of the centre.",
  ],
  symplectic: [
    (a) => 0.5 * a,
    "That advances position using the original velocity. In this version of symplectic Euler, update velocity first.",
  ],
  born: [
    (a, b) => 10 * a + b,
    "That treats the amplitude as a probability. What does the Born rule say to do with its magnitude?",
  ],
  well: [
    (a, b) => (a * b) / 10,
    "That would space the energy levels equally. In this well it is the wave number that increases in equal steps.",
  ],
  "light-time": [
    (a, b) => 300 * (a + b / 10),
    "That is the complete distance travelled by the pulse. Which portion of the journey reaches the reflector?",
  ],
  "rest-energy": [
    (a, b) => a * b,
    "That gives the total relativistic energy. Which part is present even when the particle is at rest?",
  ],
  "path-phase": [
    (a, b) => (1 + a / 10) * b,
    "That includes the optical length of the slab. Subtract the original contribution of the corresponding stretch of vacuum.",
  ],
  aperture: [
    (a, b) => (1.22 * a * b) / 10,
    "That matches the radius of the central disc. The requested dimension runs from one edge to the other.",
  ],
  transit: [
    (a, b) => a + b / 10,
    "That is the percentage of light lost. The projected area of a circular disc scales with the square of its radius.",
  ],
  redshift: [
    (a, b) => 10 * a + b,
    "That matches the wavelength shift in nanometres. Compare the shift to the original wavelength to obtain a dimensionless redshift.",
  ],
};

export const rounding =
  "Keep extra digits while working. Give at least three significant figures.";
export function nudge(l, prompt = hints[l.slug]) {
  return `<details class="first-step"><summary>Get a hint</summary><p>${prompt}</p></details>`;
}
export function feedback(value, q) {
  const n = Number(value),
    expected = q.answer,
    l = q.l;
  if (!Number.isFinite(n) || String(value).trim() === "")
    return "Enter a finite number. The requested unit appears next to the field.";
  if (q.applied) return q.hint;
  if (accepts(n, expected)) return "";
  const alt = alternatives[l.slug];
  if (alt && accepts(n, alt[0](q.a, q.b))) return alt[1];
  if (expected === 0)
    return "Check for equal contributions with opposite signs, or a direction perpendicular to the measurement. Can they give a zero result?";
  if (n === 0)
    return "Check what would have to cancel or vanish to produce zero. Keep the unrounded value until the last step.";
  if (Math.sign(n) !== Math.sign(expected)) {
    return accepts(-n, expected)
      ? "The magnitude fits. Check the sign using the reference direction or the order of subtraction."
      : "Check the sign first. " + hints[l.slug];
  }
  const ratio = n / expected;
  if (Math.abs(ratio - 1) < 0.04)
    return "You’re close. Recalculate with extra digits, using the constants in this question. Round only once at the end.";
  for (const power of [1, 2, 3, 6, 9, 12])
    if (Math.abs(Math.abs(Math.log10(ratio)) - power) < 0.0022)
      return (
        "The values differ by about a factor of " +
        (10 ** power).toLocaleString("en-US") +
        ". Check the decimal point" +
        (l.unit ? " and convert the final value to " + l.unit : "") +
        " before submitting."
      );
  if (Math.abs(Math.abs(Math.log2(ratio)) - 1) < 0.0073)
    return "There is about a factor of two to account for. " + hints[l.slug];
  if (accepts(n, 1 / expected) && Math.abs(1 - ratio) > 0.1)
    return "The reciprocal of your value is close. Check the order of division and the units on each side.";
  return hints[l.slug];
}
