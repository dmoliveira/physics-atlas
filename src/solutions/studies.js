// The order of the options sets the initial run. Each value is passed to
// the same complete program in the browser and in the downloaded file.
export const studies = {
  1: {
    title: "How far does a discrete launch travel?",
    lesson: "projectiles",
    question:
      "At 20 m/s, a 30° shot and a 60° shot have the same ideal range. Predict which goes farther in the simulation. What happens to the difference when you double the update rate?",
    label: "Updates per second",
    options: [
      [60, "60 Hz"],
      [120, "120 Hz"],
      [240, "240 Hz"],
    ],
    reasoning:
      "The exact flight lasts 2v sin θ/g. Multiplying by v cos θ gives v² sin(2θ)/g. The ideal range of both shots is 35.31 m. The loop advances height with the velocity at the start of each step. Gravity slows the ball during that step, so the loop adds too much height. The error in flight time is close to one step. That extra time adds more distance at 30° because the horizontal speed is higher.",
    next: "Plot the excess at 45° for all three rates. Replace the height update with y += vy × dt − g × dt²/2 in your own copy, including the ground check. How much error remains from linear interpolation?",
  },
  2: {
    title: "Where does the collision energy go?",
    lesson: "collision",
    question:
      "A 2 kg cart moving at +4 m/s meets a 3 kg cart at −1 m/s. Both outcomes conserve momentum. Predict which one leaves the carts moving together and how much kinetic energy they lose.",
    label: "Collision",
    options: [
      [0, "Latch together"],
      [0.5, "Half the approach speed"],
      [1, "Perfectly elastic"],
    ],
    reasoning:
      "The total momentum is 8 − 3 = 5 kg·m/s. The centre of mass moves at 1 m/s. If the carts stick, the final kinetic energy is ½ × 5 × 1² = 2.5 J. The initial value was 17.5 J. The missing 15 J can appear as deformation, internal energy and sound. In the elastic case the relative speed of 5 m/s reverses, giving final speeds −2 and +3 m/s. Their combined energy is still 17.5 J.",
    next: "Select the energy lost column. Compare the same impact at restitution 0, 0.5 and 1. Which fraction of the original 15 J loss remains at 0.5?",
  },
  3: {
    title: "Can a microphone resolve the beats?",
    lesson: "beats",
    question:
      "Two equal tones at 220 and 223 Hz create a slow variation in loudness. Predict the rate, then choose a longer averaging window. How many samples will cover one beat?",
    label: "Tone pair and window",
    options: [
      [0, "220 + 223 Hz · 20 ms"],
      [1, "220 + 225 Hz · 20 ms"],
      [2, "220 + 223 Hz · 200 ms"],
    ],
    reasoning:
      "Squaring the sum produces two self terms and a cross term. Averaging away the rapid oscillations leaves roughly 1 + cos(2πΔf t). For Δf = 3 Hz the beat period is ⅓ s. At 8 kHz that spans about 2667 samples, or nearly 17 short windows. With a 200 ms window there are fewer than two averages per beat. The sampled envelope can look like a slower oscillation.",
    next: "Check the detected rate against the tone difference. At five beats per second, what averaging interval would give ten readings per beat? Compare it with the 20 ms setting.",
  },
  13: {
    title: "Test the point you held back",
    lesson: "measurement-error",
    question:
      "Fit the straight line using measurements at 10 and 30 cm. How many counts should a 20 cm target produce? Leave the middle point out of the fit so it can test the prediction.",
    label: "Reading at 30 cm",
    options: [
      [628, "628 counts"],
      [626, "626 counts"],
      [630, "630 counts"],
    ],
    reasoning:
      "The two endpoints give (628 − 228)/(30 − 10) = 20 counts per cm. The intercept is 28 counts. At 20 cm the line predicts 428, leaving a residual of +1 count. Inverting gives (548 − 28)/20 = 26 cm. A two-count change in the new reading changes the distance by 0.10 cm. Changing a calibration point can also move the line itself.",
    next: "Compare the middle residual with the two perturbed endpoints. A zero residual at all three distances is possible. What would you need to measure before using this calibration at 80 cm?",
  },
  14: {
    title: "Find the vibration limit",
    lesson: "resonance",
    question:
      "A motor shakes a 1 kg instrument on a 100 N/m spring. The support must keep displacement below 3 cm at its natural frequency. Which of the three damping ratios first meets that requirement?",
    label: "Damping ratio",
    options: [
      [0.05, "0.05"],
      [0.2, "0.20"],
      [0.7, "0.70"],
    ],
    reasoning:
      "The natural angular frequency is √(100/1) = 10 rad/s. At this drive rate the spring and inertia terms cancel, so a 1 N force produces 1/(2ζk) metres. The three amplitudes are 10, 2.5 and about 0.71 cm. A ratio of 0.2 is the smallest of the three that passes. For low damping the peak occurs at ω₀√(1 − 2ζ²), slightly below the natural frequency.",
    next: "Inspect the phase lag at 10 rad/s. Then move to the largest displacement. Does the phase at the amplitude maximum stay at 90° as damping increases?",
  },
  4: {
    title: "Time a voltage threshold",
    lesson: "rc",
    question:
      "A 5 V step charges a capacitor through a resistor. If you halve the resistance and double the capacitance, does a 3 V detector fire earlier? Compare the voltage traces and the two initial currents.",
    label: "Sampling interval",
    options: [
      [100, "100 ms"],
      [25, "25 ms"],
      [5, "5 ms"],
    ],
    reasoning:
      "Both 4 kΩ × 250 µF and 2 kΩ × 500 µF give τ = 1 s. At one second the capacitor has reached 5(1 − e⁻¹) ≈ 3.16 V. At three seconds it reaches 4.75 V. The initial current is 5 V divided by the resistance, so the smaller resistor doubles it from 1.25 to 2.50 mA. The voltage reaches 3 V at −τ ln(0.4) ≈ 0.9163 s. The first sample above that value can arrive nearly one full sample interval later.",
    next: "Inspect the first qualifying sample at each interval. Estimate the largest possible delay for a 2 ms interval. In your program, interpolate between the samples on either side of the threshold.",
  },
  5: {
    title: "Follow a particle for two turns",
    lesson: "gyration",
    question:
      "Start at the origin with transverse velocity +4 m/s along x and 0.5 m/s along the field. The magnetic field points along +z. Which way will a positive charge turn? What changes if the charge reverses?",
    label: "Charge per mass",
    options: [
      [1, "+1 C/kg"],
      [-1, "−1 C/kg"],
    ],
    reasoning:
      "The initial magnetic force points along −y for positive charge. With B = 2 T the rotation rate has magnitude 2 rad/s. The period is π s and the radius is 4/2 = 2 m. Rotating each velocity by the same angle preserves speed. The code also integrates the change in position during each rotation. A forward Euler velocity step would add a perpendicular vector, increasing the squared speed on every step.",
    next: "Compare y and vy at a quarter turn and the radius after two turns. Double the field in the downloaded program. Predict the new radius and the axial distance per turn.",
  },
  6: {
    title: "When does the transmitted ray disappear?",
    lesson: "critical",
    question:
      "Trace a ray from vacuum into glass of refractive index 1.5, then reverse the materials. At 60° incidence, can a ray still travel across the boundary in both directions?",
    label: "Travel direction",
    options: [
      [0, "Vacuum into glass"],
      [1, "Glass into vacuum"],
    ],
    reasoning:
      "Snell’s law gives sin θ₂ = n₁ sin θ₁/n₂. At 30° the vacuum-to-glass calculation gives sin θ₂ = 1/3 and θ₂ ≈ 19.47°. For the reverse materials the same incidence gives θ₂ ≈ 48.59°. At 60° inside the glass the required sine is about 1.30, outside the possible range. Total internal reflection begins beyond arcsin(1/1.5) ≈ 41.81°. A blank entry marks this outcome.",
    next: "Compare the required sine at 40° and 45° for the glass-to-vacuum case. Refine the angular step in your copy until the last transmitted ray is within 0.1° of the critical angle.",
  },
  15: {
    title: "Separate two tones in a finite record",
    lesson: "leakage",
    question:
      "The first tone has amplitude 1 and the second has amplitude 0.2. Where should the peaks appear in a one-second recording? Move the second tone halfway between bins and compare the two windows.",
    label: "Frequencies and duration",
    options: [
      [0, "64 and 101 Hz · 1 s"],
      [1, "64 and 101.5 Hz · 1 s"],
      [2, "100.25 and 101 Hz · 2 s"],
      [4, "100.25 and 101 Hz · 4 s"],
    ],
    reasoning:
      "A record of duration T has bin spacing 1/T. The first run fits a whole number of cycles for both tones. A half-bin shift spreads the second tone’s projection across many frequencies. For positive bins away from DC and Nyquist, divide twice the complex magnitude by the sum of the window weights. The Hann window reduces distant leakage and broadens the main lobe. Two nearby tones can still overlap when the bin spacing is smaller than their separation.",
    next: "Compare the last two runs, where the tones are 0.75 Hz apart. Inspect the 101 Hz bin and its neighbours. Can you distinguish the weaker tone from the skirt of the stronger one in each window?",
  },
  16: {
    title: "Recover power from a digital code",
    lesson: "photodiode",
    question:
      "A light meter reads 0.02 V too high before conversion. Predict the equivalent power error at 100 µW. Can the same correction recover the true input after the converter reaches full scale?",
    label: "Voltage offset",
    options: [
      [0.02, "20 mV"],
      [0, "0 mV"],
      [0.05, "50 mV"],
    ],
    reasoning:
      "A responsivity of 0.4 A/W and a resistance of 50 kΩ give 0.02 V per µW. The 20 mV offset therefore represents 1 µW. A 12-bit converter has 4096 bins across 3.3 V. Using the centre of each bin gives a voltage estimate with at most half a bin of rounding error inside the range. Above full scale the code stays at 4095. Subtracting an offset cannot recover the lost information.",
    next: "Plot the corrected error. Check it at 100 and 180 µW, then change the offset. How would you choose a resistance that would keep a 200 µW input below 3.3 V with a 20 mV offset?",
  },
  7: {
    title: "How long does a processor take to warm up?",
    lesson: "cooling",
    question:
      "A 12 W device starts at room temperature. Its heat capacity is 80 J/K and its cooling coefficient is 0.6 W/K. At what temperature rise does all the input power leave as heat?",
    label: "Integration step",
    options: [
      [1, "1 second"],
      [2, "0.5 seconds"],
      [4, "0.25 seconds"],
    ],
    reasoning:
      "Initially there is no cooling, so the rise starts at 12/80 = 0.15 K/s. For a rise ΔT, cooling removes 0.6ΔT watts. Equating this to the input gives 20 K. The time constant is 80/0.6 ≈ 133 s. The exact rise is 20(1 − exp(−t/133.33)) K. One time constant gets the block about 63% of the way to equilibrium. Compare this curve with the stepwise energy balance.",
    next: "Plot the error and halve the time step. Does the maximum error also halve? A real processor has several materials and a changing load. Which parts of the model would you change first?",
  },
  8: {
    title: "Calibrate a pressure-based flow sensor",
    lesson: "bernoulli",
    question:
      "Water flows through a horizontal duct that narrows from 20 to 10 cm². At 2 m/s inlet speed, estimate the flow and pressure drop. How will a loss of mechanical energy affect your estimate?",
    label: "Loss coefficient",
    options: [
      [0, "0 · ideal flow"],
      [0.3, "0.3"],
      [0.8, "0.8"],
    ],
    reasoning:
      "The inlet area is 0.002 m², so 2 m/s gives 0.004 m³/s, or 4 L/s. Continuity doubles the outlet speed to 4 m/s. The ideal pressure drop is ½ × 1000 × (4² − 2²) = 6000 Pa. A loss coefficient K adds Kρv₂²/2 to that drop. A sensor calibrated for the ideal pipe then infers a larger flow from the same true flow. The straight line against squared speed survives if K stays constant.",
    next: "Take the 2 m/s and 4 m/s readings. What multiple relates the drops? Invert the calibration using the slope from a run with losses, and test the corrected flow at a third speed.",
  },
  9: {
    title: "Measure an orbit from its projection",
    lesson: "orbit",
    question:
      "A circular orbit looks elliptical when viewed at an angle. Will changing the viewing inclination alter the period you measure? Predict the slope of log period against log radius.",
    label: "Inclination to the image plane",
    options: [
      [0, "0°"],
      [45, "45°"],
      [80, "80°"],
    ],
    reasoning:
      "At radius r the speed is √(GM/r) and the period is 2πr divided by that speed. Substituting gives P ∝ r³ᐟ². Taking logarithms turns this into a line of slope 1.5. The program fits the slope using the centred sums of products and squares. At 12,000 km and 45° inclination the apparent minor radius is 12,000 cos 45° ≈ 8485 km. The actual radius and the period stay fixed.",
    next: "Compare the projected radius at 0° and 80°. If you accidentally substitute the minor radius into the period formula, what fraction of the true period would you predict?",
  },
  17: {
    title: "Rotate a beam without adding material",
    lesson: "cantilever",
    question:
      "A 20 mm wide, 10 mm deep beam projects 0.4 m from a fixed support. Under a 2 N end load, how will the tip deflection change when you turn the section through 90°?",
    label: "Initial section depth",
    options: [
      [10, "10 mm"],
      [15, "15 mm"],
      [20, "20 mm"],
    ],
    reasoning:
      "The second moment of area is bh³/12 about the neutral axis. The original dimensions in metres give I ≈ 1.667 × 10⁻⁹ m⁴. Turning the section doubles the depth and halves the width, multiplying I by four with the same mass. For a 70 GPa modulus, FL³/(3EI) gives 0.366 mm initially and about 0.0914 mm after rotation. This calculation assumes a slender beam, small deflection and an ideal clamp.",
    next: "Change the initial depth and compare the two slopes. Find the depth that would make a rotation irrelevant. What additional information would you need to predict failure under a larger load?",
  },
  18: {
    title: "Track a target with a late measurement",
    lesson: "loop-stability",
    question:
      "A robot starts at zero and aims for 1 m. At a gain of 4 per second and a 0.1 s update interval, predict its first three positions. How does a 1 m/s speed limit change them?",
    label: "Feedback gain",
    options: [
      [4, "4 per second"],
      [12, "12 per second"],
      [21, "21 per second"],
    ],
    reasoning:
      "For unrestricted velocity, each update multiplies the position error by 1 − 0.1K. With K = 4 this gives positions 0.4, 0.64 and 0.784 m. A speed limit of 1 m/s allows just 0.1 m per step. At K = 12 the unrestricted error alternates sign and decays. At K = 21 its magnitude grows. A one-step delay makes the new correction depend on the previous error, which can keep the robot moving after it has reached the target.",
    next: "Choose the unrestricted error, then the delayed error. At which gain does the speed limit keep the motion bounded while a delayed reading prevents it from staying within 2 cm of the target?",
  },
  10: {
    title: "A one-line change to the integrator",
    lesson: "symplectic",
    question:
      "A mass oscillates without damping. Start at x = 1 with v = 0, unit mass and unit stiffness. Both algorithms take the same number of steps. Which one keeps the energy closer to 0.5 J after 100 seconds?",
    label: "Time step",
    options: [
      [5, "0.2 s"],
      [10, "0.1 s"],
      [20, "0.05 s"],
    ],
    reasoning:
      "Forward Euler sets x′ = x + hv and v′ = v − hx. Adding their squares cancels the cross terms and multiplies energy by 1 + h² on every step. Even a small error grows over hundreds of iterations. Symplectic Euler uses the updated velocity in the position step. For this oscillator and 0 < h < 2, its energy oscillates in a bounded band around the expected value.",
    next: "Switch to forward energy. At h = 0.1 s, compare the last row to 0.5 × 1.01¹⁰⁰⁰. Then halve the step. Which method benefits most over this interval?",
  },
  11: {
    title: "Count detections near a node",
    lesson: "well",
    question:
      "An electron occupies one stationary state in a 2 nm box. Sketch the density for n = 2. How many detections do you expect in a finite bin next to the central node?",
    label: "State",
    options: [
      [2, "n = 2"],
      [1, "n = 1"],
      [3, "n = 3"],
    ],
    reasoning:
      "Draw a trial position uniformly across the box and accept it with probability sin²(nπx/L). Half the proposals pass on average. Normalising the accepted positions gives density 2 sin²(nπx/L)/L. Divide each count by the sample size and bin width to estimate that density. Integrating the exact curve across each bin gives the mean density used for the comparison. The probability is zero at the node itself, but the bin also contains nearby points.",
    next: "Compare observed and expected hits next to x = 1 nm for the second state. Change the fixed seed, then increase the sample size in the downloaded program. Which difference shrinks most reliably?",
  },
  12: {
    title: "When is the low-speed clock estimate accurate?",
    lesson: "dilation",
    question:
      "A light pulse leaves the lower mirror of a moving clock and returns to it after a proper interval of 3 µs. Predict the duration in the laboratory at 0.6c. Where does the approximation 1 + β²/2 first miss by more than 1%?",
    label: "Proper tick",
    options: [
      [3, "3 µs"],
      [6, "6 µs"],
      [12, "12 µs"],
    ],
    reasoning:
      "Emission and return occur at the same place in the clock frame. In the lab they occur at different positions, so the two events require synchronised lab clocks to measure the interval. At β = 0.6 the factor γ = 1/√(1 − β²) is 1.25. The laboratory interval is 3.75 µs. The approximation gives 1.18, which is 5.6% low. The program reports the first sampled speed above the 1% error limit.",
    next: "Change the proper tick and plot relative error. Does the threshold move? Try a finer speed grid and check γ(0). In your own copy, call the factor function with β = 1 and examine the error.",
  },
  19: {
    title: "Balance diffraction against light collection",
    lesson: "aperture",
    question:
      "For a 50 mm lens and 4 µm pixels, choose the smallest opening that keeps the diameter of the first dark ring within two pixels. Will the same setting work for red and blue light?",
    label: "Wavelength",
    options: [
      [550, "550 nm · green"],
      [450, "450 nm · blue"],
      [650, "650 nm · red"],
    ],
    reasoning:
      "The ideal Airy diameter is 2.44λN, where N is the f-number. At 550 nm and f/4 the diameter is 5.37 µm, or 1.34 pixels. At f/8 it is 2.68 pixels. Of the four settings f/2, f/4, f/8 and f/16, f/4 is the smallest opening that passes. The table also includes intermediate stops. Since pupil area scales as 1/N², each doubling of N admits one quarter as much light at fixed exposure.",
    next: "Try f/5.6 at each wavelength. Which wavelengths meet the limit? How would you test the effects of defocus, lens aberrations and a broad spectrum on the real image?",
  },
  20: {
    title: "Fold five passages of a planet",
    lesson: "transit",
    question:
      "A 700,000 km radius star loses 1% of its light during a full transit. Estimate the planet’s radius. What will the averaged dip look like if the period you use for folding is a little too long?",
    label: "Period used for folding",
    options: [
      [0, "Measured period"],
      [20, "20 minutes too long"],
      [-30, "30 minutes too short"],
    ],
    reasoning:
      "For a dark disk fully inside a uniformly bright star, depth is the ratio of the two areas. Taking the square root of 0.01 gives a radius ratio of 0.1, or about 70,000 km. The simulated record contains five three-hour events sampled every ten minutes. A flux threshold locates them. Estimate the period from the first and last centres, then align and average samples at the same phase. An error of 20 minutes per orbit shifts the fifth event by 80 minutes relative to the first.",
    next: "Compare the width and position of the folded dip for the three trial periods. A grazing planet covers less area and the stellar limb can be darker. How would those effects change the radius inferred from a single depth?",
  },
  21: {
    title: "Can one point move an entire calibration?",
    lesson: "line-fit",
    question:
      "The sensor has five reference positions between 0 and 40 cm. Fit a straight line to the readings. Predict the position corresponding to 55 mV. Which part of the calibration changes when only the last voltage rises by 10 mV?",
    label: "Change at 40 cm",
    options: [
      [0, "Original readings"],
      [10, "Add 10 mV"],
      [-10, "Subtract 10 mV"],
    ],
    reasoning:
      "The original mean position is 20 cm and the mean signal is 45 mV. The centred products sum to 2000 cm·mV and the squared distances sum to 1000 cm². This gives 2 mV/cm and an intercept of 5 mV. Invert the line to obtain (55 − 5)/2 = 25 cm. Adding 10 mV at 40 cm increases the centred products by 20 × 10 and the mean voltage by 2 mV. The new line is 2.2x + 3, giving about 23.64 cm for the same signal.",
    next: "Plot the residuals. Repeat the change at the 20 cm mark in your own program. Which reading can shift the intercept while leaving the slope fixed?",
  },
  22: {
    title: "How sharp is the resonance?",
    lesson: "series-resonance",
    question:
      "A resistor, coil and capacitor share a 5 V RMS supply. Predict the frequency of greatest current. At what current does the resistor dissipate exactly half of its peak power?",
    label: "Series resistance",
    options: [
      [20, "20 Ω"],
      [10, "10 Ω"],
      [40, "40 Ω"],
    ],
    reasoning:
      "For 10 mH and 10 µF, the resonance is 1/(2π√(LC)) ≈ 503.29 Hz. With 20 Ω the peak current is 0.25 A. The resistor absorbs I²R, so half power occurs at 0.25/√2 ≈ 0.177 A. At these frequencies the net reactance equals +R or −R. Solving both quadratic equations gives about 368.70 Hz and 687.01 Hz. Their difference is R/(2πL). The resonance is their geometric mean.",
    next: "Display the coil and capacitor voltages at resonance with 10 Ω. Why can each exceed 5 V? Then compare the bandwidths at 10, 20 and 40 Ω.",
  },
  23: {
    title: "Test a heat solver against a known curve",
    lesson: "diffusion-step",
    question:
      "A rod starts with a half-sine temperature profile and a centre 40 K above ambient. Its ends stay at ambient. How close should the numerical centre reading be to the exact result after 40 seconds?",
    label: "Grid spacing",
    options: [
      [4, "4 mm"],
      [2, "2 mm"],
      [1, "1 mm"],
    ],
    reasoning:
      "The exact amplitude falls as 40 exp(−απ²t/L²). With L = 40 mm and α = 4 mm²/s, the centre has about 14.91 K left after 40 s. For a 0.1 s step the update ratio is 0.4/h² when h is in millimetres. At 1 mm it is 0.4, within the one-half limit. Using a second array ensures that every neighbour comes from the previous time. The time and space errors can have opposite signs, so the signed error may cross zero as the grid changes.",
    next: "Compare the 2 mm and 1 mm runs. Halve the time step in the source file and double the number of steps to keep 40 s of simulated time. What happens to the centre error?",
  },
  24: {
    title: "Locate a cable mismatch from an echo",
    lesson: "reflection-coefficient",
    question:
      "A short 1 V pulse leaves a source on a lossless 50 Ω line. The source records a second pulse 300 ns later. Estimate the distance to the discontinuity and explain what the sign of the return reveals.",
    label: "Load resistance",
    options: [
      [25, "25 Ω"],
      [50, "50 Ω"],
      [100, "100 Ω"],
      [0, "Short circuit"],
    ],
    reasoning:
      "At 2 × 10⁸ m/s a 300 ns round trip covers 60 m, so the load is 30 m away. Divide the returned amplitude by the incident amplitude to obtain Γ. For a 25 Ω load the coefficient is −1/3. For 100 Ω it is +1/3. The line carries the same fraction of the incident power back in either case. A matched load returns no pulse, leaving the distance unknown from this trace alone.",
    next: "Try a short circuit, then change the programmed pulse duration to 320 ns. The returning pulse overlaps the outgoing one. How could you isolate the echo if you know the incident waveform?",
  },
};
