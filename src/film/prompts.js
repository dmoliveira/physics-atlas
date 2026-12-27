// The two questions sit just before shots three and six. Keep each prompt
// self-contained so it also works from a transcript or in a muted session.
const question = (prompt, answer, a, b, why) => ({
  prompt,
  answer,
  distractors: [a, b],
  why,
});
export const chapterChecks = [2, 5];
export const prompts = {
  1: [
    question(
      "For a 25 m/s throw on level ground, which second angle gives the same ideal range as 30°?",
      "60°",
      "45°",
      "75°",
      "Range contains sin(2θ). The sines of 60° and 120° are equal. A higher launch trades horizontal speed for extra flight time.",
    ),
    question(
      "Rotate the axes along a frictionless 30° ramp. What fraction of gravity accelerates the block downhill?",
      "One half",
      "About 0.87",
      "All of it",
      "The parallel component is g sin 30° = 0.5g. The normal force balances the perpendicular component g cos 30°.",
    ),
  ],
  2: [
    question(
      "A 1 kg cart at 3 m/s sticks to a stationary 2 kg cart on a level track. What speed do they share?",
      "1 m/s",
      "1.5 m/s",
      "3 m/s",
      "The initial momentum is 3 kg·m/s. With negligible external impulse it becomes the momentum of 3 kg moving at 1 m/s.",
    ),
    question(
      "Two ideal springs with identical stiffness are stretched by the same distance. The second carries four times the mass. What happens to the energy initially stored in the spring?",
      "It stays the same",
      "It quadruples",
      "It halves",
      "The spring stores ½kx². Neither k nor x changes. The extra mass changes the period and the maximum speed.",
    ),
  ],
  3: [
    question(
      "What is the time between successive loudness peaks for 220 and 222 Hz tones?",
      "0.5 s",
      "2 s",
      "1/221 s",
      "Their relative phase advances by two cycles per second. One full beat therefore takes half a second.",
    ),
    question(
      "A string fixed at both ends vibrates in three loops. How many nodes lie strictly between the ends?",
      "Two",
      "Three",
      "Four",
      "Adjacent loops meet at stationary points. Three loops have two internal boundaries. The two end supports are also nodes.",
    ),
  ],
  4: [
    question(
      "An unloaded divider has two 5 kΩ resistors and a 5 V supply. Halve both resistances. What happens to the current?",
      "It doubles",
      "It stays fixed",
      "It halves",
      "Total resistance falls from 10 to 5 kΩ. The supply current rises from 0.5 to 1 mA, even though the midpoint stays at 2.5 V.",
    ),
    question(
      "A discharged 250 µF capacitor charges through 4 kΩ from 5 V. Approximately what voltage does it reach after one second?",
      "3.16 V",
      "2.50 V",
      "5.00 V",
      "RC = 1 s. The capacitor has reached 1 − exp(−1) of its final voltage, about 63.2%.",
    ),
  ],
  5: [
    question(
      "A charge spirals in a uniform magnetic field. If the field doubles at fixed velocity components, how does the axial distance per turn change?",
      "It halves",
      "It doubles",
      "It stays the same",
      "Its axial speed stays fixed. The cyclotron period is inversely proportional to field strength, so there is half as much travel time per turn.",
    ),
    question(
      "A coil rotates twice as fast in the same uniform field. How does the peak magnetic flux through a single turn change?",
      "It stays the same",
      "It doubles",
      "It falls by half",
      "Peak flux is BA for a turn of area A. The flux changes faster, so the peak induced voltage doubles while the peak flux is unchanged.",
    ),
  ],
  6: [
    question(
      "Light crosses from vacuum into a medium of index 1.5 at an oblique angle. Which pair of changes is consistent with refraction?",
      "Lower speed and a smaller angle to the normal",
      "Higher speed and a smaller angle",
      "Lower speed and a larger angle",
      "Speed becomes c/1.5. The sine of the transmitted angle is also divided by 1.5, so the ray bends toward the normal.",
    ),
    question(
      "A converging lens has a focal length of 10 cm. Place an object at 20 cm. What is the signed magnification?",
      "−1",
      "+1",
      "−2",
      "At twice the focal length the image distance equals the object distance. The minus sign in −dᵢ/dₒ records inversion.",
    ),
  ],
  7: [
    question(
      "Halve the equilibrium volume of a fixed amount of ideal gas while keeping its temperature constant. Which product remains fixed?",
      "Pressure × volume",
      "Pressure × temperature",
      "Volume × temperature",
      "The ideal gas law gives pV = nRT. Both n and T are fixed, so the pressure must double.",
    ),
    question(
      "A processor draws 18 W in a 20 °C room. With conductance 1.2 W/K, what is its steady rise above ambient?",
      "15 K",
      "35 K",
      "21.6 K",
      "At equilibrium P = GΔT. Dividing 18 by 1.2 gives 15 K. The absolute reading on the Celsius scale is 35 °C.",
    ),
  ],
  8: [
    question(
      "A steady incompressible stream delivers 4 L/s. The nozzle area falls to one quarter. How much volume passes in five seconds?",
      "20 L",
      "5 L",
      "80 L",
      "The outlet speed compensates for the smaller area. The unchanged rate multiplied by five seconds gives 20 litres.",
    ),
    question(
      "A floating block has density 900 kg/m³ in water of density 1000 kg/m³. What fraction of the block stays above the surface?",
      "10%",
      "90%",
      "100%",
      "Buoyancy balances weight at 90% immersion. The remaining 10% of the volume is above the water.",
    ),
  ],
  9: [
    question(
      "A circular satellite orbit doubles in radius around the same planet. What factor multiplies orbital speed?",
      "1/√2",
      "√2",
      "2",
      "Gravity supplies centripetal acceleration. Solving v²/r = GM/r² gives v = √(GM/r). Higher circular orbits are slower.",
    ),
    question(
      "Two 1 kg masses rotate 1 m from the axis. At a total angular momentum of 2 kg·m²/s, what is their angular speed?",
      "1 rad/s",
      "2 rad/s",
      "0.5 rad/s",
      "Each point mass contributes 1 kg·m² to the moment of inertia. The ratio L/I gives 2/2 = 1 rad/s.",
    ),
  ],
  10: [
    question(
      "A particle starts at rest at the origin under a constant acceleration of 4 m/s². If you halve the simulation step, what is the exact position after 3 s?",
      "18 m",
      "15 m",
      "36 m",
      "The physical trajectory x = ½at² is independent of the step size. Refining forward Euler changes the estimate from 12 to 15 m.",
    ),
    question(
      "In the velocity-first symplectic Euler method, which velocity enters the position update?",
      "The newly updated velocity",
      "The old velocity",
      "The average of the two velocities",
      "First update velocity using the current acceleration. Then advance position with that new velocity. Forward Euler instead uses the old velocity in the position step.",
    ),
  ],
  11: [
    question(
      "An electron is in the second state of a one-dimensional infinite well. Where is its interior probability density exactly zero?",
      "At the centre",
      "At one quarter of the width",
      "Nowhere inside",
      "The wavefunction contains sin(2πx/L). It vanishes at x = L/2, so the squared magnitude also vanishes there.",
    ),
    question(
      "An equal-weight qubit rotates in relative phase from 0° to 180°. Which measurement can distinguish these two states with certainty in the ideal model?",
      "An X-basis measurement",
      "A computational-basis measurement",
      "Either basis",
      "The two states have opposite definite X outcomes. Both give equal probabilities of 0 and 1 when measured along Z.",
    ),
  ],
  12: [
    question(
      "A light clock records 3 µs between two ticks in its rest frame. At relative speed 0.6c, what is the interval between those events in the other frame?",
      "3.75 µs",
      "2.4 µs",
      "5 µs",
      "The Lorentz factor is 1/√(1 − 0.6²) = 1.25. Multiply the proper interval by that factor.",
    ),
    question(
      "Flash B is six light-seconds to the right of A. They are simultaneous in the original frame. In a frame moving right at 0.6c, which flash happens first?",
      "B, by 4.5 s",
      "A, by 4.5 s",
      "They remain simultaneous",
      "For simultaneous events, Δt′ = −γβΔx/c. Substitution gives −1.25 × 0.6 × 6 s = −4.5 s. The sign refers to B minus A.",
    ),
  ],
  13: [
    question(
      "For x = t² in SI units, estimate speed over the interval from 1 to 1.1 s. Which value comes from the two recorded positions?",
      "2.1 m/s",
      "2.0 m/s",
      "1.21 m/s",
      "Subtract the positions 1.21 and 1 m, then divide the 0.21 m displacement by 0.1 s. The instantaneous speed at 1 s is slightly smaller.",
    ),
    question(
      "A sensor reports speed 8 m/s and a heading 120° counterclockwise from east. What is the east component?",
      "−4 m/s",
      "+4 m/s",
      "−6.93 m/s",
      "The cosine is negative in this quadrant. Multiplying 8 by cos 120° gives −4 m/s, meaning 4 m/s west.",
    ),
  ],
  14: [
    question(
      "A 0.5 m pendulum takes 1.42 s per small swing cycle. At the same gravity, what period do you expect at 2 m?",
      "2.84 s",
      "5.68 s",
      "0.71 s",
      "Length grows by a factor of four. Period follows its square root, so a full cycle takes twice as long.",
    ),
    question(
      "At drive ratio one, the normalised response is 1/(2ζ). Which damping ratio brings the response down to one?",
      "0.50",
      "0.25",
      "1.00",
      "Setting the denominator to one gives 2ζ = 1. This statement applies at the specified drive frequency.",
    ),
  ],
  15: [
    question(
      "A logger records 16 samples per second from a 13 Hz sinusoid. What is the magnitude of its lowest apparent frequency?",
      "3 Hz",
      "8 Hz",
      "29 Hz",
      "Subtract the nearest multiple of 16 Hz and take the absolute value. This identifies an aliased frequency. Phase still matters for the actual sequence of values.",
    ),
    question(
      "A signal contains odd multiples of 1 Hz up to 19 Hz. Which sampling rate is strictly above twice its highest frequency?",
      "40 samples/s",
      "38 samples/s",
      "20 samples/s",
      "Twice 19 Hz is 38 Hz. Sampling exactly at that boundary can lose the signal for some phases. The finite set of harmonics here calls for a rate above it.",
    ),
  ],
  16: [
    question(
      "A photodiode has responsivity 0.4 A/W and receives 100 µW. What current flows in the ideal model?",
      "40 µA",
      "250 µA",
      "4 µA",
      "Multiplying responsivity by optical power gives 40 µA. A 50 kΩ transimpedance stage then requests 2 V.",
    ),
    question(
      "A diode model has thermal voltage 25 mV and ideality factor one. What is the dimensionless exponent at 100 mV forward bias?",
      "4",
      "25",
      "0.25",
      "Divide the forward voltage by n times the thermal voltage. Using millivolts for both gives 100/(1 × 25) = 4.",
    ),
  ],
  17: [
    question(
      "A tip load of 2 N deflects a beam by 0.366 mm. What drop do you expect at 4 N within the linear range?",
      "About 0.73 mm",
      "About 0.18 mm",
      "About 2.93 mm",
      "With unchanged geometry and material, tip deflection is proportional to the load. Doubling the rounded original reading gives about 0.73 mm.",
    ),
    question(
      "A 16-tooth gear drives a 32-tooth gear. Ignoring losses, what output torque magnitude follows from 3 N·m at the input?",
      "6 N·m",
      "1.5 N·m",
      "3 N·m",
      "The follower rotates at half the angular speed. Equal transmitted power requires twice the torque magnitude.",
    ),
  ],
  18: [
    question(
      "A 2 m arm and a 1.5 m forearm meet at a right angle. If only the shoulder rotates, what changes?",
      "The tip direction, with reach fixed at 2.5 m",
      "The reach grows to 3.5 m",
      "The reach shrinks to 0.5 m",
      "The two links form a right triangle. Its hypotenuse is 2.5 m. A shoulder rotation moves the entire triangle without changing that length.",
    ),
    question(
      "The position error is +0.5 m. One step multiplies it by 1 − hK with h = 0.1 s and K = 14 per second. What is the next error?",
      "−0.2 m",
      "+0.2 m",
      "−0.7 m",
      "The multiplier is −0.4. The error changes sign and its magnitude falls, so the position crosses the target.",
    ),
  ],
  19: [
    question(
      "A two-slit pattern has 4 mm spacing near its centre. Double the slit separation with the same light and screen distance. What spacing do you expect?",
      "2 mm",
      "4 mm",
      "8 mm",
      "The near-axis separation is λL/d. Doubling the denominator halves the spacing between adjacent bright bands.",
    ),
    question(
      "A grating has 600 lines per millimetre. A 650 nm ray enters normally. Which sine corresponds to the first order?",
      "0.39",
      "0.65",
      "0.26",
      "The spacing is 1/600 mm. The wavelength is 0.00065 mm. Their ratio is 0.39, giving an angle near 23°.",
    ),
  ],
  20: [
    question(
      "A central transit across a uniform star removes 4% of the light. What fraction of the stellar radius is the planet’s radius?",
      "0.20",
      "0.04",
      "0.40",
      "The blocked fraction is an area ratio. Taking the square root of 0.04 gives a radius ratio of 0.20.",
    ),
    question(
      "The maximum of a star’s spectrum per unit wavelength occurs around 724 nm. Which blackbody temperature fits?",
      "4,000 K",
      "8,000 K",
      "2,000 K",
      "Divide the Wien constant, about 2.898 million nm·K, by 724 nm. The result is about 4,000 K.",
    ),
  ],
  21: [
    question(
      "A supply pod is released horizontally from a greater height with the same forward speed and drag time. Why does it travel farther?",
      "It spends longer moving forward",
      "Its initial horizontal speed increases",
      "Gravity now accelerates it horizontally",
      "Starting higher extends flight time. Horizontal velocity decreases exponentially but stays positive, so extra time adds range.",
    ),
    question(
      "At landing, the pod moves about 8.58 m/s forward and 15.37 m/s downward. Which speed should be compared with the 18.5 m/s limit?",
      "About 17.6 m/s",
      "About 24.0 m/s",
      "About 6.8 m/s",
      "The two velocity components are perpendicular. The square root of the sum of their squares gives about 17.6 m/s, within the model’s speed budget.",
    ),
  ],
  22: [
    question(
      "A 3.3 V converter is fed a waveform that peaks at 3.92 V. If you only increase the sampling rate, what happens to those peaks?",
      "They still clip",
      "They become measurable above 3.3 V",
      "They become negative",
      "Sampling faster improves time resolution. It cannot extend the voltage range. Lowering gain can bring the peaks back inside the rail.",
    ),
    question(
      "An ideal six-bit converter divides a 3.3 V range into equal intervals. How wide is one interval?",
      "About 51.6 mV",
      "About 12.9 mV",
      "About 0.81 mV",
      "There are 2⁶ = 64 intervals. Dividing 3.3 V by 64 gives 0.0515625 V. Increasing the word length to eight bits would divide that width by four.",
    ),
  ],
  23: [
    question(
      "A controller switches to boost at 48 °C and uses a 4 °C gap before returning to cruise. At which temperature does it switch back while cooling?",
      "44 °C",
      "48 °C",
      "52 °C",
      "The lower threshold is 48 − 4 = 44 °C. This gap gives hysteresis, reducing repeated switching near a single threshold.",
    ),
    question(
      "The fan consumes more power in cruise after a controller change. How could total fan energy still decrease?",
      "Less time in boost saves more than the extra cruise energy",
      "Only peak power matters",
      "Energy must always rise with cruise power",
      "Energy is accumulated power over time. A change in the temperature trajectory can shorten the high-power intervals enough to reduce the total area.",
    ),
  ],
  24: [
    question(
      "A telescope’s diameter triples at the same exposure time. Under the photon-noise model, how does the signal-to-noise ratio change?",
      "It triples",
      "It grows ninefold",
      "It stays fixed",
      "The area and expected photon count multiply by nine. The signal-to-noise ratio in this model scales as the square root of the count.",
    ),
    question(
      "A two-hour observation uses a 10 s exposure and 5 s of overhead per image. Four identical visits are planned. How many frames are recorded?",
      "1,920",
      "2,880",
      "480",
      "Each visit allows 7,200/15 = 480 complete frames. Four visits require 1,920 frames, so storage and observing cost matter even with a clean signal.",
    ),
  ],
  25: [
    question(
      "A gauge has a single-reading spread of 2 mm. If errors are independent, what standard error remains after 64 readings?",
      "0.25 mm",
      "0.5 mm",
      "0.03125 mm",
      "The spread of the average is 2/√64 = 0.25 mm. The known fixed offset is a separate contribution that averaging leaves in place.",
    ),
    question(
      "A sensor follows y = 2x + 5, with y in millivolts and x in centimetres. What position produces 55 mV?",
      "25 cm",
      "27.5 cm",
      "30 cm",
      "Subtract the intercept first. The remaining 50 mV corresponds to 25 cm at 2 mV per centimetre.",
    ),
  ],
  26: [
    question(
      "At series resonance, a 5 V RMS supply drives a 20 Ω resistor with ideal inductance and capacitance. What is the RMS current?",
      "0.25 A",
      "4 A",
      "0.125 A",
      "At resonance the voltage drops across the ideal coil and capacitor cancel. Divide the 5 V supply by the 20 Ω resistance.",
    ),
    question(
      "A 10 V RMS source drives 2 A RMS with current lagging by 60°. What is the mean power?",
      "10 W",
      "20 W",
      "40 W",
      "Apparent power is 20 VA. The cosine of sixty degrees is one half, giving a real power of 10 W.",
    ),
  ],
  27: [
    question(
      "A rod starts with a single sine mode. At one time constant, what fraction of its original temperature excess remains?",
      "About 37%",
      "About 63%",
      "Exactly 50%",
      "The remaining fraction is exp(−1), approximately 0.368. The other 63% of the original excess has decayed.",
    ),
    question(
      "A tracer spreads freely along one dimension with constant diffusivity. Its width is 4 mm after four seconds. What is the width after sixteen seconds?",
      "8 mm",
      "16 mm",
      "64 mm",
      "The standard deviation is proportional to the square root of time. Multiplying time by four doubles the width.",
    ),
  ],
  28: [
    question(
      "A vacuum plane wave doubles its electric field amplitude at the same frequency. What happens to its average intensity?",
      "It quadruples",
      "It doubles",
      "It stays fixed",
      "The magnetic field amplitude also doubles. The mean energy flux is proportional to the square of the electric field amplitude.",
    ),
    question(
      "A pulse reflects from a 50 Ω load on an ideal 50 Ω cable. What voltage reflection coefficient should you expect?",
      "Zero",
      "Positive one",
      "Negative one",
      "The numerator is the difference of the load and line impedances. It vanishes for a matched load, so there is no returning pulse.",
    ),
  ],
};
export function filmQuestions(id) {
  const questions = prompts[id];
  return questions.map((q, i) => {
    const options = q.distractors.slice();
    const correct = (id * 7 + i + Math.floor(id / 5)) % 3;
    options.splice(correct, 0, q.answer);
    const chapter = chapterChecks[i];
    return { ...q, options, correct, chapter, key: id + "-" + chapter };
  });
}
export const validCheckpoints = Object.keys(prompts).flatMap((id) =>
  filmQuestions(Number(id)).map((q) => q.key),
);
