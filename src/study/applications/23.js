import { application as task } from "../application.js";
export default {
  "heat-flux": task(
    "A board conducts 8 W through a 0.04 m² face. The temperature falls along the flow direction at 50 K/m. Estimate the effective conductivity, assuming one-dimensional steady flow.",
    "W/(m·K)",
    8 / (0.04 * 50),
    "Divide power by area to find flux. Use the magnitude of the temperature gradient for conductivity.",
    "The heat flux magnitude is 8/0.04 = 200 W/m². The conductivity is 200/50 = 4 W/(m·K). This is an effective value for the assumed geometry. A parallel heat path would change the inferred value.",
  ),
  layers: task(
    "A pad and spreader have thermal resistances of 0.6 and 0.2 K/W. A new pad halves its own resistance. For a 24 K temperature difference, how much more power can flow in the steady model?",
    "W",
    24 / (0.3 + 0.2) - 24 / (0.6 + 0.2),
    "Change just the pad resistance. Compute the total before and after the replacement.",
    "The original power is 24/0.8 = 30 W. With the new pad, the total resistance is 0.3 + 0.2 = 0.5 K/W. The power becomes 48 W, an increase of 18 W. Halving one resistance does not halve the total.",
  ),
  diffusivity: task(
    "A composite has conductivity 6 W/(m·K) and volumetric heat capacity 3 MJ/(m³·K). A redesign doubles both. By what factor does the thermal diffusivity change?",
    "",
    12 / 6 / (6 / 3),
    "Calculate the ratio of conductivity to volumetric heat capacity in each material.",
    "The initial diffusivity is 6/3 = 2 mm²/s. The new value is 12/6 = 2 mm²/s. The factor is one. The two materials spread a temperature profile at the same rate, though the new material carries more heat at a fixed gradient.",
  ),
  "thermal-time": task(
    "A chip has a 1.5 mm thermal path with diffusivity 0.5 mm²/s. A new design uses a 3 mm path. What diffusivity would preserve the original time scale?",
    "mm²/s",
    0.5 * (3 / 1.5) ** 2,
    "The length doubles. Ask what change in diffusivity keeps L²/α constant.",
    "The original time scale is 1.5²/0.5 = 4.5 s. The longer path requires 3²/4.5 = 2 mm²/s. The new diffusivity is four times the old value.",
  ),
  "rod-mode": task(
    "A rod with fixed-temperature ends begins with a single sine mode. Its central excess falls from 32 K to 8 K in 60 s. Determine the time constant.",
    "s",
    60 / Math.log(4),
    "Divide the final by the initial amplitude to find exp(−t/τ), then take a natural logarithm.",
    "One quarter remains. The exponential relation gives −60/τ = ln(1/4) = −ln 4. The decay time is 60/ln 4 ≈ 43.3 s. This interval contains two half-lives of 30 s each.",
  ),
  fick: task(
    "Diffusion through a membrane produces a steady flux of 2 µmol/(m²·s) over an area of 0.01 m². How many micromoles pass through in ten minutes?",
    "µmol",
    2 * 0.01 * 600,
    "First convert ten minutes to seconds. A flux becomes a transfer rate after multiplication by area.",
    "The transfer rate is 2 × 0.01 = 0.02 µmol/s. In 600 s it transports 12 µmol. This estimate assumes that the concentration difference is maintained for the whole interval.",
  ),
  "diffusion-width": task(
    "A fluorescent tracer has a Gaussian width of 2 mm at the start of an observation and 6 mm after 8 s. Assume only one-dimensional diffusion. Estimate the diffusion coefficient.",
    "mm²/s",
    (6 ** 2 - 2 ** 2) / (2 * 8),
    "The increase in variance equals twice the diffusion coefficient times the elapsed time.",
    "Variance rises from 4 to 36 mm². The increase of 32 mm² over 8 s gives a slope of 4 mm²/s. This slope is 2D, so D = 2 mm²/s. Subtracting widths directly would lose the linear relationship.",
  ),
  "diffusion-step": task(
    "A heat solver uses a 2 mm grid with diffusivity 4 mm²/s. Its step is 0.2 s. The grid spacing is halved. By how much must the old step decrease to reach the new stability limit?",
    "s",
    0.2 - 1 ** 2 / (2 * 4),
    "Use the new spacing in h²/(2α), then compare the result with the old step.",
    "The original ratio is 4 × 0.2/2² = 0.2. At 1 mm spacing the same step gives r = 0.8. The new limit is 1²/(2 × 4) = 0.125 s. The decrease must be at least 0.075 s. A smaller step would also leave a margin.",
  ),
};
