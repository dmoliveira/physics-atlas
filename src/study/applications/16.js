import { application as task } from "../application.js";

export default {
  drift: task(
    "A signal travels down a 2 m cable at 2 × 10⁸ m/s. The electron drift speed is 0.2 mm/s. By what factor does the electron’s drift time over that length exceed the signal’s travel time?",
    "",
    2e8 / 0.0002,
    "Both travel times are distance divided by speed. Their ratio depends only on the two speeds.",
    "The signal takes 10 ns. Drifting 2 m at 0.0002 m/s would take 10,000 s. The ratio is 10¹². Charge carriers are present throughout the lead, so the circuit can respond to the propagating electromagnetic disturbance long before one carrier covers the full distance.",
  ),
  resistivity: task(
    "A sensor’s two identical copper traces are 80 mm long and 0.20 mm wide with a thickness of 35 µm. Use ρ = 1.7 × 10⁻⁸ Ω·m. Find the total series resistance of the outward and return paths.",
    "Ω",
    (1.7e-8 * 2 * 0.08) / (0.2e-3 * 35e-6),
    "Convert width and thickness separately to metres. Multiply them to find the conducting area.",
    "Each cross-section is 0.00020 × 0.000035 = 7 × 10⁻⁹ m². Charge travels through 0.16 m of conductor in the complete path. The resistance is about 0.389 Ω. A calculation for just the supply trace would miss half the drop.",
  ),
  "band-gap": task(
    "An ideal direct-gap detector has a gap of 1.4 eV. A new source emits at 950 nm. Use hc ≈ 1,240 eV·nm. By how much does that wavelength exceed the detector’s long-wavelength limit?",
    "nm",
    950 - 1240 / 1.4,
    "The longest wavelength with enough photon energy is hc divided by the gap.",
    "The threshold is 1,240/1.4 ≈ 885.7 nm. The new source is about 64.3 nm beyond it. A 950 nm photon carries only about 1.305 eV. A lower-gap material could allow single-photon detection at that wavelength.",
  ),
  diodes: task(
    "An idealised diode with saturation current 1 nA and thermal voltage 25 mV has ideality factor one. A 100 Ω series resistor carries 1 mA through the diode. Find the total applied voltage in millivolts.",
    "mV",
    25 * Math.log1p(1e-3 / 1e-9) + 100,
    "Invert the diode equation to get the junction voltage, then add the resistor drop.",
    "The junction requires 25 ln(1 + 10⁶) ≈ 345.4 mV. The resistor adds 0.001 × 100 V = 100 mV. The source needs about 445.4 mV. As current grows, this extra linear voltage drop bends the plot of log current against applied voltage.",
  ),
  photodiode: task(
    "A covered detector reports 0.16, 0.20 and 0.24 µA. With light it reads 4.20 µA. Use the mean dark reading and a responsivity of 0.5 A/W to estimate optical power.",
    "µW",
    (4.2 - (0.16 + 0.2 + 0.24) / 3) / 0.5,
    "Average the covered readings. Subtract that current before dividing by responsivity.",
    "The dark mean is 0.20 µA. The net photocurrent is 4.00 µA. At 0.5 A/W this corresponds to 8.00 µW. Averaging reduces the effect of independent fluctuations, but a temperature change can shift the dark baseline between measurements.",
  ),
  bridge: task(
    "An ideal 4 V bridge has a reference at 2 V. Its sensing divider starts with two 1,000 Ω arms. Both drift up by 2% with temperature, and strain adds another 10 Ω to the lower one. Find the final sensing voltage minus the reference.",
    "mV",
    1000 * ((4 * 1030) / (1020 + 1030) - 2),
    "After the common drift both arms are 1,020 Ω. Only the lower arm changes further.",
    "Equal drift leaves the ratio at one half. With strain, the midpoint becomes 4 × 1,030/2,050 ≈ 2.00976 V. The difference is about +9.76 mV. A matched temperature change cancels at balance, whereas the unequal strain change shifts the output.",
  ),
  amplifier: task(
    "A non-inverting amplifier has gain 5 in its linear range. Its output cannot exceed 3.2 V. An input ramps up to 0.90 V. At what positive input voltage does the ideal straight-line model first meet the output limit?",
    "V",
    3.2 / 5,
    "Divide the limit by the linear gain to find the boundary.",
    "The linear prediction reaches 3.2 V at 3.2/5 = 0.64 V. The unclipped prediction at 0.90 V would be 4.5 V. The limited model holds the output at 3.2 V, so that reading alone cannot distinguish 0.64 V from larger inputs.",
  ),
  switching: task(
    "A logic circuit spends 80 mW on charging and discharging nodes. At fixed cycling rate, compare a 10% voltage reduction with a 10% capacitance reduction. How much more power does the voltage change save?",
    "mW",
    80 * (0.9 - 0.9 ** 2),
    "Voltage is squared in the energy per cycle. Capacitance enters once.",
    "The voltage change leaves 80 × 0.9² = 64.8 mW. The capacitance change leaves 80 × 0.9 = 72 mW. The voltage change saves 7.2 mW more. This comparison assumes unchanged activity and ignores leakage and changes in circuit speed.",
  ),
};
