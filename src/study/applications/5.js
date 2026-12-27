import { application as task } from "../application.js";

export default {
  coulomb: task(
    "Two isolated particles initially have zero total momentum. A numerical step applies +0.08 N to one and −0.07 N to the other along the same axis for 4 ms. How much spurious total momentum does this step create?",
    "µN·s",
    (0.08 - 0.07) * 0.004 * 1e6,
    "Add the signed forces before multiplying by elapsed time. Convert newton-seconds to micronewton-seconds.",
    "The pair receives a net force of +0.01 N for 0.004 s. The unwanted impulse is +0.00004 N·s, or +40 µN·s. In this electrostatic model, compute the interaction once and apply the same impulse with opposite signs to conserve total momentum.",
  ),
  efield: task(
    "In a square field map the eastward field components at the bottom left, bottom right, top left and top right are 2, 6, 4 and 8 N/C. Interpolate at the square’s centre. Find the eastward force on a −2 µC probe there.",
    "µN",
    (-(2 + 6 + 4 + 8) / 4) * 2,
    "At the centre, bilinear interpolation gives all four corners equal weight. Multiply the resulting component by the signed charge.",
    "The centre estimate is (2 + 6 + 4 + 8)/4 = 5 N/C toward the east. The negative probe feels −10 µN along that axis, toward the west. Away from the centre, interpolate each component along one axis and then the other.",
  ),
  flux: task(
    "A loop of area 0.025 m² rotates in a uniform 0.2 T field. Its chosen normal initially points along the field. What signed change in flux occurs when the normal rotates through 180°?",
    "mWb",
    0.025 * 0.2 * (-1 - 1) * 1000,
    "Compare cos 0° with cos 180°. Subtract initial flux from final flux.",
    "The initial flux is +5 mWb. At 90° the field lies in the loop plane and flux is zero. At 180° it is −5 mWb. The change is −10 mWb. Choosing the opposite normal reverses all these signs together.",
  ),
  lorentz: task(
    "A positive 3 µC charge has velocity (4, 3, 0) m/s and the magnetic field is (0, 0, 2) T. Find the signed y component of the magnetic force in a right-handed coordinate system.",
    "µN",
    -3 * 4 * 2,
    "For a field in the positive z direction, v × B has components (vᵧB, −vₓB, 0).",
    "The force q(v × B) is (18, −24, 0) µN. Its y component is −24 µN. The power is proportional to the dot product 4 × 18 + 3 × (−24) = 0. A magnetic field alone changes the velocity direction without changing kinetic energy.",
  ),
  gyration: task(
    "A detector views a helical track along a uniform 0.4 T magnetic field. The projected circle has radius 0.15 m. What transverse momentum per unit charge magnitude does the track imply?",
    "kg·m/(C·s)",
    0.4 * 0.15,
    "Rearrange the circular radius formula. The visible momentum is perpendicular to the field.",
    "The transverse momentum divided by charge magnitude is Br = 0.4 × 0.15 = 0.060 kg·m/(C·s). The parallel component points along the viewing direction and disappears in the projection. The spacing between turns in a side view would help estimate it.",
  ),
  induction: task(
    "While a magnet enters a 150-turn coil, the flux per turn increases by 0.08 mWb in 20 ms. Take this as positive flux change. What is the signed mean emf around the winding?",
    "V",
    (-150 * 0.08e-3) / 0.02,
    "Use the negative of the flux change per second, multiplied by the number of turns.",
    "The per-turn change is +0.00008 Wb. The signed mean emf is −150 × 0.00008/0.020 = −0.60 V. Once the magnet stops and the flux becomes constant, the induced emf falls to zero even if the flux itself is large.",
  ),
  "wire-field": task(
    "A sensor is 2 cm from a long straight 4 A supply wire. A parallel return wire lies a further 2 cm away on the same side of the sensor. The currents oppose each other. Using μ₀ ≈ 4π × 10⁻⁷ T·m/A, find the net field magnitude at the sensor.",
    "µT",
    2e-7 * 4 * (1 / 0.02 - 1 / 0.04) * 1e6,
    "Outside the pair the circular fields point in opposite directions. Compare the radii in metres.",
    "The nearer wire contributes 40 µT and the farther one 20 µT. Curling the right hand around the two current directions reveals that the fields oppose each other here. The remaining magnitude is 20 µT. A sensor between the wires would see reinforcement instead.",
  ),
  inductor: task(
    "A simulated motor coil has inductance 30 mH and carries 0.6 A just before a switch opens. An ideal return path routes the field energy into a storage element. How much energy can it recover as current falls to zero?",
    "mJ",
    0.5 * 30 * 0.6 ** 2,
    "The stored energy at the final current vanishes. Use millihenries to get millijoules directly.",
    "The initial energy is ½ × 30 × 0.6² = 5.4 mJ. The inductor current initially continues in its original direction. A return path to a storage element can recover this energy in the ideal model. A resistive path would instead dissipate it as heat.",
  ),
};
