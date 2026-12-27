import { application as task } from "../application.js";

export default {
  differences: task(
    "A centred difference uses samples at t − h and t + h. The later position reading has an extra +0.4 mm error. With h = 5 ms, how much extra velocity does this introduce?",
    "m/s",
    0.0004 / (2 * 0.005),
    "Only the later sample changes. Divide its added displacement by the full time gap.",
    "The extra numerator is +0.0004 m. The denominator is 0.010 s, giving a velocity error of +0.04 m/s. Halving h doubles the effect of this same measurement error even though it reduces the smooth-curve approximation error.",
  ),
  euler: task(
    "A sprite accelerates at 3 m/s². One program advances position before velocity, another advances velocity first. Each takes one 0.2 s step from the same state. By how much does the velocity-first position exceed the position-first result?",
    "m",
    3 * 0.2 ** 2,
    "The new velocity differs from the old one by ah. Multiply that difference by the step duration.",
    "The first method moves by hv. The second moves by h(v + ah). Their difference is ah² = 3 × 0.2² = 0.12 m. Both agree for zero acceleration. The exact result at constant acceleration lies halfway between them.",
  ),
  symplectic: task(
    "A unit-mass oscillator obeys x″ = −x. Start at x = 1 m and v = 0. Use one velocity-first symplectic Euler step of 0.2 s. What is the new energy as a percentage of its initial value?",
    "%",
    100 * ((1 - 0.2 ** 2) ** 2 + 0.2 ** 2),
    "Update v first. For this oscillator, energy in joules is (x² + v²)/2 when using SI numbers.",
    "The new velocity is −0.2 m/s and the position is 0.96 m. Energy falls from 0.5 J to (0.96² + 0.2²)/2 = 0.4808 J, or 96.16% of the initial value. Forward Euler gives 104%. Even a method with bounded energy error can change the energy on a single step.",
  ),
  stability: task(
    "A positive reading decays at rate 8 s⁻¹. For forward Euler, what is the largest step that keeps every reading nonnegative, including a possible zero?",
    "ms",
    1000 / 8,
    "Require the multiplier 1 − kh to be at least zero. This is stricter than requiring its magnitude to be below one.",
    "The sign limit occurs at h = 1/8 s = 125 ms. That step immediately sets the numerical solution to zero. Steps above 125 ms but below 250 ms alternate in sign while shrinking. At 250 ms the multiplier is −1 and the magnitude no longer decays.",
  ),
  convergence: task(
    "Three runs at steps of 40, 20 and 10 ms have final position errors 0.08, 0.04 and 0.01 m. Estimate the order from the first pair and from the second. How much larger is the second estimate?",
    "",
    Math.log2(0.04 / 0.01) - Math.log2(0.08 / 0.04),
    "Each halving gives an order equal to the base-two logarithm of the error ratio.",
    "The coarse pair gives log₂(2) = 1. The fine pair gives log₂(4) = 2. The difference is one. A single order cannot describe both pairs. Repeat the finer steps and compare with a trusted reference before extrapolating.",
  ),
  "monte-carlo": task(
    "An area sampler uses 400 independent points per run, with an estimated standard error of 0.12 m². How many points per run should reduce the error to 0.03 m² under the same sampling model?",
    "points",
    400 * (0.12 / 0.03) ** 2,
    "The error falls as the inverse square root of the count. Square the desired improvement factor.",
    "A fourfold reduction needs 16 times as many samples, or 6,400 points. Rerun with distinct independent random streams to inspect scatter. Reusing the same seed and algorithm reproduces one run and cannot estimate variation between runs.",
  ),
  verlet: task(
    "A program takes 500 velocity Verlet steps in a time-independent, position-dependent force field. It recomputes both endpoint forces on every step. How many evaluations can it save by carrying each final force into the next step?",
    "evaluations",
    2 * 500 - (500 + 1),
    "Count distinct positions used for the endpoints. The first step needs an initial force and a final force.",
    "The original loop uses 2 × 500 = 1,000 evaluations. Caching needs one initial evaluation plus 500 new endpoints, giving 501. It saves 499 evaluations. Reuse requires the force at that position to stay valid through the velocity update.",
  ),
  diffusion: task(
    "Four equal-probability random walks finish at −4, 0, 0 and +4 mm. How much larger is their root mean square displacement than their mean absolute displacement?",
    "mm",
    Math.sqrt((16 + 16) / 4) - 2,
    "Take the square root after averaging squares. For the other statistic, average the four magnitudes.",
    "The mean signed displacement is zero. Mean absolute distance is (4 + 0 + 0 + 4)/4 = 2 mm. The RMS value is √8 ≈ 2.828 mm, about 0.828 mm higher. Squaring gives the distant endpoints more weight. Each statistic describes the same four positions differently.",
  ),
};
