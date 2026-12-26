import delivery from "./models/1.js";
import receiver from "./models/2.js";
import cooling from "./models/3.js";
import transit from "./models/4.js";

// Controls are [quantity, unit, low, high, step]. The first three
// experiments illustrate a trade-off. The solution is opened on request.
export const capstones = [
  {
    title: "Land a supply pod",
    blurb:
      "Can a drone release a parcel that clears a ridge, reaches a small pad and arrives slowly enough?",
    brief:
      "A drone flying level releases a package with no vertical speed. The centre of the pad is 36 m from the release point. The parcel must pass a height check at 20 m. Use a linear drag model to balance range against arrival speed.",
    controls: [
      ["Release height", "m", 16, 34, 1],
      ["Forward speed", "m/s", 16, 26, 0.5],
      ["Drag time τ", "s", 2, 6, 0.25],
    ],
    presets: [
      ["Short flight", 18, 20, 4],
      ["Higher release", 22, 20, 4],
      ["More drag", 22, 23, 2],
    ],
    solution: [22, 23, 2.5],
    model: delivery,
    goals: [
      [
        "Landing position",
        "m",
        "35 to 37 m",
        "Raise the release point to stay airborne longer or increase forward speed.",
      ],
      [
        "Height at 20 m",
        "m",
        "At least 14 m",
        "A faster parcel reaches the checkpoint sooner. Compare heights at the same distance.",
      ],
      [
        "Arrival speed",
        "m/s",
        "At most 18.5 m/s",
        "A shorter drag time slows both velocity components. Recheck the landing position.",
      ],
    ],
    theory: [
      [
        "Separate the axes",
        "The only vertical force at release is weight. As the pod moves, drag adds an acceleration opposite to its velocity. Each component loses the same fraction per unit time. Smaller τ means stronger drag.",
        "dvₓ/dt = −vₓ/τ   ·   dvᵧ/dt = −g − vᵧ/τ",
      ],
      [
        "Find the ground crossing",
        "Let h be the release height, u the forward speed and q = τ(1 − exp(−t/τ)). Then x = uq. The code brackets the positive time at which the height reaches zero, then halves the interval 56 times. This keeps the landing estimate independent of the animation rate.",
        "y = h − gτ(t − q)",
      ],
      [
        "Check speed as well as range",
        "The eastward velocity is u exp(−t/τ). The vertical component is −gq. Combine the two at landing. For the height check use t = −τ ln(1 − 20/(uτ)). The dashed checkpoint records altitude without changing the path.",
        "v = √(vₓ² + vᵧ²)",
      ],
    ],
    example:
      "Release at 22 m and 23 m/s with τ = 2.5 s. After 2.464 s the components are 8.584 m/s east and 15.372 m/s down. The pod lands 36.04 m away at 17.61 m/s. Its earlier checkpoint height was 17.12 m.",
    limits:
      "The model assumes still air, a point mass, constant g = 9.81 m/s² and linear drag. It ignores rotation, deployment forces and impacts with terrain. The limits are classroom targets.",
    tasks: [
      "Predict which way the landing moves if you halve the drag time. Explain the change in flight time.",
      "Save two trials with the same height and speed. Vary only drag. Plot the paths from the CSV files.",
      "Find a passing setup. Increase the release speed by 0.5 m/s. State which condition has the smallest margin.",
    ],
    losses:
      "Try replacing linear drag with a force proportional to speed squared. Compare a numerical solution with the analytic trajectory at low speeds.",
    lessons: ["vectors", "projectiles", "kinetic", "damping"],
    labs: [1, 13],
    project: 1,
    sources: [
      [
        "City College of New York · Motion with linear drag",
        "https://hedberg.ccnysites.cuny.edu/PHYS351/FALL-2023/notes-pdf/Mechanics-forces-and-motion-2d.pdf",
      ],
    ],
  },
  {
    title: "Read a flickering beacon",
    blurb:
      "Capture a 27 Hz light signal without clipping it or exceeding the data budget.",
    brief:
      "A photodiode observes 80 + 60 sin(2π × 27t) microwatts. Its responsivity is 0.4 A/W. A current-to-voltage amplifier drives a 3.3 V analogue-to-digital converter. Choose the resistance, sampling rate and word size for a 720 bit/s link.",
    controls: [
      ["Sample rate", "Hz", 32, 160, 4],
      ["Gain resistance", "kΩ", 10, 100, 2],
      ["ADC word", "bits", 6, 12, 1],
    ],
    presets: [
      ["Aliased", 36, 30, 12],
      ["Clipped", 108, 70, 12],
      ["Coarse steps", 84, 56, 6],
    ],
    solution: [84, 56, 8],
    model: receiver,
    goals: [
      [
        "Samples per cycle",
        "",
        "At least 3",
        "Use at least three samples per input cycle. This is stricter than the ideal Nyquist limit.",
      ],
      [
        "Analogue peak",
        "%",
        "80 to 100% of the rail",
        "Increase the gain to use more of the input range. Above 100% the converter clips.",
      ],
      [
        "Voltage step",
        "mV",
        "At most 13 mV",
        "Each additional bit halves the step. Check the data rate again.",
      ],
      [
        "Payload rate",
        "bit/s",
        "At most 720 bit/s",
        "Multiply samples per second by bits per sample. Spend the bit budget on both timing and resolution.",
      ],
    ],
    theory: [
      [
        "Convert light to voltage",
        "The photodiode delivers 8 to 56 microamps. At the peak, each kilohm gives 56 mV. Check the analogue peak even if no digital sample happens to land exactly on it.",
        "I = 0.4 P   ·   V = IR",
      ],
      [
        "Look for a false frequency",
        "At 36 samples per second, an input of 27 Hz has the same samples as a 9 Hz sine with a phase change. Sampling above 54 Hz avoids folding this single tone. This task asks for at least three points per period.",
        "fᵃ = |f − round(f / fₛ) fₛ|",
      ],
      [
        "Budget the bits",
        "An N-bit converter has 2ᴺ bins. The simulation assigns a code by rounding down and reports the midpoint of that bin. A clipped input can have an error larger than half a step.",
        "ΔV = 3.3 V / 2ᴺ   ·   data rate = N fₛ",
      ],
    ],
    example:
      "At 56 kΩ the maximum signal is 3.136 V, about 95.03% of the rail. Eight bits give 256 levels with 12.891 mV per step. At 84 Hz this uses 672 bits each second and samples the 27 Hz signal 3.11 times per cycle.",
    limits:
      "The photodiode and amplifier are ideal and the plotted voltage is a magnitude. The link packs bits without headers. The first and last dots mark both ends of a quarter-second window. Do not count the shared endpoint twice.",
    tasks: [
      "Predict the sampled frequency for a 36 Hz clock. Compare the analogue wave with the sample markers.",
      "Save two settings that differ only in gain. Use the CSV error column to distinguish clipping from rounding.",
      "Meet all four goals. Explain whether increasing the word length by one bit still fits the link.",
    ],
    losses:
      "Add a second sinusoid at 43 Hz. Predict its alias before changing the sampler. Design a low-pass filter and explain which information it discards.",
    lessons: ["photodiode", "sampling", "quantisation", "bins"],
    labs: [15, 16],
    project: 15,
    sources: [
      [
        "Analog Devices · Sampling rate and aliasing",
        "https://www.analog.com/en/resources/glossary/sampling-rate.html",
      ],
      [
        "The Scientist and Engineer’s Guide to DSP · Sampling and quantisation",
        "https://www.dspguide.com/ch3.htm",
      ],
    ],
  },
  {
    title: "Cool a compute node",
    blurb:
      "Tune a two-speed fan controller under a changing workload and a fixed energy allowance.",
    brief:
      "A processor runs two identical cycles, each with 100 seconds at 64 W and 50 seconds at 12 W. The board starts at room temperature, 24 °C. Keep the temperature down without repeatedly switching the fan or leaving it at full duty.",
    controls: [
      ["Boost threshold", "°C", 36, 64, 2],
      ["Cruise duty", "%", 0, 50, 5],
      ["Boost duty", "%", 60, 100, 5],
    ],
    presets: [
      ["Late switch", 62, 0, 100],
      ["Early boost", 48, 10, 100],
      ["Low fan power", 58, 40, 85],
    ],
    solution: [58, 40, 90],
    model: cooling,
    goals: [
      [
        "Peak temperature",
        "°C",
        "At most 60 °C",
        "Switch earlier or raise boost duty. The temperature can keep rising after a switch.",
      ],
      [
        "Fan energy",
        "Wh",
        "At most 0.4 Wh",
        "Compare the fan’s time at high duty. Power grows as the cube of the duty fraction in this model.",
      ],
      [
        "Mode changes",
        "",
        "At most 4",
        "Use the gap between the on and off thresholds. Try keeping the high-load limit above the lower threshold.",
      ],
    ],
    theory: [
      [
        "Follow the heat",
        "Treat the board as one uniform body with heat capacity C = 80 J/K. A load P heats it while conductance G removes heat to the air. In a fixed mode the temperature tends to 24 °C + P/G with time constant C/G.",
        "C dT/dt = P − G(T − 24 °C)",
      ],
      [
        "Make a decision once a second",
        "Enter boost at the selected threshold. Stay there until the temperature falls 4 °C below the threshold. The two switching points create hysteresis. The code then integrates the next second with fixed load and fan duty.",
        "T(t + 1) = T∞ + (T(t) − T∞) exp(−G × 1 s / C)",
      ],
      [
        "Account for the fan",
        "Write duty u as a fraction. In this simulated enclosure, G is 0.45 + 1.5u watts per kelvin. Fan power is 12u³ watts. Sum the fan’s one-second energy increments and divide by 3,600 to get watt-hours.",
        "E = Σ P_fan Δt",
      ],
    ],
    example:
      "Set boost at 58 °C, cruise at 40% and boost at 90%. The first switch happens after 63 s. Boost provides 1.8 W/K and draws 8.748 W. Over both cycles the fan uses 0.348 Wh with four mode changes. Peak temperature reaches 59.27 °C.",
    limits:
      "This is a teaching model of a fictional system. The fan curve and conductance law are specified assumptions. It omits local hot spots, sensor lag, fan inertia and heat from the fan itself.",
    tasks: [
      "Predict the high-load equilibrium temperature at each fan speed. Which speed can sustain the load indefinitely below 60 °C?",
      "Save two trials at the same threshold with different cruise duties. Explain how the larger duty can reduce total fan energy.",
      "Meet all three goals. Read the four switching times from the CSV, then test a 2 °C higher threshold.",
    ],
    losses:
      "Introduce a five-second sensor delay in the program. Measure overshoot and compare a moving average with the original controller.",
    lessons: ["cooling", "heating", "feedback", "loop-stability"],
    labs: [27, 38],
    project: 7,
    sources: [
      [
        "MIT · Transient heating and cooling",
        "https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node129.html",
      ],
    ],
  },
  {
    title: "Find a planet in noise",
    blurb:
      "Design a telescope observation that reveals a small transit and resolves its first contact.",
    brief:
      "A small planet crosses the centre of a uniformly bright star in one hour. Observe a two-hour window around mid-transit. Choose a telescope aperture, shutter time and number of aligned visits to resolve the dip with a limited number of exposures.",
    controls: [
      ["Aperture", "cm", 10, 40, 2],
      ["Exposure", "s", 10, 90, 5],
      ["Visits", "", 1, 5, 1],
    ],
    presets: [
      ["Small telescope", 12, 20, 1],
      ["Long shutter", 36, 80, 1],
      ["Many frames", 40, 10, 4],
    ],
    solution: [36, 20, 2],
    model: transit,
    goals: [
      [
        "Expected signal to noise",
        "",
        "At least 7",
        "A larger aperture or more aligned visits collects more photons. Check the observing budget.",
      ],
      [
        "Samples per ingress",
        "",
        "At least 4",
        "The camera needs 5 s to read out after every exposure. Shorten the exposure to sample the edge.",
      ],
      [
        "Frames collected",
        "",
        "At most 800",
        "Multiply frames per visit by visits. A longer exposure reduces the frame count.",
      ],
      [
        "Observing cost",
        "cm²",
        "D² × visits at most 3,600 cm²",
        "Use the square of aperture diameter in centimetres times the visit count as the cost index.",
      ],
    ],
    theory: [
      [
        "Build a light curve",
        "The simulated planet has 3.5% of the stellar radius. When completely inside the disc it blocks the area fraction k². The code computes the overlap of two circles at 12 equally spaced moments inside each exposure and averages them.",
        "k = Rₚ/R★   ·   δ = k² = 0.001225",
      ],
      [
        "Count photons",
        "A 20 cm aperture records 5,000 photoelectrons per second outside the transit. Counts grow with collecting area, exposure and the number of visits. The simulation uses a normal approximation to photon noise with repeatable random draws.",
        "N = 5,000 (D/20 cm)² × exposure in seconds × visits",
      ],
      [
        "Measure the drop",
        "Use the mean flux I within 1,500 s of the centre and the baseline B beyond 2,100 s. For independent counts, let r = 1 − δ. With n and m samples in the two regions, the approximate depth variance is (r/n + r²/m)/N. Divide the true depth by its predicted standard deviation for the expected signal to noise.",
        "Estimated depth = 1 − I/B   ·   k̂ = √max(0, 1 − I/B)",
      ],
    ],
    example:
      "At 36 cm with two visits and 20 s exposures, each combined baseline sample represents 648,000 photoelectrons. The cadence is 25 s, giving 4.87 samples per ingress. The expected signal to noise is 7.65. This particular noisy curve gives a radius ratio near 3.43%.",
    limits:
      "The light curve is synthetic. It assumes a central transit, a uniform star, constant speed, perfect alignment and 5 s of readout time. No sky background, limb darkening or stellar variation is included. The cost is a classroom constraint.",
    tasks: [
      "Predict the change in signal to noise if aperture doubles. Save two trials with identical exposure and visit count.",
      "Compare long and short exposures. Explain which makes the transit edges easier to resolve and why.",
      "Meet all four goals. Estimate the radius from the CSV using the two time windows and compare it with 3.5%.",
    ],
    losses:
      "Change the random seed and repeat the fit over 100 simulated observations. Compare the spread of the depth estimates with the propagated uncertainty.",
    lessons: ["monte-carlo", "shot-noise", "aperture", "transit"],
    labs: [20, 40],
    project: 20,
    sources: [
      [
        "NASA Exoplanet Archive · Transit algorithms",
        "https://exoplanet.ipac.caltech.edu/docs/transit/transit_algorithms.html",
      ],
      [
        "Florida State University · CCD noise and signal to noise",
        "https://micro.magnet.fsu.edu/primer/digitalimaging/concepts/ccdsnr.html",
      ],
    ],
  },
].map((c, i) => ({
  ...c,
  id: i + 1,
  year: i + 1,
  level: i < 2 ? "Core" : "Advanced",
  film: 21 + i,
}));
