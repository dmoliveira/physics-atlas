import { application as task } from "../application.js";

const turn = (92 * Math.PI) / 180;
const gap = Math.hypot(
  3 * (1 + Math.cos(turn) + Math.cos(2 * turn) + Math.cos(3 * turn)),
  3 * (Math.sin(turn) + Math.sin(2 * turn) + Math.sin(3 * turn)),
);

export default {
  encoders: task(
    "A motor encoder produces 400 counts per motor revolution. A 5-to-1 reduction requires five motor turns per wheel turn. With no slip, how far does a wheel of radius 8 cm travel when the motor records 3,000 counts?",
    "cm",
    (3000 / (400 * 5)) * 2 * Math.PI * 8,
    "Find the number of motor turns, then divide by the reduction ratio.",
    "The motor turns 3,000/400 = 7.5 times. The wheel turns 7.5/5 = 1.5 times. Travel is 1.5 × 2π × 8 ≈ 75.40 cm. Treating motor counts as wheel counts would overestimate distance fivefold.",
  ),
  drive: task(
    "A robot’s left wheel rolls backward at 0.3 m/s and its right wheel rolls forward at 0.3 m/s. Wheel spacing is 0.4 m. After one second, what is the heading change in radians, positive for a left turn?",
    "rad",
    (0.3 - -0.3) / 0.4,
    "The wheel velocities have opposite signs. Subtract the signed left velocity from the right.",
    "The turn rate is (0.3 − (−0.3))/0.4 = +1.5 rad/s. In one second the heading changes by +1.5 rad. The average forward speed is zero, so the centre of rotation is the axle midpoint. That point stays in place.",
  ),
  pose: task(
    "A rover follows four straight 3 m legs. It turns left by 92° between legs instead of 90°. Starting east, how far is it from its starting point after the fourth leg?",
    "m",
    gap,
    "Use headings 0°, 92°, 184° and 276°. Add the four x components and the four y components separately.",
    "The four displacements leave about 0.216 m east and 0.195 m south. Their resultant length is about 0.291 m. The turn error accumulates. A constant offset added to all four correct headings would rotate a closed square and leave no gap.",
  ),
  arm: task(
    "Two links of lengths 0.4 m and 0.3 m initially point along positive x. A controller asks the straight arm to reach (0.70, 0.07) m. How far outside the reachable circle is this target?",
    "mm",
    1000 * (Math.hypot(0.7, 0.07) - 0.7),
    "Compare the target’s distance from the base with the sum of the link lengths.",
    "The longest reach is 0.70 m. The target lies √(0.70² + 0.07²) ≈ 0.70349 m from the base, about 3.49 mm too far. A sideways change at full reach needs a small inward adjustment as well. Near this straight configuration the two joint motions give nearly parallel tip velocities.",
  ),
  feedback: task(
    "A robot is 0.5 m short of a target. Its controller uses gain 2 s⁻¹ but subtracts target from position, and holds the resulting velocity for 0.1 s. What is the new signed error, defined as target minus position?",
    "m",
    0.5 + 0.5 * 2 * 0.1,
    "The incorrect command moves the robot away from the target. Find the signed motion before updating the error.",
    "The controller commands −1 m/s, so position falls by 0.1 m. The error increases to +0.6 m. Correct subtraction would command +1 m/s and reduce the error to +0.4 m. A log of command and error reveals the reversed sign.",
  ),
  integral: task(
    "A test fixture holds position error at +0.4 m for three seconds. The commanded speed is already at its positive limit. An ordinary accumulator and a second one that pauses during this saturation both start at zero. How much larger is the ordinary sum?",
    "m·s",
    0.4 * 3,
    "Compare the accumulated area under the constant error with zero accumulation for the paused controller.",
    "The ordinary controller stores 0.4 × 3 = 1.2 m·s. The paused controller stores zero. Continued integration can keep commanding maximum drive after the error starts falling. Pausing only when the error pushes farther into saturation lets the accumulator unwind when the sign changes.",
  ),
  derivative: task(
    "An encoder samples position every 20 ms. Independent noise has standard deviation 1 mm per reading. A moving average uses the latest four samples. Estimate the standard deviation of velocity noise when you difference consecutive averages and divide by the sample interval.",
    "m/s",
    (Math.SQRT2 * 0.001) / (4 * 0.02),
    "Three samples appear in both averages and cancel. The difference uses the newest and oldest readings, each divided by four.",
    "The unsmoothed difference has uncertainty √2 × 0.001/0.020 ≈ 0.0707 m/s. With the average, the shared samples cancel, leaving √2 × 0.001/(4 × 0.020) ≈ 0.0177 m/s. The four-sample smoother adds 30 ms of delay to the raw difference.",
  ),
  "loop-stability": task(
    "A controller holds its velocity command for 0.2 s. Its gain is chosen to eliminate a 0.6 m position error in one ideal step. A speed limit of 1.5 m/s clips the command. What positive error remains after the step?",
    "m",
    0.6 - 1.5 * 0.2,
    "The one-step gain is the reciprocal of the interval. Compare the requested speed to the available speed.",
    "The ideal gain is 5 s⁻¹, requesting 3 m/s. The speed limit allows just 1.5 × 0.2 = 0.3 m of motion, leaving 0.3 m error. A motor that takes time to reach its commanded speed can also leave a residual error.",
  ),
};
