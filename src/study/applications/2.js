import { application as task } from "../application.js";

export default {
  work: task(
    "A game engine applies a constant force (12, −4) N for one step. The object moves (0.3, 0.2) m. How much work does this force do during that step?",
    "J",
    12 * 0.3 - 4 * 0.2,
    "Multiply matching components. Keep the sign of the vertical force.",
    "The horizontal component adds 12 × 0.3 = 3.6 J. The vertical component removes 4 × 0.2 = 0.8 J. Their dot product gives 2.8 J. For a changing force, sum the work over shorter steps to approximate the integral along the path.",
  ),
  kinetic: task(
    "A 12 kg delivery robot brakes with a constant 24 N opposing force. Compare stops from 2 m/s and 5 m/s on a level track. How much farther does the faster run travel before stopping?",
    "m",
    (0.5 * 12 * (5 ** 2 - 2 ** 2)) / 24,
    "Braking work removes all the kinetic energy. Use the same force in both runs.",
    "The two initial kinetic energies are 24 J and 150 J. Dividing each by 24 N gives stopping distances of 1 m and 6.25 m. The additional distance is 5.25 m. This model assumes immediate braking and neglects drag.",
  ),
  potential: task(
    "A lift raises a 16 kg instrument by 3 m at steady speed. The motor and transmission deliver 75% of battery energy to the load. Use g = 9.81 m/s². How much energy leaves the battery?",
    "J",
    (16 * 9.81 * 3) / 0.75,
    "The energy gained by the load is the useful fraction of the input. Work backwards from that fraction.",
    "The load gains 16 × 9.81 × 3 = 470.88 J. This is the minimum input for an ideal lossless lift. At 75% efficiency, the battery supplies 470.88/0.75 = 627.84 J. The rest goes to other transfers such as resistive heating and friction.",
  ),
  power: task(
    "A processor uses 12 W for 8 s to finish a job. A faster setting uses three times the power for half the time. How much extra energy does the faster setting spend per job?",
    "J",
    12 * 8 * (3 / 2 - 1),
    "Compare power multiplied by time for the two jobs.",
    "The original task uses 12 × 8 = 96 J. The faster setting uses 36 × 4 = 144 J. Its extra 48 J is a 50% increase. Saving time only saves energy if the power increase is small enough.",
  ),
  spring: task(
    "A simulated 0.5 kg mass is released from rest at a 0.2 m stretch on an ideal 50 N/m spring. At its first crossing of equilibrium the program reports 2.2 m/s. By how much has total mechanical energy increased?",
    "J",
    0.5 * 0.5 * 2.2 ** 2 - 0.5 * 50 * 0.2 ** 2,
    "At release all the energy is elastic. At equilibrium all of it is kinetic.",
    "The initial energy is ½ × 50 × 0.2² = 1 J. At the crossing the reported kinetic energy is ½ × 0.5 × 2.2² = 1.21 J. The extra 0.21 J has no physical source in this model. Check the integration method and the size of the time step.",
  ),
  collision: task(
    "A 2 kg cart moving right at 3 m/s hits a 3 kg cart moving left at 2 m/s. They latch on a level track with negligible outside impulse. How much translational kinetic energy is converted to other forms?",
    "J",
    0.5 * 2 * 3 ** 2 + 0.5 * 3 * 2 ** 2,
    "Add signed momenta first. Use the resulting common velocity to calculate the final kinetic energy.",
    "The incoming momenta are +6 and −6 kg·m/s. They cancel, so the pair stops. The incoming energies add to 9 + 6 = 15 J. All 15 J changes form, for example into internal energy and sound. Momentum cancellation leaves the energy sum positive.",
  ),
  impulse: task(
    "A force sensor reads 0, 120, 80 and 0 N at times 0, 4, 8 and 12 ms. Estimate the impulse by joining consecutive readings with straight segments.",
    "N·s",
    0.004 * (0.5 * 120 + 0.5 * (120 + 80) + 0.5 * 80),
    "Use a trapezoid on each interval. Convert its width from milliseconds to seconds.",
    "The three average forces are 60, 100 and 40 N. Multiplying their sum by 0.004 s gives 0.8 N·s. A left-endpoint rectangle also totals 0.8 N·s here because the two endpoint readings coincide. The two methods can disagree on a partial pulse.",
  ),
  restitution: task(
    "A video shows successive peaks at 1.60 m, 1.00 m and 0.64 m above contact. Ignore drag. How much does the second estimate of restitution exceed the first?",
    "",
    Math.sqrt(0.64 / 1) - Math.sqrt(1 / 1.6),
    "Take the square root of each consecutive height ratio. Compare the two speed ratios.",
    "The first estimate is √(1/1.60) ≈ 0.7906. The second is √(0.64/1) = 0.8000, about 0.00943 higher. A single coefficient of 0.8 gives a close fit. Compare the difference with the uncertainty in reading the peaks before inferring a change in the surface.",
  ),
};
