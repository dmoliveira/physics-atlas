import { application as task } from "../application.js";

const beta = 0.999999;
const gamma = 1 / Math.sqrt((1 - beta) * (1 + beta));
const slow = 1e-8;
const slowGamma = 1 / Math.sqrt(1 - slow ** 2);

export default {
  "light-time": task(
    "A lidar rounds round-trip time to the nearest nanosecond. Use c ≈ 0.30 m/ns. Ignoring all other errors, what is the largest possible magnitude of the range error from rounding alone?",
    "cm",
    ((0.3 * 0.5) / 2) * 100,
    "Rounding to the nearest tick gives at most half a tick of time error. The pulse travels both directions.",
    "The largest time error is 0.5 ns. The corresponding range error is 0.30 × 0.5/2 = 0.075 m, or 7.5 cm. Adjacent output codes differ by 15 cm. The code spacing is twice the maximum rounding error.",
  ),
  "lorentz-factor": task(
    "A simulation uses β = 0.999999. Evaluate γ with 1 − β² written as (1 − β)(1 + β). What Lorentz factor should the simulation report?",
    "",
    gamma,
    "Compute the small difference 1 − β first, then multiply by 1 + β.",
    "The product is 0.000001 × 1.999999 = 0.000001999999. Its inverse square root is about 707.107. Factoring the difference avoids a separate rounded square close to one. If the input itself rounds to one, neither expression can recover the missing digits.",
  ),
  dilation: task(
    "A clock moves directly away from a receiver at 0.6c in the receiver’s inertial frame. It emits a pulse each time it ticks, every 3 µs in its own frame. What interval separates the arrivals at the receiver?",
    "µs",
    (3 / Math.sqrt(1 - 0.6 ** 2)) * (1 + 0.6),
    "Find the time between emissions in the receiver’s frame. The second pulse must cover extra distance.",
    "The receiver’s frame assigns 1.25 × 3 = 3.75 µs between emissions. The clock moves 0.6c × 3.75 µs during that interval. The extra travel takes 2.25 µs, so arrivals are 6 µs apart. Time dilation alone describes the emission events.",
  ),
  length: task(
    "A rod 10 m long in its rest frame moves at 0.6c along its length. A lab records its rear at one instant and its front 10 ns later. Use c ≈ 0.30 m/ns. How much larger is the resulting coordinate difference than the simultaneous lab length?",
    "m",
    0.6 * 0.3 * 10,
    "During the time between recordings the front moves forward by v Δt.",
    "Simultaneous lab coordinates give 10/1.25 = 8 m. Recording the front later adds 0.6 × 0.30 × 10 = 1.8 m, producing a difference of 9.8 m. A camera records simultaneous arrivals, so different light travel times can also separate the emission times of the endpoints.",
  ),
  addition: task(
    "A ship travelling at +0.75c in the lab emits a forward light pulse. How much would ordinary velocity addition overestimate the lab speed, expressed as a fraction of c?",
    "c",
    1 + 0.75 - (1 + 0.75) / (1 + 0.75),
    "Set the light speed fraction to one in the relativistic addition rule.",
    "The ordinary sum gives 1.75c. Relativistic addition gives (1 + 0.75)/(1 + 0.75) = 1, so the actual lab speed is c and the overestimate is 0.75c. This limiting case is a useful test of the transformation.",
  ),
  "rest-energy": task(
    "A particle travels at β = 10⁻⁸. Evaluate the kinetic-to-rest-energy ratio using γ²β²/(γ + 1). Report the ratio in units of 10⁻¹⁷.",
    "× 10⁻¹⁷",
    (slowGamma ** 2 * slow ** 2) / (slowGamma + 1) / 1e-17,
    "At this speed γ is extremely close to one. Keep the squared speed fraction explicitly.",
    "Since γ² − 1 = γ²β², factoring the left side gives γ − 1 = γ²β²/(γ + 1). With γ nearly one the ratio is about 10⁻¹⁶/2 = 5 × 10⁻¹⁷. Direct subtraction can round to zero in double precision.",
  ),
  simultaneity: task(
    "Two flashes are simultaneous in a laboratory and separated by 8 light-seconds. A frame moves toward the second flash at 0.6c. Find the signed time of the second flash minus the first in that frame.",
    "s",
    (-0.6 * 8) / Math.sqrt(1 - 0.6 ** 2),
    "Use Δt = 0 in the time transformation. The lab separation along the boost is positive.",
    "The result is 1.25 × (0 − 0.6 × 8) = −6 s. The moving frame assigns an earlier time to the second flash. A light signal in the lab would need 8 s to travel between them, so neither event could have caused the other.",
  ),
  interval: task(
    "Two events are 13 s and 5 light-seconds apart in one frame. A second frame moves at +0.6c along the separation. Find the proper time between the events using the first frame and check it in the second.",
    "s",
    Math.sqrt(13 ** 2 - 5 ** 2),
    "Use the invariant difference of squares. In the new frame, transform both the time and the spatial separation.",
    "The first frame gives √(13² − 5²) = 12 s. The boost gives Δt′ = 1.25(13 − 0.6 × 5) = 12.5 s and Δx′/c = 1.25(5 − 0.6 × 13) = −3.5 s. The new difference of squares is still 144 s². For floating-point tests, compare the squared intervals with a tolerance scaled to the two terms before subtraction.",
  ),
};
