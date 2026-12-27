import { application as task } from "../application.js";

export default {
  pressure: task(
    "Two robot feet carry the same 180 N load in separate tests. The first contacts 30 cm² and the second 45 cm². What is the reduction in mean contact pressure with the larger foot?",
    "kPa",
    (180 * (1 / 0.003 - 1 / 0.0045)) / 1000,
    "One square centimetre is 0.0001 m². Compute force per area for each foot.",
    "The mean pressures are 180/0.003 = 60 kPa and 180/0.0045 = 40 kPa. The reduction is 20 kPa. A pressure map may show much larger local values if the foot carries most of its weight near an edge.",
  ),
  depth: task(
    "A gauge-pressure sensor converts pressure to depth using a fresh-water density of 1,000 kg/m³. It is 12 m deep in seawater of density 1,025 kg/m³. By how many metres does its inferred depth exceed the true depth?",
    "m",
    12 * (1025 / 1000 - 1),
    "The pressure is proportional to the actual density. Divide by the density used by the gauge.",
    "The sensor divides 1,025g × 12 by 1,000g. It reports 12.3 m, so it overestimates depth by 0.3 m. The density ratio sets the error because the same g is used in both steps.",
  ),
  buoyancy: task(
    "A water surface cuts through a 10 cm cube, leaving its bottom 4 cm submerged. Approximate the buoyancy of this one cell of a mesh. Take water density as 1,000 kg/m³ and g = 9.81 m/s².",
    "N",
    1000 * 9.81 * 0.1 ** 2 * 0.04,
    "Only the submerged part counts. Multiply the square base area by its immersed height in metres.",
    "The immersed volume is 0.10 × 0.10 × 0.04 = 0.0004 m³. The displaced mass is 0.4 kg and the buoyancy is 3.924 N. Using the immersed fraction, here 40%, avoids an abrupt switch between zero force and the fully submerged value.",
  ),
  continuity: task(
    "A steady pipe network has inflows of 2.4 and 1.6 L/s and measured outflows of 1.1 and 2.6 L/s. Find the flow residual defined as inflows minus outflows.",
    "L/s",
    2.4 + 1.6 - 1.1 - 2.6,
    "Add the flow rates entering the junction and subtract those leaving.",
    "The incoming total is 4.0 L/s and the measured outgoing total is 3.7 L/s. The residual is +0.3 L/s. For a steady incompressible flow with no storage at the node, look for an unaccounted branch, a sign error or a sensor bias.",
  ),
  bernoulli: task(
    "Water of density 1,000 kg/m³ enters a horizontal nozzle at 2 m/s through 20 cm² and exits through 10 cm². A pressure sensor reports a drop of 7.5 kPa. How much of that drop exceeds the ideal prediction?",
    "kPa",
    7.5 - (0.5 * 1000 * (4 ** 2 - 2 ** 2)) / 1000,
    "Find the outlet speed by continuity. Use the change in kinetic energy per unit volume for the ideal pressure drop.",
    "The outlet speed is 4 m/s. The ideal drop is ½ × 1,000 × (4² − 2²) = 6,000 Pa, or 6 kPa. The measured excess is 1.5 kPa. With no pump or height change, it estimates the loss between the two pressure taps if the measured speeds are accurate.",
  ),
  strain: task(
    "Two 5 mm² test bars of the same material are 0.4 m and 0.8 m long. Each extends by 0.16 mm under a different load. What is the ratio of the shorter bar’s axial stress to the longer bar’s stress in the linear range?",
    "",
    0.8 / 0.4,
    "Use each original length to calculate strain. At a fixed modulus, the stress ratio is the strain ratio.",
    "The strains are 0.00016/0.4 = 0.0004 and 0.00016/0.8 = 0.0002. The shorter bar has twice the stress. Plotting stress against strain gives a common line with slope E for the same material. Load against extension would give different slopes for different lengths.",
  ),
  viscosity: task(
    "A stationary wall and a moving plate are 2 mm apart. The plate travels at 0.8 m/s. With no slip and a linear velocity profile, find the fluid speed 0.5 mm away from the stationary wall.",
    "m/s",
    (0.8 * 0.5) / 2,
    "The fluid matches the speed of each solid surface. Interpolate across the gap.",
    "No slip fixes the speed at the wall to zero. A point one quarter of the way across the gap moves at 0.8/4 = 0.2 m/s. The constant velocity gradient is 400 s⁻¹. A numerical model can impose the wall value as a boundary condition.",
  ),
  reynolds: task(
    "A pipe of diameter 10 mm carries water at 0.6 m/s. A larger test pipe has diameter 20 mm and uses the same water at the same temperature. What speed keeps their Reynolds numbers equal?",
    "m/s",
    (0.6 * 10) / 20,
    "The density and viscosity cancel. Preserve the product of speed and diameter.",
    "The new pipe is twice as wide, so it needs half the speed, 0.3 m/s. Its cross-sectional area is four times larger, so its volume flow is twice as large even with the matched Reynolds number.",
  ),
};
