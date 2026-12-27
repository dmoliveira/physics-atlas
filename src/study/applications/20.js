import { application as task } from "../application.js";

export default {
  parallax: task(
    "Two stars have parallaxes of 40 and 5 milliarcseconds. Both measurements have a possible error of ±1 milliarcsecond. Using direct inversion, how wide is the distance range for the more distant star?",
    "pc",
    1000 / 4 - 1000 / 6,
    "For the 5 milliarcsecond star, try both 4 and 6. The smaller angle gives the larger distance.",
    "The bounds are 1,000/6 ≈ 166.7 pc and 1,000/4 = 250 pc. Their span is about 83.3 pc. For the nearer star the same angle error gives a span of only 1.25 pc. These bounds show sensitivity to angle error. A confidence interval would require a statistical model. Large parallax uncertainties make simple inversion unreliable.",
  ),
  luminosity: task(
    "Two stars have equal measured bolometric flux and negligible intervening absorption. Their parallaxes are 25 and 10 milliarcseconds. How many times as luminous is the star with the smaller parallax?",
    "",
    (25 / 10) ** 2,
    "The distance ratio is the inverse parallax ratio. Compare the areas of the two spheres through which the light spreads.",
    "The distances are 40 and 100 pc. Equal total flux means luminosity scales with squared distance, so the farther star is (100/40)² = 6.25 times as luminous. An independent distance, here supplied by parallax, lets us infer power from flux.",
  ),
  wien: task(
    "For a 5,000 K blackbody, the frequency-spectrum peak is ν = (5.879 × 10¹⁰ Hz/K) T. Using c ≈ 3 × 10⁸ m/s, convert this peak frequency to a wavelength in nanometres.",
    "nm",
    (3e8 / (5.879e10 * 5000)) * 1e9,
    "Find the peak frequency, divide c by it and convert metres to nanometres.",
    "The peak frequency is 2.9395 × 10¹⁴ Hz, corresponding to about 1,021 nm. The peak of the spectrum per unit wavelength is instead 2.898 × 10⁶/5,000 = 579.6 nm. Equal frequency bins cover unequal wavelength ranges. Converting the spectral density changes the peak’s location.",
  ),
  "stellar-radius": task(
    "A star at 6,000 K has radius 1 in solar-radius units. Another blackbody star emits the same total power at 4,000 K. What radius in the same units would it need?",
    "solar radii",
    (6000 / 4000) ** 2,
    "At fixed luminosity, radius squared times temperature to the fourth power is constant.",
    "The radius ratio is (6,000/4,000)² = 2.25. The cooler star needs 2.25 solar radii. On a temperature–luminosity plot both stars have the same vertical coordinate. In the conventional diagram, the cooler star lies farther to the right.",
  ),
  magnitudes: task(
    "Two unresolved stars have magnitudes 12 and 13 in the same band. What magnitude does their combined light have?",
    "mag",
    12 - 2.5 * Math.log10(1 + 10 ** (-1 / 2.5)),
    "Use the magnitude difference to express the second star’s flux as a fraction of the first. Add fluxes before converting back.",
    "The fainter star contributes 10^(−1/2.5) ≈ 0.398 times the brighter star’s flux. Together they give 1.398 times that flux. The combined magnitude is 12 − 2.5 log₁₀(1.398) ≈ 11.636. Adding magnitudes would give a much dimmer source.",
  ),
  transit: task(
    "A planet blocks 1% of its host star’s light. An unresolved neighbour contributes three times the host’s flux and stays constant. A fit ignores this extra light. By what percentage does it underestimate the planet radius, assuming the host radius is known?",
    "%",
    100 * (1 - Math.sqrt(1 / 4)),
    "Only one quarter of the recorded light comes from the host. The estimated radius follows the square root of depth.",
    "The measured depth is 1%/4 = 0.25%. For a uniform stellar disc the true radius ratio is 0.10. The diluted depth gives 0.05. The fit underestimates the radius by 50%. A measurement of the contaminating light would allow a correction.",
  ),
  redshift: task(
    "A line at rest wavelength 500 nm is observed at 525 nm. A second line has rest wavelength 400 nm. If both share the same redshift, what wavelength should the second line have?",
    "nm",
    400 * (525 / 500),
    "Find a wavelength ratio, then multiply the second rest wavelength by that ratio.",
    "The stretch factor is 525/500 = 1.05. The second line should appear at 400 × 1.05 = 420 nm. A fixed offset of +25 nm would instead put it at 425 nm. Several lines can help separate a common fractional shift from a calibration offset.",
  ),
  hubble: task(
    "A model uses H₀ = 70 km/s/Mpc. A galaxy at 10 Mpc has a line-of-sight velocity offset of +210 km/s from the expansion trend. How large is the offset as a percentage of its predicted recession speed?",
    "%",
    (100 * 210) / (70 * 10),
    "Compute the expected expansion speed before adding the local offset.",
    "The prediction is 70 × 10 = 700 km/s. The offset is 210/700 = 30%. At 100 Mpc the same offset would be 3%. Fixed velocity scatter therefore has a larger fractional effect on nearby points, even if the absolute scatter is the same.",
  ),
};
