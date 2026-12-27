import { application as task } from "../application.js";

export default {
  current: task(
    "A battery monitor reports 60, 40, 20 and 10 mA at 0, 1, 2 and 3 seconds. Assume current varies linearly between readings. How much charge leaves the battery in those three seconds?",
    "mC",
    (60 + 40) / 2 + (40 + 20) / 2 + (20 + 10) / 2,
    "Average the two endpoints of each one-second interval. One milliampere for one second delivers a millicoulomb.",
    "The three interval means are 50, 30 and 15 mA. Each interval lasts one second, so the total is 95 mC. Adding all four samples as if they each covered one second would count too much time.",
  ),
  voltage: task(
    "A sensor output is 1.80 V above its local ground. That ground sits 0.15 V above the receiver’s ground. What voltage does the receiver measure between the signal wire and its own ground?",
    "V",
    1.8 + 0.15,
    "Draw both ground potentials on one vertical scale. Add the two successive potential rises.",
    "The signal is 0.15 + 1.80 = 1.95 V above the receiver’s reference. A single-ended input includes the extra 0.15 V. Measuring the difference between the signal and sensor ground would recover 1.80 V if both are in the input’s allowed range.",
  ),
  ohm: task(
    "A simulator gives current readings of 1.0, 2.0 and 2.8 mA at 1, 2 and 3 V. Use the first two readings to predict the third with a straight line through zero. How far below that prediction is the measured current?",
    "mA",
    3 - 2.8,
    "Estimate conductance in milliamperes per volt. Compare the measured current with the extrapolated line.",
    "The first two readings imply 1 mA/V, equivalent to 1 kΩ. At 3 V the line predicts 3.0 mA, an excess of 0.2 mA. Repeat the sweep to distinguish reproducible curvature from random noise. A perfect fit to two points alone gives little evidence of linearity.",
  ),
  network: task(
    "An ideal 6 V supply drives 3 Ω and 6 Ω branches in parallel. A solver adds a 12 Ω branch across the same nodes. Find the total current after that change.",
    "A",
    6 * (1 / 3 + 1 / 6 + 1 / 12),
    "Sum all three conductances and multiply by the common potential difference.",
    "The node equation is I = 6(1/3 + 1/6 + 1/12). The three currents are 2, 1 and 0.5 A. Together they draw 3.5 A. Adding a branch contributes a single conductance term to the sum.",
  ),
  capacitor: task(
    "A sample-and-hold capacitor initially stores a voltage. A constant leakage current of 25 nA flows for 4 ms. How much smaller is the voltage drop with a 100 nF capacitor than with a 20 nF capacitor?",
    "mV",
    25e-9 * 4e-3 * (1 / 20e-9 - 1 / 100e-9) * 1e3,
    "Calculate the leaked charge once. Apply that same charge loss to each capacitance.",
    "The lost charge is 25 nA × 4 ms = 100 pC. With 20 nF the drop is 5 mV. With 100 nF it is 1 mV, saving 4 mV. The larger capacitor holds its voltage better but can require more time to charge through a fixed resistance.",
  ),
  rc: task(
    "Two ideal RC circuits start discharged and have the same 10 ms time constant. Their step voltages are 5.0 V and 3.3 V. A comparator changes state at 2.0 V. How much later does the 3.3 V circuit cross the threshold?",
    "ms",
    10 * Math.log((1 - 2 / 5) / (1 - 2 / 3.3)),
    "At the threshold the remaining fraction is 1 − 2/Vs. Use t = −τ ln(remaining fraction).",
    "The threshold is 40% of the first step and about 61% of the second. The crossing times are 5.11 ms and 9.32 ms, a difference of about 4.21 ms. Equal time constants give equal fractional rises. A fixed voltage threshold corresponds to different fractions.",
  ),
  divider: task(
    "A joystick divides 5 V with 20 kΩ above its wiper and 30 kΩ below. An input resistance of 60 kΩ connects the wiper to ground. How much does this load reduce the output voltage?",
    "V",
    (5 * 30) / (20 + 30) - (5 * 20) / (20 + 20),
    "Replace the lower resistance by its parallel combination with the input.",
    "With an ideal meter the reading is 5 × 30/50 = 3 V. The 30 kΩ and 60 kΩ paths combine to 20 kΩ. This leaves equal upper and lower resistances, giving 2.5 V. The loaded reading drops by 0.5 V.",
  ),
  joule: task(
    "Two idealised links deliver 60 W to a load at 12 V or 24 V. Each cable has 0.2 Ω total resistance. The quoted voltages are at the load. How much less power heats the cable at 24 V?",
    "W",
    0.2 * ((60 / 12) ** 2 - (60 / 24) ** 2),
    "The load current is delivered power divided by its terminal voltage. Square each current before comparing losses.",
    "The currents are 5 A and 2.5 A. The cable losses are 5² × 0.2 = 5 W and 2.5² × 0.2 = 1.25 W. The higher voltage saves 3.75 W of cable heating. Conversion losses elsewhere in a real system could alter the overall saving.",
  ),
};
