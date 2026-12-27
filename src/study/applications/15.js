import { application as task } from "../application.js";

export default {
  digitisation: task(
    "A recording contains 750 samples at 12 kHz, with sample zero stamped at time zero. What timestamp in milliseconds belongs to the last sample?",
    "ms",
    749 / 12,
    "The last sample has index 749. There are 12 sampling intervals per millisecond.",
    "The final index gives 749/12 ≈ 62.417 ms. The nominal duration is 750/12 = 62.5 ms. There are 749 gaps inside the block and one more before the next block begins.",
  ),
  quantisation: task(
    "A slowly varying input is uniformly distributed within each 4 mV bin. The decoder reports the bin’s lower edge. Find the mean error in millivolts, defined as reported voltage minus true voltage.",
    "mV",
    -4 / 2,
    "The average input is half a bin above the lower edge. Keep the sign of the requested error.",
    "A lower-edge reading is low by 0 to 4 mV. Its mean signed error is −2 mV. Reporting the centre moves the error interval to −2 to +2 mV and centres the error at zero for this distribution.",
  ),
  rms: task(
    "A short audio buffer samples a sine wave of peak amplitude 1 at phases 0°, 15° and 30°. Estimate the RMS amplitude from these three equally weighted samples.",
    "",
    Math.sqrt((0 + Math.sin(Math.PI / 12) ** 2 + 0.5 ** 2) / 3),
    "Square all three values and average them before taking the root.",
    "The sample amplitudes are 0, about 0.2588 and 0.5. Their mean square is about 0.10566, giving RMS ≈ 0.325. A full cycle gives 1/√2 ≈ 0.707 in the continuous model. A short buffer near a crest would give a much larger estimate than this one.",
  ),
  harmonics: task(
    "A square wave alternates between −1 and +1. Approximate it with just the first and third harmonics, s(φ) = (4/π)(sin φ + sin(3φ)/3). How far above +1 is the result at φ = 45°?",
    "",
    (4 / Math.PI) * (Math.sin(Math.PI / 4) + Math.sin((3 * Math.PI) / 4) / 3) -
      1,
    "The two sines at 45° and 135° have the same value. Subtract the target level after adding them.",
    "Both sines are √2/2, so the sum is 8√2/(3π) ≈ 1.2004. The overshoot is about 0.2004. Additional odd harmonics sharpen the transition. The region of overshoot near a jump narrows, but its peak does not shrink to zero.",
  ),
  bins: task(
    "A 5 kHz logger records 500 values and appends 1,500 zeros. What is the frequency spacing of the 2,000-point transform?",
    "Hz",
    5000 / 2000,
    "Use the transform length for grid spacing and only the measured samples for observation time.",
    "The original grid spacing is 5,000/500 = 10 Hz. Padding gives 5,000/2,000 = 2.5 Hz. The observation still lasts 0.1 s. The extra grid points give a finer view of the existing spectrum without measuring a single new cycle.",
  ),
  leakage: task(
    "A logger samples a steady 50 Hz sine wave at 1,000 samples/s. Its first record contains 100 samples and its next contains 101. By how much does the cycle count increase?",
    "cycles",
    50 / 1000,
    "One extra sample adds one sample interval to the nominal duration.",
    "The first block holds 5 cycles. The second holds 5.05 cycles, an increase of 0.05. Only the first lines up exactly with a bin. With a rectangular window, the second has a slightly lower normalised peak and some energy in neighbouring bins.",
  ),
  "low-pass": task(
    "A filter passes 71% of a sinusoid’s input voltage amplitude. Across equal resistances, what percentage of the original power corresponds to that output amplitude?",
    "%",
    100 * 0.71 ** 2,
    "Convert the percentage to a ratio. For a fixed resistance power depends on voltage squared.",
    "The power fraction is 0.71² = 0.5041, or 50.41%. At the exact RC cutoff, amplitude is 1/√2 of the low-frequency value and the squared ratio is exactly one half. The small difference comes from rounding the amplitude.",
  ),
  "moving-average": task(
    "A unit step first appears at sample 0. A causal five-sample average includes the current and previous four samples. Its group delay is two samples. What is its output at sample 2?",
    "",
    3 / 5,
    "At sample 2, count how many of the five input values are already one.",
    "The window contains two zeros and three ones, so its output is 3/5 = 0.6. A step delayed by two samples would jump straight to one at sample 2. Shifting the smoothed record in time does not remove its gradual rise.",
  ),
};
