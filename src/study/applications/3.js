import { application as task } from "../application.js";

export default {
  period: task(
    "A clean sinusoid crosses zero 160 times in a 0.20 s recording. Half the crossings rise and half fall. The recording starts and ends away from a crossing. Estimate the tone frequency.",
    "Hz",
    160 / 2 / 0.2,
    "Count just the upward crossings. A clean sine wave has one of them per cycle.",
    "There are 80 complete cycles in 0.20 s. The frequency is 80/0.20 = 400 Hz. Counting every crossing as a new cycle gives twice the frequency. In a noisy recording, small fluctuations near zero can add spurious crossings.",
  ),
  wavelength: task(
    "A sound renderer places a listener 8.5 m from a source. Assume sound travels at 340 m/s. How many samples of delay should the renderer add at 48 kHz?",
    "samples",
    (8.5 / 340) * 48000,
    "First find the travel time. A sample rate of 48 kHz means 48,000 samples each second.",
    "The travel time is 8.5/340 = 0.025 s. Multiplying by 48,000 gives 1,200 samples. A longer path increases delay. For a moving source, the delay can also fall between samples, so interpolation becomes useful.",
  ),
  phase: task(
    "Two microphones pick up equal amplitudes of the same 1 kHz sine wave. One channel lags by 0.40 ms. The mixer adds the two signals. What percentage of one microphone’s amplitude remains in the sum?",
    "%",
    200 * Math.abs(Math.cos((Math.PI * 1000 * 0.4) / 1000)),
    "Draw two equal arrows separated by the phase lag. Each projects onto the bisector with a factor cos(φ/2).",
    "The lag is 0.40 of one cycle, or 144°. The perpendicular projections cancel. Along the bisector the two contributions add to 2 cos 72° ≈ 0.618 times either original amplitude, or 61.8%. For lags between 120° and 240° modulo a full turn, the sum is quieter than one channel.",
  ),
  beats: task(
    "A reference oscillator stays at 220 Hz. A second oscillator is tuned down from 225 Hz to 221 Hz. Over the next 12 s, how many beat periods fit at the new setting?",
    "periods",
    12 * Math.abs(221 - 220),
    "Compare the number of extra cycles that the faster oscillator gains in each second.",
    "The initial beat rate is 5 Hz. At 221 Hz the relative phase gains one cycle per second. The 12 s interval holds 12 beat periods. If both frequencies were exactly 220 Hz, there would be no beating.",
  ),
  standing: task(
    "A string fixed at both ends is 1.2 m long. A simulation of its third harmonic should use at least 12 equal intervals per wavelength. How many sample points, including both ends, are needed?",
    "points",
    (3 * 12) / 2 + 1,
    "Three loops span one and a half wavelengths. A row of points has one more point than gaps.",
    "The third harmonic has two interior nodes at 0.4 m and 0.8 m. The wavelength is 0.8 m, so the string spans 1.5 wavelengths. That gives 1.5 × 12 = 18 intervals and 19 points. Sampling only at the four nodes would hide the entire vibration.",
  ),
  sampling: task(
    "A 1 kHz clock samples two unit-amplitude cosines at 300 Hz and 700 Hz. Both start at a crest. What is the difference between their readings at sample 7, counting the starting crest as sample 0?",
    "",
    0,
    "Write each phase in cycles. One frequency is the sample rate minus the other.",
    "At sample n the phases in cycles are 0.3n and n − 0.3n. A whole number of turns changes nothing and cosine is even. The arrays agree at every sample, so the difference at sample 7 is zero. A sine with the same starting phase would instead change sign.",
  ),
  doppler: task(
    "A vehicle travels at 30 m/s. At one emission instant its velocity makes a 60° angle with the direction from the vehicle to a fixed microphone. It emits 650 Hz. Use sound speed 340 m/s in still air. What frequency arrives from that instant?",
    "Hz",
    (650 * 340) / (340 - 30 * Math.cos(Math.PI / 3)),
    "Project the velocity onto the line toward the microphone at the time of emission.",
    "The approaching component is 30 cos 60° = 15 m/s. The received frequency is 650 × 340/(340 − 15) = 680 Hz. At closest approach the radial velocity vanishes. The corresponding sound reaches the listener after its travel time.",
  ),
  decibels: task(
    "A digital signal meter compares the RMS amplitudes of the same recording before and after a gain change. The amplitude doubles without clipping. How much does the displayed level rise?",
    "dB",
    20 * Math.log10(2),
    "At fixed impedance, doubling RMS amplitude multiplies power by four.",
    "For the same load the power ratio is 2² = 4. The level change is 10 log₁₀(4) ≈ 6.02 dB. An equivalent amplitude rule is 20 log₁₀(2). A further doubling adds the same number of decibels.",
  ),
};
