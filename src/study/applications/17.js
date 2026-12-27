import { application as task } from "../application.js";

export default {
  density: task(
    "An enclosure mesh is specified in millimetres. A scene reads every coordinate as metres and uses the correct density in kg/m³. By what factor does its mass estimate exceed the intended mass?",
    "",
    1000 ** 3,
    "Every length is too large by the same factor. The volume scales in three dimensions.",
    "One millimetre becomes one metre, so each dimension is too large by a factor of 1,000. Volume and mass both grow by 1,000³ = 1,000,000,000. Check a known edge length before calculating a mesh’s volume.",
  ),
  axial: task(
    "A uniform rod with cross-sectional area 8 mm², length 0.4 m and Young’s modulus 100 GPa acts as an axial spring. Find its stiffness in newtons per millimetre.",
    "N/mm",
    (8e-6 * 100e9) / 0.4 / 1000,
    "Compare ΔL = FL/(AE) with F = kΔL. Convert newtons per metre to newtons per millimetre.",
    "The stiffness is AE/L. Substitution gives 8 × 10⁻⁶ × 10¹¹/0.4 = 2 × 10⁶ N/m, or 2,000 N/mm. This spring approximation assumes small deformation and neglects the rod’s distributed inertia.",
  ),
  shear: task(
    "A rubber pad has area 400 mm² and shear modulus 1.5 MPa. Its thickness increases from 2 mm to 4 mm. What is its new sideways stiffness in newtons per millimetre for uniform shear?",
    "N/mm",
    (1.5 * 400) / 4,
    "Use 1 MPa = 1 N/mm². Multiply shear stress by area and divide by sideways displacement.",
    "The sideways force is G A Δx/h, so the stiffness is G A/h. The original pad gives 300 N/mm. The thicker pad gives 1.5 × 400/4 = 150 N/mm. Doubling thickness halves the stiffness for the same area and shear modulus.",
  ),
  section: task(
    "A rectangular strip 30 mm wide and 10 mm high is rotated 90° about its length. How many times larger is its second moment of area about the horizontal centroidal axis after turning?",
    "",
    (30 / 10) ** 2,
    "Width and height exchange roles. Cancel the common area before comparing the two moments.",
    "The flat section has I = 30 × 10³/12 = 2,500 mm⁴. On edge it has I = 10 × 30³/12 = 22,500 mm⁴. The ratio is nine. This moment weights area by distance squared, giving length to the fourth power. A mass moment weights mass by distance squared.",
  ),
  cantilever: task(
    "A cantilever drops 0.8 mm under a small tip load. A second design halves both length and section height, with the same width, material and tip force. Estimate the new drop.",
    "mm",
    (0.8 * 0.5 ** 3) / 0.5 ** 3,
    "Length enters the numerator cubed. For a rectangular section, height enters the denominator cubed.",
    "Halving length alone would give 0.8/8 = 0.1 mm. Halving height also divides the second moment by eight. This raises the drop back to 0.8 mm. The same deflection does not guarantee the same maximum stress or strength.",
  ),
  gears: task(
    "An 18-tooth driver runs at +600 rpm. A 30-tooth idler drives a 54-tooth output gear. All meshes are external. Find the idler’s signed speed.",
    "rpm",
    (-600 * 18) / 30,
    "Apply the speed ratio and reverse direction at the first mesh.",
    "The first mesh gives −600 × 18/30 = −360 rpm. The next gives +360 × 30/54 = +200 rpm. An idler changes direction and the spacing of the shafts. Its tooth count affects its own speed, but cancels from the final speed magnitude.",
  ),
  shaft: task(
    "A gearbox receives 0.6 N·m at 1,500 rpm and delivers 2.7 N·m at 300 rpm. Treat both as positive power magnitudes. What percentage of input power reaches the output?",
    "%",
    (100 * 2.7 * 300) / (0.6 * 1500),
    "Power is torque multiplied by angular speed. The conversion from rpm cancels in their ratio.",
    "Input power is 0.6 × 1,500 × 2π/60 ≈ 94.25 W. Output power is 2.7 × 300 × 2π/60 ≈ 84.82 W. The efficiency is 90%. Steady shaft speed and torque suffice to determine power at each side.",
  ),
  expansion: task(
    "Two free strips of length 0.8 m share a fixed starting point. Their coefficients of expansion are 17 and 9 microstrain per kelvin. Both warm by 40 K. By how much do their other ends separate?",
    "mm",
    0.8 * (17 - 9) * 1e-6 * 40 * 1000,
    "Use the difference in thermal expansion coefficients and the common initial length.",
    "The first strip grows by 0.544 mm and the second by 0.288 mm. Their ends separate by 0.256 mm. If a rigid joint prevented that relative motion, thermal stresses could develop.",
  ),
};
