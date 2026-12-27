import { application as task } from "../application.js";

export default {
  "path-phase": task(
    "Two coherent rays differ in optical path by 150 nm at a vacuum wavelength of 600 nm. Their initial phases match and there are no reflection phase shifts. What is their phase difference in degrees?",
    "°",
    (360 * 150) / 600,
    "Divide the optical path difference by the vacuum wavelength to count cycles.",
    "The longer path adds 150/600 = 0.25 of a cycle, or 90°. To predict interference, a ray tracer needs phase information and amplitudes. Rays with the same optical paths but different starting phases can give different intensities.",
  ),
  interference: task(
    "A screen has bright fringes every 0.36 mm. For regularly spaced point samples, what pixel pitch in micrometres lies exactly at the spatial Nyquist boundary for this pattern?",
    "µm",
    (0.36 * 1000) / 2,
    "The boundary corresponds to two samples per period. Convert millimetres to micrometres.",
    "The boundary pitch is 0.36/2 = 0.18 mm, or 180 µm. For a sinusoid of unknown phase use a smaller pitch, giving more than two samples per fringe. Exactly two can miss the variation entirely if the samples fall at the mean intensity.",
  ),
  "single-slit": task(
    "A 50 µm slit is illuminated at 600 nm. In the small-angle far-field approximation, how wide is the central bright band between its first dark minima on a screen 1.5 m away?",
    "mm",
    ((2 * 1.5 * 600e-9) / 50e-6) * 1e3,
    "Each minimum lies roughly Lλ/a from the centre. The two minima lie on opposite sides.",
    "The first dark angle is about 600 nm/50 µm = 0.012 rad. One minimum is 1.5 × 0.012 = 0.018 m from the centre. The full width is twice this distance, 36 mm.",
  ),
  grating: task(
    "A grating with 800 lines per millimetre receives light at 650 nm at normal incidence. Find the largest positive diffraction order with a real propagation angle.",
    "",
    Math.floor(1 / (800 * 650e-6)),
    "Find the spacing between grooves and compare it with an integer multiple of the wavelength.",
    "The groove spacing is 1/800 mm = 1,250 nm. First order requires sin θ = 650/1,250 = 0.52. Second order would require 1.04, which is impossible for a real angle. The largest positive order is one.",
  ),
  rayleigh: task(
    "Two incoherent stars are separated by the ideal Rayleigh angle. The faint star has one tenth the flux of the bright one. At the faint star’s centre, what percentage of the bright star’s peak intensity does the combined image reach?",
    "%",
    100 * 0.1,
    "The bright star’s first minimum coincides with the faint star’s maximum. The two intensity profiles add.",
    "At that position the ideal bright profile is zero and the faint profile reaches its peak, 10% of the bright peak. The faint source is harder to spot against the nearby rings and noise. The Rayleigh separation alone cannot guarantee detection for unequal brightness.",
  ),
  aperture: task(
    "A camera at f/5.6 records 500 nm light through an ideal circular aperture. The pixel pitch changes from 4 µm to 2 µm. How many of the smaller pixel pitches span the diameter to the first dark ring?",
    "pixels",
    (2.44 * 0.5 * 5.6) / 2,
    "Convert wavelength into micrometres. Divide the ideal diameter by the new pitch.",
    "The optical diameter is 2.44 × 0.50 × 5.6 ≈ 6.832 µm. That spans 1.708 old pixel pitches or 3.416 new ones. Smaller pixels sample the same optical spot more finely while its physical diameter stays fixed.",
  ),
  "spatial-sampling": task(
    "A camera row samples 160 pixels per millimetre. An angled line pattern has a horizontal frequency component of 154 cycles/mm. What coarse horizontal frequency can the unfiltered image show?",
    "cycles/mm",
    160 - 154,
    "Find the distance to the nearest multiple of the horizontal sampling rate.",
    "The sampled pattern can look like 160 − 154 = 6 cycles/mm. A low-pass optical filter that suppresses frequencies above 80 cycles/mm before sampling reduces this moiré pattern. Filtering after sampling can also remove genuine detail at 6 cycles/mm.",
  ),
  "shot-noise": task(
    "An imager collects 400 photoelectrons in a 20 ms exposure. Under a steady shot-noise-only model, how much extra exposure time would double the signal-to-noise ratio?",
    "ms",
    20 * (2 ** 2 - 1),
    "The ratio scales as the square root of the mean count. At fixed arrival rate the count scales linearly with exposure time.",
    "The initial ratio is √400 = 20. Reaching 40 needs a mean count of 1,600, taking 80 ms. The extra time is 60 ms. A source moving at constant image speed would also smear across four times the distance.",
  ),
};
