import { studyPaths } from "../course.js";
import { setKey } from "./sets.js";

// Keep the print edition stable across browsers and future catalogue reordering.
const seeds = [
  1001, 1002, 1003, 1006, 1007, 1008, 1011, 1012, 1013, 1016, 1017, 1018, 1004,
  1005, 1009, 1010, 1014, 1015, 1019, 1020,
];
export const edition = (p) => ({
  scope: "p" + p.id,
  kind: "mix",
  count: 8,
  seed: seeds[p.id - 1],
});
export const bookSet = (p) => "set?" + setKey(edition(p));
export const books = [
  [
    "Motion, maths & waves",
    1,
    "Measure a launch, model a collision and tune a resonator.",
  ],
  [
    "Fields, signals & light",
    6,
    "Follow light through a lens, across a detector and into digital samples.",
  ],
  [
    "Engineering systems",
    18,
    "Investigate cooling, fluid flow, stable orbits, structures and control.",
  ],
  [
    "Models & modern physics",
    20,
    "Compare simulations, observe quantum states and infer the size of an unseen planet.",
  ],
].map(([title, cover, description], i) => ({
  title,
  cover,
  description,
  year: i + 1,
  paths: studyPaths.filter((p) => p.year === i + 1),
  filename: "year-" + (i + 1),
}));
