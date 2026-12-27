import { application as task } from "../application.js";
export default {
  "cross-product": task(
    "A renderer stores triangle vertices in metres. Its edge vectors from the first vertex are (3, 1, 0) and (1, 4, 0). A file reverses their order. What is the signed z component of the new cross product?",
    "m²",
    1 * 1 - 4 * 3,
    "Take the second edge as the first factor in the cross product. Keep the sign of the oriented area.",
    "The original cross product gives 3 × 4 − 1 × 1 = +11 m² along z. Reversing the order gives −11 m². The triangle still covers 5.5 m². Its normal has flipped, which can change face visibility in a renderer.",
  ),
  "wave-medium": task(
    "A 6 GHz signal travels in a dielectric of refractive index 1.5. What length of the material produces a quarter-cycle phase advance? Use c = 3 × 10⁸ m/s.",
    "mm",
    (1000 * 3e8) / (4 * 1.5 * 6e9),
    "One complete cycle corresponds to the wavelength in the dielectric. A quarter cycle uses one quarter of that distance.",
    "The phase speed is 3 × 10⁸/1.5 = 2 × 10⁸ m/s. The wavelength is 2 × 10⁸/(6 × 10⁹) = 0.0333 m. A quarter wavelength is about 0.00833 m, or 8.33 mm.",
  ),
  "plane-wave": task(
    "A vacuum wave propagates along positive z. At one instant the electric field is −60 V/m along y. Using c = 3 × 10⁸ m/s, what is the signed x component of the magnetic field in microteslas?",
    "µT",
    (60 / 3e8) * 1e6,
    "Choose the magnetic direction so that the electric field crossed with it points along positive z.",
    "The product of −y with +x gives +z. The magnitude is 60/(3 × 10⁸) T = 2 × 10⁻⁷ T. The signed component is therefore +0.20 µT along x. Both fields reverse together a half-cycle later.",
  ),
  "em-intensity": task(
    "An ideal detector of area 2 m² sits in a uniform beam of average intensity 6 W/m². The detector normal makes a 60° angle with the beam. What average power crosses the detector?",
    "W",
    2 * 6 * Math.cos(Math.PI / 3),
    "Project the detector area onto a plane perpendicular to the beam direction.",
    "The projected area is 2 cos 60° = 1 m². The average power crossing it is 6 × 1 = 6 W. At normal incidence the same detector would intercept twice as much power.",
  ),
  "light-pressure": task(
    "A 300 W beam strikes a surface normally. The surface reflects 75% of the power back and absorbs the rest. With c = 3 × 10⁸ m/s, find the force in micronewtons.",
    "µN",
    (1e6 * 300 * (0.25 + 2 * 0.75)) / 3e8,
    "The reflected portion transfers twice the momentum per joule of the absorbed portion.",
    "The absorbed 75 W contributes 75/c. The reflected 225 W contributes 450/c. Together they give 525/(3 × 10⁸) N = 1.75 µN. A perfect mirror would receive 2 µN.",
  ),
  "line-delay": task(
    "A cable tester records an echo 560 ns after launch. Its internal electronics contribute a fixed 60 ns to the measured round trip. The signal speed in the cable is 2 × 10⁸ m/s. Locate the discontinuity.",
    "m",
    ((560 - 60) * 1e-9 * 2e8) / 2,
    "Subtract the instrument delay before converting the round trip into a one-way distance.",
    "The corrected echo time is 560 − 60 = 500 ns. The one-way time is 250 ns. Multiply by 2 × 10⁸ m/s to obtain 50 m. Ignoring the instrument delay would overestimate distance by 6 m.",
  ),
  "reflection-coefficient": task(
    "A 50 Ω line carries a +1 V test pulse. The first echo has amplitude −0.20 V at the matched source. Assume a lossless line and a real load. Estimate the load resistance.",
    "Ω",
    (50 * (1 - 0.2)) / (1 + 0.2),
    "Divide the echo by the incident voltage. Rearrange the reflection formula to solve for the load.",
    "The reflection coefficient is −0.20. The rearranged formula gives ZL = Z₀(1 + Γ)/(1 − Γ). Substitute 50 × 0.8/1.2 ≈ 33.3 Ω. The negative echo is consistent with a load below 50 Ω.",
  ),
  vswr: task(
    "A lossless cable feeding a transmitter has standing wave ratio 2.5. What percentage of the incident power returns toward the source?",
    "%",
    100 * ((2.5 - 1) / (2.5 + 1)) ** 2,
    "Recover the voltage reflection magnitude. The reflected-to-incident power ratio is its square.",
    "The voltage ratio is (2.5 − 1)/(2.5 + 1) = 3/7. The reflected fraction is (3/7)² = 9/49, or about 18.4%. Either sign of the voltage reflection gives the same power ratio.",
  ),
};
