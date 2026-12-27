// Background reading is optional. The experiments and articles work without a third-party embed.
const textbook = (n) =>
  "https://openstax.org/details/books/university-physics-volume-" + n;
const physics = "https://openstax.org/books/university-physics-volume-2/pages/";
const lecture = "https://www.feynmanlectures.caltech.edu/";
const mit = "https://ocw.mit.edu/courses/";
const readings = [
  [
    "University Physics, Volume 1",
    "OpenStax · Mechanics, rotation, fluids and waves",
    textbook(1),
    [1, 2, 3, 8, 9, 13, 14, 17],
  ],
  [
    "University Physics, Volume 2",
    "OpenStax · Thermodynamics, electricity and magnetism",
    textbook(2),
    [4, 5, 7, 22, 23, 24],
  ],
  [
    "University Physics, Volume 3",
    "OpenStax · Light, relativity and quantum theory",
    textbook(3),
    [6, 11, 12, 16, 19],
  ],
  [
    "RC circuits",
    "OpenStax · Charging, discharging and the time constant",
    "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
    [4, 16],
  ],
  [
    "Fluid dynamics",
    "OpenStax · Continuity and pressure in a moving fluid",
    "https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics",
    [8],
  ],
  [
    "Forced oscillations",
    "OpenStax · Driven motion and resonance",
    "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
    [14],
  ],
  [
    "Time dilation",
    "OpenStax · Comparing a full light-clock tick in two frames",
    "https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation",
    [12],
  ],
  [
    "Astronomy 2e",
    "OpenStax · Stars, exoplanets and cosmology",
    "https://openstax.org/details/books/astronomy-2e",
    [9, 20],
  ],
  [
    "The Feynman Lectures on Physics",
    "Caltech · Mechanics, heat and radiation",
    lecture + "I_toc.html",
    [1, 2, 7],
  ],
  [
    "The laws of induction",
    "Caltech · How changing fields drive circuits",
    lecture + "II_17.html",
    [4, 5],
  ],
  [
    "Resonance",
    "Caltech · Phase and amplitude of forced motion",
    lecture + "I_23.html",
    [14],
  ],
  [
    "Diffraction",
    "Caltech · From two slits to many",
    lecture + "I_30.html",
    [6, 19],
  ],
  [
    "Diffraction from a circular aperture",
    "San José State University · Airy patterns and angular resolution (PDF)",
    "https://www.sjsu.edu/faculty/beyersdorf/Archive/Phys158F06/12-5%20Fraunhofer%20Diffraction.pdf#page=15",
    [19],
  ],
  [
    "Integral representations of Bessel functions",
    "NIST · Mathematics behind the circular aperture profiles",
    "https://dlmf.nist.gov/10.9.E2",
    [19],
  ],
  [
    "Probability amplitudes",
    "Caltech · Combining alternatives",
    lecture + "III_03.html",
    [11],
  ],
  [
    "The special theory of relativity",
    "Caltech · Moving clocks and coordinates",
    lecture + "I_15.html",
    [12],
  ],
  [
    "Integration basics",
    "Gaffer on Games · Time stepping and numerical stability",
    "https://gafferongames.com/post/integration_basics/",
    [1, 10],
  ],
  [
    "Fundamental constants",
    "NIST · Reference values and units",
    "https://physics.nist.gov/cuu/Constants/",
    [11, 12, 13, 20],
  ],
  [
    "Propagation of uncertainty",
    "NIST · Sensitivity, variance and covariance",
    "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty",
    [10, 13, 16, 21],
  ],
  [
    "Repeated measurements",
    "NIST · Estimating standard uncertainty from observations",
    "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty",
    [21],
  ],
  [
    "Least squares",
    "NIST · How a fitted line minimises the sum of squared residuals",
    "https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm",
    [21],
  ],
  [
    "Rolling motion",
    "OpenStax · How rotation changes acceleration on an incline",
    "https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion",
    [1, 9],
  ],
  [
    "Series RLC circuits",
    "MIT OpenCourseWare · Phasors, impedance and phase (PDF)",
    mit +
      "8-02-physics-ii-electricity-and-magnetism-spring-2007/presentati_w13d2.pdf#page=19",
    [22],
  ],
  [
    "Power in an AC circuit",
    "OpenStax · RMS quantities and the power factor",
    physics + "15-4-power-in-an-ac-circuit",
    [22],
  ],
  [
    "Resonance in an AC circuit",
    "OpenStax · Current, bandwidth and the quality factor",
    physics + "15-5-resonance-in-an-ac-circuit",
    [14, 22],
  ],
  [
    "Mechanisms of heat transfer",
    "OpenStax · Conduction through a material",
    physics + "1-6-mechanisms-of-heat-transfer",
    [7, 23],
  ],
  [
    "Random walks and diffusion",
    "MIT OpenCourseWare · From individual steps to a diffusion coefficient (PDF)",
    mit +
      "9-40-introduction-to-neural-computation-spring-2018/6b1b693b91378b6fa15da16eee7621d4_MIT9_40S18_Lec01.pdf#page=30",
    [10, 23],
  ],
  [
    "Diffusion and Fick’s law",
    "MIT OpenCourseWare · Video on concentration gradients and flux",
    mit +
      "res-tll-004-stem-concept-videos-fall-2013/resources/diffusion-and-ficks-law/",
    [23],
  ],
  [
    "Finite differences",
    "University of Maryland, Baltimore County · Time stepping the heat equation (PDF)",
    "https://userpages.umbc.edu/~rostamia/cbook/fd1/finite-differences.pdf",
    [10, 23],
  ],
  [
    "Plane electromagnetic waves",
    "OpenStax · Field directions, propagation and wave speed",
    physics + "16-2-plane-electromagnetic-waves",
    [5, 24],
  ],
  [
    "Energy carried by electromagnetic waves",
    "OpenStax · Energy flow and average intensity",
    physics + "16-3-energy-carried-by-electromagnetic-waves",
    [24],
  ],
  [
    "Momentum and radiation pressure",
    "OpenStax · Forces on absorbing and reflecting surfaces",
    physics + "16-4-momentum-and-radiation-pressure",
    [24],
  ],
  [
    "Transmission lines",
    "MIT OpenCourseWare · Travelling pulses and boundary conditions (PDF)",
    mit +
      "6-013-electromagnetics-and-applications-spring-2009/MIT6_013S09_chap07.pdf",
    [24],
  ],
  [
    "Time-domain reflectometry",
    "Portland State University · Identifying line terminations from echoes (PDF)",
    "https://web.cecs.pdx.edu/~tymerski/ece331/Lab2_TDR_331.pdf",
    [24],
  ],
  [
    "Vibrations and waves",
    "MIT OpenCourseWare · Oscillators, waves and optics",
    mit + "8-03sc-physics-iii-vibrations-and-waves-fall-2016/",
    [3, 14, 19],
  ],
  [
    "Signals and systems",
    "MIT OpenCourseWare · Continuous and discrete signals",
    mit + "6-003-signals-and-systems-fall-2011/",
    [3, 15, 18],
  ],
  [
    "Analog-to-digital conversion",
    "The Scientist and Engineer’s Guide to DSP · Sampling and quantisation",
    "https://www.dspguide.com/ch3.htm",
    [15, 16],
  ],
  [
    "The discrete Fourier transform",
    "The Scientist and Engineer’s Guide to DSP · Time and frequency",
    "https://www.dspguide.com/ch8.htm",
    [10, 15],
  ],
  [
    "Microelectronic devices and circuits",
    "MIT OpenCourseWare · Semiconductor models and amplifiers",
    mit + "6-012-microelectronic-devices-and-circuits-fall-2009/",
    [4, 16],
  ],
  [
    "Mechanics and materials I",
    "MIT OpenCourseWare · Stress, strain and deflection",
    mit + "2-001-mechanics-materials-i-fall-2006/",
    [8, 17],
  ],
  [
    "Differential drive",
    "Introduction to Robotics and Perception · Wheel and body velocities",
    "https://www.roboticsbook.org/S52_diffdrive_actions.html",
    [18],
  ],
  [
    "Robot arm singularities",
    "Modern Robotics · Lost directions of motion at full extension",
    "https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/",
    [18],
  ],
  [
    "What’s a transit?",
    "NASA Science · Detecting a planet from changes in starlight",
    "https://science.nasa.gov/exoplanets/whats-a-transit/",
    [20],
  ],
  [
    "Stars",
    "NASA Science · Structure and stellar evolution",
    "https://science.nasa.gov/universe/stars/",
    [20],
  ],
];
export function readingLinks(ext, pathID) {
  return readings
    .filter((entry) => !pathID || entry[3].includes(pathID))
    .map(([title, type, url]) =>
      ext(
        url,
        `<span><strong>${title}</strong><small>${type}</small></span>`,
        "entry",
      ),
    )
    .join("");
}
