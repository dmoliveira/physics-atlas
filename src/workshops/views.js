import {
  ArrowRight,
  BookOpen,
  SlidersHorizontal,
  GraduationCap,
  MoveRight,
  CircleCheck,
  Copy,
  RotateCcw,
  Play,
  StepForward,
  Columns2,
  FileDown,
  Image,
  FolderCode,
  Save,
  Shuffle,
  Film,
  ChevronRight,
} from "lucide";
import { workshops, comparisons, workshopFor } from "./catalog.js";
import { solved, choices, describe, parsePair } from "./model.js";
import { labs } from "../labs.js";
import { lessons, paths } from "../course.js";
import "./workshops.css";

export const activityRecords = [
  {
    url: "workshops",
    title: "Guided workshops",
    type: "Study tools",
    words: "classroom start beginner compare measurements programming",
    i: GraduationCap,
  },
  ...workshops.map((w) => ({
    url: "workshop/" + w.slug,
    title: w.title,
    type: w.area + " workshop",
    words: w.brief + " " + w.deliverable,
    i: GraduationCap,
  })),
  ...comparisons.map((t) => ({
    url: "compare/" + t.id,
    title: "Compare " + labs[t.id - 1].name.toLowerCase(),
    type: "Paired experiment",
    words: t.ask + " " + workshopFor(t.id).title,
    i: Columns2,
  })),
];
export function workshopList(api, params) {
  const { go, icon, back, state, save } = api;
  const filters = ["All", "First steps", "Computer science", "Engineering"];
  const category =
    filters[Number(new URLSearchParams(params).get("area"))] || filters[0];
  const visible = workshops.filter(
    (w) => category === "All" || w.area === category,
  );
  return `<section class="wrap section workshops">${back()}
  <div class="workshop-banner"><div class="category">${workshops.length} workshops <i></i> ${comparisons.length} experiments</div>
    <h1>Guided workshops</h1>
    <p>Start with a question, run two simulations side by side and check your prediction against the numbers.</p>
    ${go("workshop/first-model", "Try your first model " + icon(ArrowRight, 17), "btn primary")}
  </div>
  <div class="row w-heading"><h2>Choose a workshop</h2><span>${state.predictions.length}/${comparisons.length} predictions solved</span></div>
  <div class="actions w-filters">${filters.map((f, i) => `<a href="#/workshops${i ? "?area=" + i : ""}" class="btn small" ${f === category ? 'aria-current="page"' : ""}>${f}</a>`).join("")}</div>
  <div class="w-grid">${visible
    .map(
      (w) => `<article class="panel w-card">
    <div class="row"><div class="category">${w.area}</div>${save("workshop/" + w.slug)}</div>
    <h3>${go("workshop/" + w.slug, w.title, "w-title")}</h3>
    <p>${w.brief}</p>
    <div class="w-story">${w.trials.map((t) => `<a href="#/compare/${t.id}" aria-label="Compare ${labs[t.id - 1].name}" title="${labs[t.id - 1].name}"><img loading="lazy" alt="" src="./posters/${t.id}.webp">${state.predictions.includes(t.id) ? icon(CircleCheck, 18) : ""}</a>`).join("")}</div>
    <div class="row">${go("workshop/" + w.slug, "Open workshop " + icon(ArrowRight, 16))}<small>${solved(w, state)} / 4 solved</small></div></article>`,
    )
    .join("")}</div>
 </section>`;
}
export function workshopPage(w, api) {
  const { go, icon, back, save, state } = api;
  const n = solved(w, state),
    first =
      w.trials.find((t) => !state.predictions.includes(t.id)) || w.trials[0];
  return `<section class="wrap section workshop">
 <div class="row">${back("workshops", "Guided workshops")}${save("workshop/" + w.slug)}</div>
 <div class="category">${w.area} <i></i>${n} / 4 solved</div>
 <h1>${w.title}</h1>
 <div class="columns"><div><p class="lead">${w.brief}</p>
 ${go("compare/" + first.id, (n === 4 ? "Practise again" : n ? "Continue workshop" : "Start workshop") + icon(ArrowRight, 16), "btn primary")}
 <h2>Four predictions</h2>
 ${w.trials
   .map((t, i) => {
     const done = state.predictions.includes(t.id),
       lab = labs[t.id - 1];
     return go(
       "compare/" + lab.id,
       `<img alt="" src="./posters/${lab.id}.webp"><span><small>${done ? "Solved · " : ""}Experiment ${i + 1}</small><strong>${lab.name}</strong><small>${t.ask}</small></span>${icon(done ? CircleCheck : ChevronRight, 20)}`,
       "entry w-step" + (done ? " finished" : ""),
     );
   })
   .join("")}</div>
 <aside class="workshop-guide"><img src="./art/${paths[w.art - 1].film}.webp" alt="">
 <div class="panel"><h2>What to make</h2><p>${w.deliverable}</p>
 <h3>Work with a partner</h3><p>Choose a setup for A. Ask your partner to predict what will happen in B before you show the readings. Trade roles for the next experiment.</p>
 ${go("community?topic=" + w.slug, "Share a result " + icon(ArrowRight, 16))}</div>
 <h2>Build on this</h2>
 ${go("film/" + paths[w.art - 1].film, icon(Film) + "Watch the related film", "entry")}
 ${go("project/" + w.art, icon(FolderCode) + paths[w.art - 1].project, "entry")}</aside></div>
 </section>`;
}
const input = (lab, j, label) => {
  const [name, u, min, max, step] = lab.controls[j % 2];
  return `<div class="pair-control"><div class="row"><label for="slider-pair-${j}">${name}</label><span><input type="number" id="exact-pair-${j}" aria-label="Exact ${label} ${name}" min="${min}" max="${max}" step="${step}" required> ${u}</span></div><input type="range" id="slider-pair-${j}" aria-label="${label} ${name}" min="${min}" max="${max}" step="${step}"></div>`;
};
export function comparisonPage(t, api, params) {
  const { go, icon, back, state, save } = api,
    lab = labs[t.id - 1],
    w = workshopFor(t.id),
    lesson = lessons.find((l) => l.slug === t.lesson);
  const i = w.trials.indexOf(t),
    next = w.trials[i + 1],
    direct = !!parsePair(t, params),
    done = state.predictions.includes(t.id);
  const label = Object.keys(lab.read(...t.a))[t.metric];
  const scene = (k, name) => `<section class="pair-side panel">
 <div class="row"><h2><span>${name}</span> Setup ${name}</h2><a class="link" id="full-lab-${k}">Open full lab ${icon(ArrowRight, 15)}</a></div>
 <canvas width="1200" height="600" aria-label="Setup ${name} · ${lab.name}" role="img"></canvas>
 <div class="pair-settings">${input(lab, 2 * k, name)}${input(lab, 2 * k + 1, name)}</div></section>`;
  return `<section class="wrap section compare" id="compare">
 <div class="row">${back("workshop/" + w.slug, w.title)}${save("compare/" + t.id)}</div>
 <div class="category">Experiment ${i + 1} of 4 <i></i> ${lab.spatial ? "3D" : "2D"} comparison</div>
 <h1>${lab.name}</h1>
 <section id="prediction" class="panel" ${direct ? "hidden" : ""}>
 <div class="row"><h2>Make a prediction</h2><span id="prediction-state" class="success">${done ? icon(CircleCheck, 16) + " Solved" : ""}</span></div>
 <p>${t.ask}</p>
 <div class="original-pair"><span><b>A</b> ${describe(lab, t.a)}</span><span><b>B</b> ${describe(lab, t.b)}</span></div>
 <div class="prediction-choices">${choices(t)
   .map((s, j) => `<button class="btn" data-predict="${j}">${s}</button>`)
   .join("")}</div>
 <div id="explanation" role="status"></div>
 <div class="actions"><button class="link" id="reveal-pair">Explore without answering ${icon(ArrowRight, 16)}</button>
 ${go("lesson/" + t.lesson, icon(BookOpen, 16) + lesson.title)}</div></section>
 <section class="pair-work" id="pair-work" tabindex="-1">
 <div class="row pair-toolbar">
 <h2 class="pair-title">${icon(Columns2, 21)} Compare setups</h2>
 <div class="actions"><button id="pair-focus" class="link" aria-pressed="false">Hide inputs</button><button id="pair-swap" class="link">${icon(Shuffle, 16)} Swap A and B</button>
 <button id="pair-reset" class="link">${icon(RotateCcw, 16)} Original pair</button></div></div>
 <div class="play-pair">
 <button id="play-pair" class="btn small">${icon(Play, 15)}Play</button>
 <button id="step-pair" class="icon" aria-label="Advance both by one step" title="Next frame">${icon(StepForward, 17)}</button>
 <input id="pair-time" type="range" min="0" max="1000" step="1" aria-label="Animation position for both setups">
 <output for="pair-time" id="pair-frame"></output>
 </div>
 ${
   lab.spatial
     ? `<details id="pair-camera"><summary>Rotate both 3D views</summary>
 <div><label>Rotation <output id="pair-yaw-value" for="pair-yaw">23°</output><input id="pair-yaw" type="range" min="-180" max="180" value="23" step="1"></label>
 <label>Tilt <output id="pair-tilt-value" for="pair-tilt">24°</output><input id="pair-tilt" type="range" min="-35" max="35" value="24" step="1"></label></div>
 <small>The camera changes your view. Shared comparisons include the physical inputs only.</small></details>`
     : ""
 }
 <div class="pair-grid">${scene(0, "A")}${scene(1, "B")}</div>
 <div id="changed" role="status"></div>
 <div class="result-pair"><div class="row"><h2>Measurements</h2><button class="link" id="show-metrics">Show readings ${icon(MoveRight, 16)}</button></div>
 <div id="pair-output" hidden><table><caption>Highlight · ${label}</caption><thead><tr><th scope="col">Quantity</th><th scope="col">A</th><th scope="col">B</th><th scope="col">B − A</th></tr></thead><tbody></tbody></table></div>
 <small>Both animations use the same playback clock. Scene scales can differ. Compare the calculated values in the table.</small></div>
 <div class="actions pair-downloads">
 <button class="btn primary small" id="copy-pair">${icon(Copy, 16)}Copy comparison</button>
 <button class="btn small" id="save-pair">${icon(Save, 16)}Add to notebook</button>
 <button class="btn small" id="pair-csv">${icon(FileDown, 16)}CSV</button>
 <button class="btn small" id="pair-png">${icon(Image, 16)}PNG</button></div>
 <input aria-label="Comparison link" readonly id="pair-link" hidden>
 <small id="pair-status" role="status"></small>
 </section>
 <div class="columns pair-after"><div><h2>Try a new question</h2><p>${t.extend}</p>
 <div class="actions">${go("lesson/" + lesson.slug, icon(BookOpen, 16) + lesson.title)}${go("film/" + paths[lab.path - 1].film, icon(Film, 16) + "Related film")}</div></div>
 <div class="panel"><h2>Model</h2><strong>${lab.formula}</strong><p>${lab.description}</p>
 ${go("lab/" + lab.id, icon(SlidersHorizontal, 16) + "Lab and notebook")}</div></div>
 <div class="row pair-next">${go("workshop/" + w.slug, icon(GraduationCap, 17) + "Workshop overview")}
 ${next ? go("compare/" + next.id, "Next · " + labs[next.id - 1].name + icon(ArrowRight, 16), "btn primary") : go("community?topic=" + w.slug, "Compare with a partner " + icon(ArrowRight, 16), "btn primary")}</div></section>`;
}
