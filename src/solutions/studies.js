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
};
