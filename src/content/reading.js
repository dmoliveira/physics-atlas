// Background reading is optional. The experiments and articles work without a third-party embed.
const textbook = (n) =>
  "https://openstax.org/details/books/university-physics-volume-" + n;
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
    [4, 5, 7],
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
    [10, 13, 16],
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
