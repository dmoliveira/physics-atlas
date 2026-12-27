import { studyPaths } from "../course.js";
import { setKey } from "./sets.js";

// Keep the print edition stable across browsers and future catalogue reordering.
const seeds = [
  1001, 1002, 1003, 1006, 1007, 1008, 1011, 1012, 1013, 1016, 1017, 1018, 1004,
  1005, 1009, 1010, 1014, 1015, 1019, 1020, 1021, 1022, 1023, 1024,
];
export const edition = (p) => ({
  scope: "p" + p.id,
  kind: "mix",
  count: 8,
  seed: seeds[p.id - 1],
});
export const bookSet = (p) => "set?" + setKey(edition(p));
export const pageCount = (book) => 1 + 3 * book.paths.length;
export const books = [
  [
    "Motion, maths & waves",
    1,
    "Measure a launch, model a collision, tune a resonator and calibrate a sensor.",
  ],
  [
    "Fields, signals & light",
    6,
    "Trace a beam of light, sample a signal and find the resonance of an AC circuit.",
  ],
  [
    "Engineering systems",
    18,
    "Explore orbits, fluid flow and control, then model how heat spreads through a rod.",
  ],
  [
    "Models & modern physics",
    20,
    "Compare simulations, study quantum states, find a planet and locate a fault in a cable.",
  ],
].map(([title, cover, description], i) => ({
  title,
  cover,
  description,
  year: i + 1,
  paths: studyPaths.filter((p) => p.year === i + 1),
  filename: "year-" + (i + 1),
}));
