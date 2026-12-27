// These prompts apply to every numerical variant of their lesson. Give a
// first move or a physical bound, keeping the full working behind Show steps.
export const hints = {
  // Measurement and inference
  resolution:
    "Locate the two halfway points on the scale. Compare the distance from either one to the reading with the reading itself.",
  "pooled-mean":
    "Count how many readings each batch represents. Recover the sum for each batch before combining them.",
  scatter:
    "Find the signed mean of all three readings. How many independent deviations remain once that mean is fixed?",
  "mean-uncertainty":
    "The count belongs under the square root. Check the number of readings before taking that root.",
  "zero-offset":
    "Imagine the reading is above the reference. With the stated convention that would give a positive bias.",
  "line-fit":
    "Centre the three positions on their average. Which of them now contributes nothing to the numerator?",
  residual:
    "Calculate the line’s prediction at the specified position first. Compare the observation with that prediction.",
  "product-uncertainty":
    "The two stated percentages are independent standard uncertainties. Add their squares before taking a square root.",
  // Year 1
  units:
    "Lay out the units as pixels × millimetres per pixel. What must you do to express the remaining millimetres in centimetres?",
  vectors:
    "Sketch the two legs at right angles. The direct distance must be longer than either leg and shorter than their sum.",
  velocity:
    "Mark the initial and final positions on one line. Which difference describes the signed displacement?",
  acceleration:
    "Draw a velocity–time graph from rest. What shape lies between the straight line and the time axis?",
  newton:
    "Pick forward as positive and draw both force arrows. What force is left after they partially cancel?",
  projectiles:
    "Use the upward speed to find the time until the vertical velocity reaches zero. How long does the descent back to launch height take?",
  friction:
    "The coefficient compares the size of the sliding friction force with the normal force. Which force is the reference?",
  incline:
    "Imagine reducing the slope to zero. Choose the component of gravity that vanishes on a horizontal track. Check the angle mode.",
  work: "Project the pull onto the direction of travel. What fraction of the force points along the displacement?",
  kinetic:
    "Sketch what happens to the energy if speed doubles and mass stays fixed. Which quantity in the formula must be squared?",
  potential:
    "First find the lift’s load in newtons. How can a force and a vertical distance combine to produce joules?",
  power:
    "Separate the useful part of the supplied energy from the losses. Then ask how many joules of useful energy arrive each second.",
  spring:
    "The spring force grows from zero as you stretch it. Sketch force against extension and identify the area under the line.",
  collision:
    "Before impact only one cart contributes momentum. Afterwards both carts move together. What mass carries the original momentum?",
  impulse:
    "Mark the full pulse width in seconds on a force–time plot. Its height is the peak force. What shape encloses the impulse?",
  restitution:
    "Restitution compares speeds. To see how the rebound height scales, ask how kinetic energy depends on speed.",
  period:
    "A hertz means one cycle per second. Which quantity goes in the denominator of that rate?",
  wavelength:
    "In one cycle a crest travels one wavelength. How many such distances does it cover in a second?",
  phase:
    "Treat a cycle as one complete turn. Convert the delay into seconds before counting how many turns fit in that time.",
  beats:
    "Imagine starting the tones in phase. How many extra cycles does the faster tone complete in a second? Consider equal frequencies too.",
  standing:
    "Draw three equal loops between fixed ends. Each loop spans half a wavelength. How long is a full wave?",
  sampling:
    "Mark the tone on a number line with the sample rate and zero. Which of those two reference frequencies is closer?",
  doppler:
    "An approaching source crowds successive wavefronts together. The microphone should hear a higher pitch. Check the sign of the speed term.",
  decibels:
    "Identify the given ratio as an intensity ratio. A tenfold intensity increase corresponds to 10 dB. Use that as a reference.",
  prefixes:
    "Write mega and milli as powers of ten before multiplying. What power survives when seconds cancel?",
  dimensions:
    "Replace each variable inside the radical by its SI units. Which unit remains after the square root? Keep the coefficient outside.",
  radians:
    "Compare the rotation with a full turn of 360°. The point covers the same fraction of the disc’s circumference.",
  projection:
    "A force along positive x contributes its full magnitude. A vertical force contributes zero. Which trig function has those endpoints?",
  "dot-product":
    "Multiply matching components first. The displacement’s second component is negative, so the second contribution opposes the first.",
  tangent:
    "Picture a tangent line to the position curve. Differentiate the time dependence before substituting the requested instant.",
  area: "Give the part below the time axis a negative sign. For a straight velocity graph you can use the mean of its signed endpoints.",
  "measurement-error":
    "Independent readings contribute variances even when you subtract their measured values. Which operation recovers a standard uncertainty?",
  restoring:
    "Convert the displacement to metres. A spring pulled to the positive side exerts a force back toward equilibrium.",
  "natural-frequency":
    "Stiffness divided by mass has units of inverse seconds squared. What operation recovers an angular frequency?",
  shm: "At zero phase the displacement is at its positive maximum. Which trigonometric function starts at one?",
  pendulum:
    "Compare a short pendulum with a long one and weak gravity with strong gravity. Which ratio has units of seconds squared?",
  damping:
    "Work on the envelope alone. Its decay rate is the damping coefficient divided by twice the mass. Check the sign of the exponent.",
  "critical-damping":
    "Start at the boundary where the two characteristic roots coincide. Check that your coefficient has units of mass divided by time.",
  resonance:
    "At the stated drive frequency the spring and inertia terms cancel in the steady response. Balance the drive against damping, then convert metres to centimetres.",
  modes:
    "Draw one cart moving right while the other moves left by the same distance. How much does the middle spring stretch compared with a wall spring?",

  // Alternating current
  phasor:
    "Project onto the horizontal axis. Check that the angle is in degrees and that the arrow has the peak length.",
  "phase-lag":
    "A full period is 360 degrees. Express the delay in seconds and compare it with one period.",
  "inductive-reactance":
    "Convert millihenries to henries and multiply by angular frequency. How many radians are in each cycle?",
  "capacitive-reactance":
    "Convert microfarads to farads. As the frequency rises, the reactance should get smaller.",
  impedance:
    "Draw a right triangle with resistance and net reactance as the legs. Which length gives the magnitude?",
  "series-resonance":
    "Set the two reactances equal. Use henries and farads, then convert angular frequency to hertz.",
  "power-factor":
    "Use the impedance triangle. The real part is adjacent to the phase angle. Which length is the hypotenuse?",
  "ac-power":
    "The RMS values give apparent power. Multiply by the fraction that the power factor represents.",
  // Year 2
  current:
    "Imagine a counter at one cross-section of the lead. How much charge passes it in one second on average?",
  voltage:
    "One volt is one joule per coulomb. Which operation cancels coulombs and leaves the gain in joules?",
  ohm: "Dividing volts by ohms gives amperes. What prefix belongs on the current when the resistance is in kilohms?",
  network:
    "Give both branches the same voltage and add the currents. With two paths available the equivalent resistance should be below the smaller branch resistance.",
  capacitor:
    "A farad is a coulomb per volt. Track the micro prefix from capacitance to the charge on just one plate.",
  rc: "The product of ohms and farads has units of seconds. Combine the kilo and micro prefixes before converting to milliseconds.",
  divider:
    "The meter spans the bottom resistor. Which fraction of the total series resistance lies below the midpoint?",
  joule:
    "Work out the voltage drop from the current and resistance. How does the electrical power change if you double that current?",
  coulomb:
    "Each charge contributes one factor of one millionth in SI units. Carry both factors through before converting newtons into millinewtons.",
  efield:
    "Electric field tells you how many newtons a coulomb would feel here. Check what happens to the two micro prefixes in the ratio.",
  flux: "Draw the loop’s area vector perpendicular to its face. Which component of the magnetic field points along that vector?",
  lorentz:
    "Draw the velocity and field at right angles. At this angle the entire speed contributes to the magnetic force.",
  gyration:
    "The magnetic force bends the path. Set its magnitude equal to the centripetal force and see which factor of speed cancels.",
  induction:
    "Start with the change in flux per second through one turn. Then ask how many identical turns contribute to the total voltage.",
  "wire-field":
    "Use a circular loop around the wire. The field is constant along its circumference. Work in metres before converting tesla to microtesla.",
  inductor:
    "Compare the stored energy with the energy of a moving mass. Here inductance takes the place of mass and current takes the place of speed.",
  reflection:
    "Draw a normal to the mirror at the point of incidence. How are the angle to the surface and the angle to the normal related?",
  index:
    "An index greater than one means a phase speed below the vacuum value. Keep the requested million-metres-per-second scale throughout.",
  snell:
    "Start with the sine of the incident angle. On entering this glass the ray bends toward the normal. Which inverse function recovers the angle?",
  critical:
    "At the limiting angle the transmitted ray skims the boundary. What does that make the sine of the angle in vacuum?",
  lens: "Rearrange the thin-lens equation to isolate the reciprocal of the image distance. Remember that the requested answer is a distance.",
  pinhole:
    "Draw similar triangles meeting at the pinhole. The ratio of the object’s height to its distance is dimensionless, so keep the sensor distance in millimetres.",
  magnification:
    "A real image from a single converging lens is inverted. Decide the sign first, then compare the two distances in matching units.",
  polarisation:
    "The filter projects the electric field onto its transmission axis. Intensity follows the square of that projected amplitude.",
  digitisation:
    "One sampling interval is the time occupied by one sample. Compute it in seconds or milliseconds first, then convert to microseconds.",
  quantisation:
    "Count the distinct patterns of the given number of bits. Divide the entire voltage span among that many intervals.",
  rms: "Think through the three operations in reverse reading order. Square the waveform, average over complete cycles, then take a square root.",
  harmonics:
    "The first harmonic is the fundamental. Count up in equal steps of that frequency to reach the requested harmonic.",
  bins: "Calculate how long the sample record lasts. Two neighbouring Fourier bins differ by exactly one cycle over that record.",
  leakage:
    "Frequency counts cycles per second. What fraction of a second did the recorder capture? Keep any incomplete cycle.",
  "low-pass":
    "Calculate the RC time in seconds first. Its reciprocal is the angular cutoff frequency. How do you convert that to cycles per second?",
  "moving-average":
    "Draw a dot for each sample. The delay to the window centre is half the time from the first dot to the last. Count the gaps.",
  drift:
    "In one second the carriers sweep out a thin volume equal to area times drift distance. Convert square millimetres to square metres before counting charges.",
  resistivity:
    "A longer wire resists more, while extra cross-sectional area gives charge more room to flow. Square the length conversion when changing area units.",
  "band-gap":
    "At the longest usable wavelength a single photon just supplies the gap energy. Which operation on hc and the gap leaves nanometres?",
  diodes:
    "Use the same units for the two voltages in the exponent. Its argument must be dimensionless. At zero bias the current should vanish.",
  photodiode:
    "The responsivity tells you how many amperes you get per watt. Which current prefix matches a beam measured in microwatts?",
  bridge:
    "Calculate each branch’s midpoint relative to ground. Keep their order when subtracting. Equal arms should produce a zero reading.",
  amplifier:
    "A non-inverting stage has unity gain when its feedback resistance falls to zero. Which part of the gain formula gives that baseline?",
  switching:
    "Account for the full charge and discharge in each cycle. Then combine picofarads with millions of cycles per second to track the power prefix.",

  // Heat and mass transport
  "heat-flux":
    "A positive temperature gradient points toward the hotter end. Which direction does conduction carry energy?",
  layers:
    "Both layers carry the same power. The total temperature difference is shared between two thermal resistances.",
  diffusivity:
    "Divide conductivity by volumetric heat capacity. Check the conversion from square metres to square millimetres.",
  "thermal-time":
    "Look for a time by cancelling the squared length in the diffusivity with the square of the distance.",
  "rod-mode":
    "Use millimetres throughout. The fixed ends introduce a factor of π² into the decay rate.",
  fick: "A positive concentration slope means a flux in the negative direction. Convert the area and the amount units separately.",
  "diffusion-width":
    "The variance grows by twice the diffusivity per second. The stated width is a standard deviation.",
  "diffusion-step":
    "Put the ratio at its limit of one half and solve for the step. The grid spacing enters squared.",
  // Year 3
  temperature:
    "Celsius and kelvin have equally spaced marks, with different zero points. Where does 0 °C lie on the kelvin scale?",
  heating:
    "The heat capacity of the whole block is its mass times its specific heat. Check the energy prefix after applying the temperature rise.",
  gas: "Look at the units printed alongside the gas constant. Which volume units will cancel and leave pressure in kilopascals?",
  balance:
    "Sketch a boundary around the gas. Draw heat entering and work leaving. Which transfer reduces the energy stored inside?",
  conduction:
    "Convert the thickness to metres to find the temperature drop per metre. A thicker slab should transmit less power under otherwise identical conditions.",
  entropy:
    "For a reversible engine, the fraction of heat rejected equals the cold-to-hot absolute temperature ratio. What fraction remains for work?",
  "latent-heat":
    "Temperature stays fixed while the material melts. Use the energy required per kilogram of material that changes phase.",
  cooling:
    "Draw the room temperature as a horizontal baseline. Only the vertical distance above that baseline decays exponentially. Restore the baseline at the end.",
  pressure:
    "A pascal is a newton spread over a square metre. Decide whether a larger contact area raises or lowers the pressure at fixed force.",
  depth:
    "Picture a column with one square metre of base area. Find its weight per area. Gauge pressure takes the surface as zero.",
  buoyancy:
    "Think about the liquid that previously occupied the displaced volume. Convert litres to cubic metres before finding the weight of that liquid.",
  continuity:
    "Compare the volumes passing through the two openings in one second. The area units already agree on both sides.",
  bernoulli:
    "On a level streamline the pressure drop supplies the rise in kinetic energy per volume. Square the two speeds separately before taking their difference.",
  strain:
    "Stress and Young’s modulus need the same pressure units. After dividing, how many millionths does the dimensionless result represent?",
  viscosity:
    "Calculate the velocity gradient across the gap. Write out both milli prefixes to see how they combine with the gradient and viscosity.",
  reynolds:
    "Use the full pipe diameter expressed in metres. Check that multiplying density, speed and diameter gives the same units as dynamic viscosity.",
  angular:
    "Mark a point on the rim. How far does it travel during one turn, and how many turns fit in one second?",
  centripetal:
    "Compare two runners taking the same bend, one twice as fast as the other. The faster one needs four times the inward acceleration.",
  torque:
    "The force is perpendicular, so the entire handle acts as the lever arm. Convert its length into metres before multiplying.",
  inertia:
    "Every small mass element sits the same distance from the axis. Which power of that distance gives the requested units?",
  gravity:
    "Use distance from the centre as your reference. Imagine spreading the same gravitational flux over spheres of increasing radius. How does area scale?",
  orbit:
    "Set the inward gravitational acceleration equal to the acceleration for circular motion. Kilometres already match the units of the supplied GM.",
  spin: "There is no external torque. Which product of inertia and angular speed must stay constant through the change?",
  escape:
    "Compare the kinetic energy of a circular orbit with the amount needed to reach infinity at zero speed. Speed enters that energy quadratically.",
  density:
    "The volume units already match those in the density. Determine the mass in grams before making the final conversion.",
  axial:
    "Use force per area to find stress, then divide by Young’s modulus to obtain strain. Strain is the fraction by which the length increases.",
  shear:
    "Express the sideways shift and the height in the same length units. Their ratio is the shear strain to apply to the shear modulus.",
  section:
    "Bending takes place about a horizontal axis. Which of the two dimensions measures distance perpendicular to that axis and therefore enters cubed?",
  cantilever:
    "For an end load the lever arm changes along the beam. The tip displacement scales with length cubed. Check for metres before converting to millimetres.",
  gears:
    "Both gears pass the same number of teeth per minute at their contact. The two external gears rotate in opposite directions.",
  shaft:
    "Convert revolutions per minute to radians per second first. A complete revolution covers 2π radians.",
  expansion:
    "The coefficient times the temperature rise gives the fractional change. Use the initial length to turn that fraction into a distance.",
  encoders:
    "Find the fraction of a wheel turn represented by the counts. At zero slip the wheel travels one circumference per full turn.",
  drive:
    "Picture the right wheel moving faster. That should turn the robot left. Which order of subtraction makes the angular speed positive?",
  pose: "Draw the displacement as a hypotenuse with the angle measured from x. Which leg is opposite the heading angle?",
  arm: "Find the second link’s angle in the world frame by adding the two joint angles. Then project each link onto the same x axis.",
  feedback:
    "A robot short of the target should advance. Use that observation to put the measured and desired positions in the right order.",
  integral:
    "Draw the error as a rectangle over time. Its area is the increment. What was already stored before that interval?",
  derivative:
    "Compute the signed change using the newer reading first. The time between samples is a fraction of a second, so the rate has a larger magnitude than the change for any nonzero difference.",
  "loop-stability":
    "Begin with one unit of error. The controller removes a fraction equal to gain times step duration. What signed amount remains?",

  // Electromagnetic waves and transmission lines
  "cross-product":
    "Use the signed area of the parallelogram. Keep the first and second vectors in the stated order.",
  "wave-medium":
    "The phase speed in the material is c divided by the refractive index. How far does a crest move in one cycle?",
  "plane-wave":
    "Find the wave speed in the medium and divide the electric peak by that speed. Convert the result to microteslas.",
  "em-intensity":
    "Start with the squared peak field. Its mean square over one cycle is half that value. Include the area.",
  "light-pressure":
    "Find the power striking the mirror. The reflected photons reverse the direction of their momentum.",
  "line-delay":
    "Divide length by speed for one transit. A nanosecond is one billionth of a second.",
  "reflection-coefficient":
    "Compare the load and line impedances. An equal load gives zero reflection, and a smaller load reverses the pulse.",
  vswr: "Use the larger voltage as the numerator. The result should be at least one and has no unit.",
  // Year 4
  differences:
    "Draw a time axis centred at zero. The earlier and later samples sit on opposite sides. How much time separates them in seconds?",
  euler:
    "Use the velocity at the start of the step to calculate the distance travelled. Which position must you add that distance to?",
  symplectic:
    "Update the velocity first, keeping the sign of the acceleration. Use that new velocity for the entire position update.",
  stability:
    "The current value loses a fraction equal to the rate times the step. A large explicit step can cross zero even when exact decay would stay positive.",
  convergence:
    "Use the ratio of the old error to the new error. How many factors of two give that ratio? Check how tenths are written.",
  "monte-carlo":
    "Imagine colouring only the samples inside the shape. The coloured fraction estimates a fraction of the whole square’s area.",
  verlet:
    "Average the two endpoint accelerations to estimate the velocity increment. Keep the starting velocity in the final total.",
  diffusion:
    "The mean signed displacement is zero. For independent steps it is the mean square displacement that grows linearly with the step count.",
  photon:
    "Write the units of hc beside the units of wavelength. Which operation cancels nanometres and leaves electronvolts?",
  photoelectric:
    "First pay the energy required for escape. The most energetic electron can keep the remaining photon energy as kinetic energy.",
  "matter-wave":
    "Dividing the supplied action by momentum produces a length in metres. Keep the powers of ten separate until converting to picometres.",
  born: "A probability comes from the squared magnitude of an amplitude. Convert to percent only after that operation.",
  well: "For the infinite well, fitting twice as many half-waves doubles the momentum magnitude. How does the energy scale with momentum?",
  uncertainty:
    "At the lower bound the product of the two standard deviations is ℏ/2. Use metres for the position spread before rescaling the momentum.",
  tunnelling:
    "When taking the ratio of transmissions, the original width cancels. The probability decays with twice the amplitude decay rate.",
  "two-state":
    "Find the amplitude on state one using half of the rotation angle. What operation turns that amplitude into a probability?",
  "light-time":
    "Sketch the outward and return paths. Multiplying the speed by the recorded duration gives the length of the entire trip.",
  "lorentz-factor":
    "Square the speed fraction before subtracting it from one. The Lorentz factor should be at least one for the given speeds.",
  dilation:
    "The two ticks are at the same location in the clock’s rest frame. That frame records the shortest time between them.",
  length:
    "The rest length is the largest measured length here. Decide where to put the Lorentz factor to make the moving rod shorter.",
  addition:
    "Add the two speed fractions in the numerator. Which correction in the denominator keeps the result below the speed of light?",
  "rest-energy":
    "The Lorentz factor multiplies rest energy to give total energy. How much of that total would the particle retain at rest?",
  simultaneity:
    "The lab time difference vanishes, leaving only the position term in the time transformation. Pay attention to its minus sign.",
  interval:
    "Convert the separation in space to a light travel time. The proper time follows from a difference of squares and should be shorter than the frame time here.",
  "path-phase":
    "The slab replaces a stretch of vacuum that already contributed to the optical path. Subtract that old contribution after inserting the slab.",
  interference:
    "Compare the wavelength with the slit separation in the same units. That ratio is a small angular spacing in radians. Use the screen distance to get a length.",
  "single-slit":
    "The first minimum occurs when the edge-to-edge path difference is one wavelength. Use matching units before applying the inverse sine.",
  grating:
    "Convert the line density to the distance between neighbouring grooves. Then compare the wavelength to that distance, using one length unit.",
  rayleigh:
    "Use the full aperture diameter with the circular-aperture factor. Convert the wavelength and diameter into matching units before scaling radians to microradians.",
  aperture:
    "The factor 1.22 gives the radius of the central spot when multiplied by wavelength and f-number. What width spans both sides of the centre?",
  "spatial-sampling":
    "First count how many pixels fit into one millimetre. How many equally spaced samples correspond to one cycle at the Nyquist limit?",
  "shot-noise":
    "For a Poisson count, variance equals the mean count. The noise in the denominator is the standard deviation of that count.",
  parallax:
    "Express the parallax in arcseconds first. A parallax of one arcsecond corresponds to one parsec. A smaller angle means a more distant star.",
  luminosity:
    "Imagine a sphere centred on the source. The same total power passes through its whole surface. What area receives that power?",
  wien: "The wavelength of the peak and the temperature have a constant product for this spectrum. Check which length unit appears in the displacement constant.",
  "stellar-radius":
    "Separate the change in radiating surface area from the change in emitted power per unit area. The two effects can work in opposite directions.",
  magnitudes:
    "Source 2 is brighter in the same filter. On the astronomical magnitude scale, decide which source has the smaller numerical magnitude before using the logarithm.",
  transit:
    "The blocked light measures an area fraction. Convert percent to a fraction before taking the square root, then express the radius ratio as a percent.",
  redshift:
    "Calculate the change in wavelength first. Which reference wavelength describes the original line before it shifted?",
  hubble:
    "Read the units of the Hubble constant as speed per megaparsec. The supplied distance already uses megaparsecs.",
};
