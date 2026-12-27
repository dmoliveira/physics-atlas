import { application as task } from "../application.js";
export default {
  phasor: task(
    "A digital oscillator generates two 3 V peak cosines of equal frequency. Their phases are +60° and −60°. Find the peak amplitude of their sum.",
    "V",
    2 * 3 * Math.cos(Math.PI / 3),
    "Add the horizontal and vertical components of the two phasors separately.",
    "Each arrow has a horizontal component of 3 cos 60° = 1.5 V. The vertical components cancel. The resulting arrow has length 3 V and phase zero, so the summed signal has a 3 V peak. Adding amplitudes directly would apply to equal phases.",
  ),
  "phase-lag": task(
    "Two 10 kHz channels show a phase lag of 72°. An independent clock says the delay lies between 100 and 200 µs. What is the actual delay?",
    "µs",
    (1 + 72 / 360) * 100,
    "One cycle at this frequency lasts 100 µs. Find the fractional cycle and use the clock to choose the correct whole-cycle count.",
    "The fractional delay is 72/360 × 100 = 20 µs. Delays of 20, 120 and 220 µs would show the same phase. The independent clock selects 120 µs. Phase measurements alone determine delay only modulo one period.",
  ),
  "inductive-reactance": task(
    "A 25 mH ideal coil carries 0.20 A RMS. The drive increases from 100 to 400 Hz at fixed current. How much additional RMS voltage does the driver need across the coil?",
    "V",
    2 * Math.PI * 300 * 0.025 * 0.2,
    "Subtract the two inductive reactances before multiplying by the current.",
    "The change in reactance is 2π × 0.025 × (400 − 100) ≈ 47.12 Ω. Multiplying by 0.20 A gives 9.42 V. The voltage rises from about 3.14 to 12.57 V. A real driver can run out of voltage headroom.",
  ),
  "capacitive-reactance": task(
    "An ideal coupling capacitor has reactance 10 Ω at 1 kHz. A test signal drops to 80 Hz. What is the new reactance magnitude?",
    "Ω",
    (10 * 1000) / 80,
    "For fixed capacitance, the product of frequency and reactance is constant.",
    "The frequency is 1000/80 = 12.5 times smaller. The reactance is therefore 12.5 times larger, giving 125 Ω. A series capacitor can strongly attenuate the slower signal when this value is large compared with the load resistance.",
  ),
  impedance: task(
    "A series load has 12 Ω resistance, 10 Ω inductive reactance and 26 Ω capacitive reactance. A 5 V RMS source drives it. Find the RMS current in milliamperes.",
    "mA",
    5000 / Math.hypot(12, 10 - 26),
    "First subtract the capacitive reactance from the inductive one. Use the magnitude of the resulting complex impedance.",
    "The net reactance is −16 Ω. The impedance magnitude is √(12² + 16²) = 20 Ω. Current is 5/20 = 0.25 A, or 250 mA. The negative reactance tells you the current leads the source voltage.",
  ),
  "series-resonance": task(
    "A 10 mH inductor is part of a series resonator with positive resistance. What capacitance tunes its peak current to 1 kHz? Give the answer in microfarads.",
    "µF",
    1e6 / ((2 * Math.PI * 1000) ** 2 * 0.01),
    "Solve ω²LC = 1 for the capacitance. Use an angular frequency in radians per second.",
    "With ω = 2π × 1000 rad/s and L = 0.010 H, the required capacitance is 1/(ω²L) ≈ 2.533 × 10⁻⁶ F, or 2.53 µF. At this frequency the equal and opposite reactive voltage drops cancel.",
  ),
  "power-factor": task(
    "A load consumes 240 W at 120 V RMS and power factor 0.6. A correction circuit raises the power factor to 1 at the same voltage and real power. By what percentage does the supply current fall?",
    "%",
    100 * (1 - 0.6),
    "Find both currents using I = P/(V × PF). Use the original current as the percentage reference.",
    "The original current is 240/(120 × 0.6) = 3.33 A. The corrected current is 2 A. The reduction is 1 − 2/3.33 ≈ 0.40, or 40%. The load delivers the same real power with less current in the supply wires.",
  ),
  "ac-power": task(
    "A sinusoidal supply delivers 60 W at 24 V RMS to a load with power factor 0.5. The two supply wires together have 0.20 Ω resistance. Estimate their heating power using 24 V at the load.",
    "W",
    (60 / (24 * 0.5)) ** 2 * 0.2,
    "Use the load’s power factor to find the RMS current. The wires dissipate I²R.",
    "The load draws 60/(24 × 0.5) = 5 A RMS. The wires dissipate 5² × 0.20 = 5 W. At unity power factor the same load power would require 2.5 A and produce just 1.25 W of wire heating.",
  ),
};
