import { application as task } from "../application.js";

export default {
  temperature: task(
    "A temperature logger notices a rise from 12 °C to 37 °C. A programmer applies the conversion for absolute readings to that difference. How many kelvin too large is the reported rise?",
    "K",
    37 - 12 + 273.15 - (37 - 12),
    "Convert both endpoints and subtract. Compare that with adding the offset only after subtraction.",
    "The absolute readings are 285.15 K and 310.15 K. The difference is 25 K. Applying the reading conversion to 25 gives 298.15 K, an overestimate of 273.15 K. A temperature difference uses the scale factor alone.",
  ),
  heating: task(
    "A processor supplies 18 W to a 0.4 kg heat sink with specific heat 900 J/(kg·K). Neglect heat loss initially. What is the initial temperature slope after the heat sink mass is doubled?",
    "K/s",
    18 / (2 * 0.4 * 900),
    "Divide the incoming energy per second by the new total heat capacity.",
    "The original heat capacity is 360 J/K and the slope is 0.05 K/s. Doubling mass gives 720 J/K. The new slope is 18/720 = 0.025 K/s. More heat capacity slows the initial rise. Steady temperature also depends on how fast heat can leave.",
  ),
  gas: task(
    "An ideal gas piston contains one mole at 300 K. Plot absolute pressure in kPa against reciprocal volume in inverse litres. Use R = 8.314 kPa·L/(mol·K). What slope should your plot have?",
    "kPa·L",
    1 * 8.314 * 300,
    "Write the equation as a constant times the horizontal coordinate 1/V.",
    "At fixed amount and temperature, p = nRT(1/V). The slope is nRT = 2,494.2 kPa·L. For example, 10 L gives 249.42 kPa and 20 L gives 124.71 kPa. The pressure halves as the reciprocal volume halves.",
  ),
  balance: task(
    "In one simulated step a gas absorbs 40 J of heat and does 12 J of work. The code reports an internal energy increase of 32 J. Find the residual defined by reported change minus the change required by the first law.",
    "J",
    32 - (40 - 12),
    "Use the convention that work done by the gas is positive. Subtract the expected change from the reported one.",
    "The balance requires ΔU = 40 − 12 = 28 J. The residual is 32 − 28 = +4 J. A step check can flag this unexplained gain. Inspect transfer signs, time steps and any omitted energy store before trusting the simulation.",
  ),
  conduction: task(
    "A chip loses 8 W through a thermal pad of resistance 0.6 K/W and a plate of resistance 0.2 K/W. Two interfaces add 0.15 K/W each. At steady state, how much larger is the temperature drop when both interfaces are included?",
    "K",
    8 * 2 * 0.15,
    "The same power crosses every layer. Add the two contact resistances.",
    "The layer-only drop is 8 × 0.8 = 6.4 K. With both contacts, total resistance is 1.1 K/W and the drop is 8.8 K. The extra 2.4 K comes from the interfaces. Their effective resistance can depend on contact pressure and surface finish.",
  ),
  entropy: task(
    "A reversible engine absorbs 900 J per cycle from a reservoir at 360 K. The cold reservoir warms from 300 K to 360 K. How much less work can the engine deliver per cycle at the new temperature?",
    "J",
    900 * (1 - 300 / 360) - 900 * (1 - 360 / 360),
    "Use the efficiency limit at each cold temperature. Multiply each by the same input heat.",
    "Initially the efficiency limit is 1 − 300/360 = 1/6, so at most 150 J becomes work. At equal temperatures the ideal work output is zero. The full 150 J of potential work is lost. The reservoir temperature difference enables the conversion.",
  ),
  "latent-heat": task(
    "A processor burst sends 30 W of heat into a phase-change block at its melting point. Cooling removes 10 W throughout. The block contains 0.12 kg of solid with latent heat 180 kJ/kg. How long can the solid keep melting?",
    "min",
    (0.12 * 180e3) / (30 - 10) / 60,
    "Use net heat input, then convert joules divided by watts into minutes.",
    "Melting absorbs 0.12 × 180 = 21.6 kJ. The net input is 20 W, so the solid lasts 21,600/20 = 1,080 s, or 18 minutes. Once all of it melts, the temperature can begin to rise again.",
  ),
  cooling: task(
    "A device cools in a room at 20 °C. Its temperature falls from 68 °C to 32 °C in 60 s. Estimate the time constant of a single exponential decay.",
    "s",
    60 / Math.log((68 - 20) / (32 - 20)),
    "Subtract ambient from each reading. The slope of the natural log of the excess is −1/τ.",
    "The excess falls from 48 K to 12 K. The log ratio is ln(12/48) = −ln 4 over 60 s. This gives τ = 60/ln 4 ≈ 43.28 s. More readings would let you check whether the logarithms follow a straight line, as a single time constant predicts.",
  ),
};
