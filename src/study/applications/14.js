import { application as task } from "../application.js";

export default {
  restoring: task(
    "A mass of 0.5 kg sits 4 cm to the right of a spring’s fixed equilibrium. Its stiffness is 25 N/m. A sign error makes the program use F = +kx. What signed acceleration does it predict at release?",
    "m/s²",
    (25 * 0.04) / 0.5,
    "Multiply the displacement in metres by the stiffness, retaining the sign used in the program.",
    "The code applies +1 N and gives +2 m/s². The correct force is −1 N. With the wrong sign, movement away from equilibrium increases the outward force. Even a tiny initial displacement grows in an otherwise free model.",
  ),
  "natural-frequency": task(
    "A 2 kg camera on a spring of stiffness 180 N/m has the desired natural frequency. The new camera has mass 3.5 kg. What stiffness preserves the frequency?",
    "N/m",
    (180 * 3.5) / 2,
    "Keep the stiffness-to-mass ratio constant.",
    "The original ratio is 180/2 = 90 s⁻². A 3.5 kg camera needs 90 × 3.5 = 315 N/m. Both suspensions have angular frequency √90 ≈ 9.49 rad/s. Increasing stiffness in proportion to mass preserves that frequency.",
  ),
  shm: task(
    "A point starts at (6, 0) cm and follows a circle centred at the origin. It turns 150° counterclockwise. What is the signed displacement of its shadow on the y axis?",
    "cm",
    6 * Math.sin((150 * Math.PI) / 180),
    "The y coordinate uses sine when the angle is measured from positive x.",
    "At 150° the y coordinate is 6 sin 150° = 3 cm. The x coordinate is 6 cos 150° ≈ −5.20 cm. Both projections are harmonic. The y shadow reaches its positive peak a quarter of a cycle after the x shadow.",
  ),
  pendulum: task(
    "A pendulum’s small-angle period is 2.00 s. Compare ten full cycles starting at 5° and at 40°. Estimate how much longer the wider swing takes using T ≈ T₀(1 + θ²/16), with peak angle θ in radians.",
    "s",
    (10 * 2 * (((40 * Math.PI) / 180) ** 2 - ((5 * Math.PI) / 180) ** 2)) / 16,
    "Convert both angles to radians. Subtract their period corrections and multiply by ten.",
    "The angles are about 0.0873 and 0.698 radians. The first correction predicts ten-cycle times of 20.010 s and 20.609 s. The difference is about 0.600 s. The small-angle model alone gives both as 20 s. Higher powers of θ matter more at 40°.",
  ),
  damping: task(
    "A displacement sensor resolves peaks to within about 0.2 mm. The first positive peak measures 12 mm and a late one measures 0.8 mm. Express the absolute reading uncertainty as a percentage of that late peak.",
    "%",
    (100 * 0.2) / 0.8,
    "Compare the absolute uncertainty with the signal at each peak.",
    "The late peak has about 0.2/0.8 × 100 = 25% relative uncertainty. For the first peak it is only about 1.7%. Fit several well-resolved peaks and compare the residuals. A very small peak can change a logarithmic decay estimate substantially.",
  ),
  "critical-damping": task(
    "A camera mount has mass 0.5 kg and stiffness 32 N/m. Two dampers give damping ratios 0.9 and 1.1. How much larger is the second damping coefficient?",
    "kg/s",
    (1.1 - 0.9) * 2 * Math.sqrt(0.5 * 32),
    "Find critical damping, then multiply by each ratio.",
    "Critical damping is 2√(0.5 × 32) = 8 kg/s. The two coefficients are 7.2 and 8.8 kg/s, a difference of 1.6 kg/s. After a release from rest the first can overshoot, whereas the second has a slower nonoscillatory tail. To compare settling times, specify an acceptable error band.",
  ),
  resonance: task(
    "A lightly damped 2 kg mount has viscous damping 0.4 kg/s. The motor spends only 2 s near resonance. Find the amplitude decay time of the free motion, the time for its envelope to fall by a factor of e.",
    "s",
    (2 * 2) / 0.4,
    "The free envelope is proportional to exp(−bt/(2m)). Find the time when the exponent equals −1.",
    "The decay time is 2m/b = 4/0.4 = 10 s. Two seconds is only one fifth of that time. The transient response can still matter when the motor leaves the band, so a steady-state curve alone can substantially overestimate the peak during a rapid sweep.",
  ),
  modes: task(
    "Two identical coupled carts start from rest. The first begins 8 cm right of equilibrium and the second begins at equilibrium. What is the initial displacement of the second cart’s contribution from the opposite-phase mode alone?",
    "cm",
    -8 / 2,
    "Write the displacement pair as (a, a) + (b, −b). The second components must cancel.",
    "The equations a + b = 8 and a − b = 0 give a = b = 4 cm. The two mode contributions are (4, 4) and (4, −4) cm. The second cart receives −4 cm from the opposite-phase mode. The two frequencies differ, so cancellation usually ends as the carts begin to move.",
  ),
};
