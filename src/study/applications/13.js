import { application as task } from "../application.js";

export default {
  prefixes: task(
    "A renderer expects seconds but uses a 16 millisecond frame interval as the number 16. A sprite moves at 3 m/s. By how many metres does the mistaken position increment exceed the correct one?",
    "m",
    3 * (16 - 16e-3),
    "Compute distance for each of the two interpretations of the same time field.",
    "The intended interval is 0.016 s, giving 0.048 m. The incorrect update moves the sprite 48 m, an excess of 47.952 m. Name the raw value dtMs, convert it once to dtSeconds and use the converted value in the update.",
  ),
  dimensions: task(
    "For an object released from rest, compare free fall through a distance L with the estimate t = C √(L/g). What dimensionless value of C makes the estimate exact in uniform gravity?",
    "",
    Math.sqrt(2),
    "Start with the displacement formula for an object released from rest and solve for time.",
    "The displacement is L = gt²/2. Taking the positive root gives t = √2 √(L/g), so C ≈ 1.414. Every dimensionless value of C would give units of seconds. The initial conditions and motion equation determine the factor.",
  ),
  radians: task(
    "A wheel rolls without slipping. Its encoder produces 360 counts per turn. With a radius of 12 cm, how far does the axle travel over 90 counts?",
    "cm",
    (2 * Math.PI * 12 * 90) / 360,
    "Convert the fraction of a revolution to radians before multiplying by radius.",
    "The encoder reports one quarter of a turn, or π/2 radians. The axle advances 12π/2 ≈ 18.85 cm. A slipping wheel could report the same counts while travelling a different distance.",
  ),
  projection: task(
    "A motor pulls a carriage with a 150 N cable. The cable was aligned with the rail, then moved to 45° from it. How much along-track force is lost?",
    "N",
    150 * (1 - Math.cos(Math.PI / 4)),
    "Subtract the projected force from the original force. The angle is measured from the rail.",
    "The useful force falls from 150 N to 150 cos 45° ≈ 106.07 N. The loss is about 43.93 N. The rail also experiences a transverse load, so the motor’s full effort cannot be read from along-track acceleration alone.",
  ),
  "dot-product": task(
    "A renderer uses the unit normal (0, 1) and direction toward a light (0.6, −0.8). For a one-sided surface it takes the larger of zero and their dot product. What fraction of the normal-incidence illumination reaches this face?",
    "",
    0,
    "Find the signed dot product and decide which side of the surface faces the light.",
    "The dot product is −0.8. The light lies behind this face. Clamping to zero prevents a back-facing light from subtracting illumination contributed by lights in front. The fraction is zero.",
  ),
  tangent: task(
    "A cart moves according to x = 2t² metres with t in seconds. At t = 3 s, how much larger is the forward velocity estimate using h = 0.25 s than the centred estimate using samples at 3 ± 0.25 s?",
    "m/s",
    2 * 0.25,
    "The forward estimate spans h. The centred estimate spans 2h and is exact for a quadratic.",
    "The forward difference gives 2(3.25² − 3²)/0.25 = 12.5 m/s. The centred difference gives 2(3.25² − 2.75²)/0.50 = 12 m/s, equal to the derivative at 3 s. The forward estimate is 0.5 m/s too high.",
  ),
  area: task(
    "An accelerometer on a stationary cart reports a constant positive bias of 0.015 m/s². A program adds each reading times the sample interval to the previous velocity. Starting from zero, what velocity does it report after one minute?",
    "m/s",
    0.015 * 60,
    "The area under a constant acceleration reading is a rectangle. Use seconds for its width.",
    "The bias accumulates for 60 s, giving 0.015 × 60 = 0.90 m/s. The cart is still at rest. A faster sample rate divides this same area into narrower strips and leaves the drift unchanged.",
  ),
  "measurement-error": task(
    "Two marks are read on the same ruler. Both readings include the same uncertain zero offset with standard uncertainty 2 mm. Each mark also has an independent reading uncertainty of 0.3 mm and 0.4 mm respectively. What is the standard uncertainty of their separation?",
    "mm",
    Math.hypot(0.3, 0.4),
    "Write the shared offset once in each reading. Subtract before combining the independent uncertainties.",
    "The offset cancels exactly in the difference. Only the two independent variances remain, giving √(0.3² + 0.4²) = 0.5 mm. A scale error, such as an incorrect length per division, would still affect the separation.",
  ),
};
