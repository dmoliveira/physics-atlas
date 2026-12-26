import {
  ArrowRight,
  ChevronRight,
  Check,
  Play,
  FolderCode,
  FlaskConical,
  BookOpen,
  Download,
  Image,
  Link2,
  RotateCcw,
  StepBack,
  StepForward,
  Maximize2,
  Minimize2,
  Save,
  ClipboardCheck,
  FileCode2,
  FileText,
} from "lucide";
import { lessons, paths } from "../course.js";
import { labs } from "../labs.js";
import { capstones } from "./catalog.js";
import { designProgress, maxTrials } from "./records.js";
import "./projects.css";

export const designRecords = capstones
  .map((cap) => ({
    url: "capstone/" + cap.id,
    title: cap.title,
    type: "Year " + cap.year + " capstone",
    i: FolderCode,
    words: cap.blurb + " " + cap.brief,
  }))
  .concat({
    url: "capstones",
    title: "Capstone projects",
    type: "Projects",
    i: FolderCode,
    words: "design projects challenges year final portfolio",
  });
export const designTitle = (cap, state) => {
  const p = designProgress(cap, state.designs[cap.id]);
  return p.done
    ? "Completed"
    : p.started
      ? p.count +
        " of 3 tasks · " +
        (p.success ? "Targets met" : "Design in progress")
      : "3 tasks · Design challenge";
};
export function designBanner({ go, icon, state }, big = false) {
  const count = capstones.filter(
    (c) => designProgress(c, state.designs[c.id]).done,
  ).length;
  const title = big ? "h1" : "h2";
  return `<div class="design-banner ${big ? "design-hero" : ""}">
 <div class="category">Four years <i></i> ${count}/4 complete</div>
 <${title}>Capstone projects</${title}>
 <p>Combine ideas from several paths in a design you can test, measure and share.</p>
 ${big ? go("capstone/" + (capstones.find((c) => !designProgress(c, state.designs[c.id]).done)?.id || 1), (count === 4 ? "Revisit the first project" : "Open next project") + icon(ArrowRight, 17), "btn primary") : go("capstones", "Explore all four " + icon(ArrowRight, 17), "btn primary")}
 </div>`;
}
export function designList(api) {
  const { back, icon, go, save, state } = api;
  return `<section class="wrap section design-index">${back("projects", "Projects")}
 ${designBanner(api, true)}
 <div class="design-cards">${capstones
   .map(
     (c) => `<article class="panel design-card">
 <div class="row"><div class="category">Year ${c.year} <i></i>${c.level}</div>${save("capstone/" + c.id)}</div>
 <h2>${c.title}</h2><p>${c.blurb}</p>
 <img src="./art/${c.film}.webp" alt="">
 <small>${designTitle(c, state)}</small>
 <div class="row">${go("capstone/" + c.id, "Open project " + icon(ArrowRight, 17), "btn primary")}${go("film/" + c.film, icon(Play, 16) + "Watch guide")}</div>
 </article>`,
   )
   .join("")}</div>
 <h2>What to submit</h2><p>Make a prediction, compare at least two trials, and explain the limits of your model. Save a passing design and tick each task to complete the project. Download your code, observations and a report for your portfolio.</p>
 </section>`;
}
const control = (
  [name, unit, min, max, step],
  i,
) => `<div class="design-control">
 <div class="row"><label for="d-slider-${i}">${name}</label>
 <span><input type="number" id="d-value-${i}" aria-label="Exact ${name.toLowerCase()}" min="${min}" max="${max}" step="${step}" required> ${unit}</span></div>
 <input id="d-slider-${i}" type="range" min="${min}" max="${max}" step="${step}" aria-label="${name}${unit ? " in " + unit : ""}">
 <div class="row"><small>${min}</small><small>${max}</small></div></div>`;
const timeline = (
  c,
  { icon },
) => `<div class="design-screen" id="design-screen">
 <canvas width="1800" height="900" aria-label="${c.title} simulation. The selected measurements appear below the timeline." role="img"></canvas>
 <div class="design-transport">
 <div class="row">
 <button id="d-play" class="btn small">${icon(Play, 16)}Play</button>
 <button id="d-first" class="icon" aria-label="First sample" title="First sample">${icon(RotateCcw, 17)}</button>
 <button id="d-prev" class="icon" aria-label="Previous sample" title="Previous sample">${icon(StepBack, 18)}</button>
 <button id="d-next" class="icon" aria-label="Next sample" title="Next sample">${icon(StepForward, 18)}</button>
 <output id="d-time"></output>
 <button id="d-large" class="icon" aria-label="Enlarge simulation" title="Enlarge simulation">${icon(Maximize2, 18)}</button>
 <button id="d-shrink" class="icon" aria-label="Close full view" title="Close full view" hidden>${icon(Minimize2, 18)}</button></div>
 <input type="range" aria-label="Inspect samples" id="d-scrub" min="0" step="1">
 <div id="d-read" class="sample-values"></div></div></div>`;
export function designPage(c, api) {
  const { back, go, icon, save, ext } = api;
  return `<section id="design" class="wrap section">
 <div class="row">${back("capstones", "Capstone projects")}${save("capstone/" + c.id)}</div>
 <div class="category">Year ${c.year} <i></i> ${c.level} capstone</div>
 <h1>${c.title}</h1>
 <p class="design-brief">${c.brief}</p>
 <div class="design-links">${go("film/" + c.film, icon(Play, 16) + "Watch the walkthrough")}
 <button data-jump="design-goals" class="link">${icon(ClipboardCheck, 17)}Design goals</button>
 <button data-jump="design-tasks" class="link">Tasks & notes</button>
 <button data-jump="design-code" class="link">${icon(FileCode2, 17)}Source code</button></div>
 <div class="design-work">
 <div><div id="design-home">${timeline(c, api)}</div>
 <dialog class="expanded" id="design-full" aria-label="${c.title} enlarged"></dialog>
 <div class="design-exports"><button id="d-data" class="link">${icon(Download, 16)}CSV</button>
 <button id="d-png" class="link">${icon(Image, 16)}PNG</button>
 <button id="d-share" class="link">${icon(Link2, 16)}Copy setup link</button>
 <button id="d-record" class="btn primary small">${icon(Save, 16)}Save trial</button></div>
 <input id="d-url" aria-label="Shareable setup link" readonly hidden>
 <p id="d-extra"></p></div>
 <aside class="panel design-settings">
 <div class="row"><h2>Design inputs</h2><button id="d-reset" class="link">${icon(RotateCcw, 16)}Reset</button></div>
 ${c.controls.map(control).join("")}
 <label for="design-preset">Compare scenarios</label>
 <select id="design-preset"><option value="">Custom settings</option>
 ${c.presets.map(([label], i) => `<option value="${i}">${label}</option>`).join("")}</select>
 </aside></div>
 <div id="design-goals" tabindex="-1"><div class="row"><h2>Design goals</h2><span role="status" id="d-score"></span></div>
 <div id="target-list" class="${c.goals.length === 4 ? "four" : ""}"></div></div>
 <h2>Trial notebook</h2>
 <p class="design-light">Save up to ${maxTrials} distinct setups in this browser. The newest appears first. Download a CSV to keep every sample from the current design.</p>
 <div id="d-runs"></div>
 <div class="design-study">
 <article>
 <section id="design-tasks" tabindex="-1"><h2>Tasks & notes</h2>
 <p id="d-complete" role="status"></p>
 ${c.tasks.map((text, i) => `<label class="design-task"><input type="checkbox" data-milestone="${i}"><span><b>${["Predict", "Compare", "Explain"][i]}</b>${text}</span></label>`).join("")}
 <label for="d-notes">My project notes</label>
 <textarea id="d-notes" maxlength="6000" rows="5" placeholder="Record your prediction, evidence and limitations."></textarea>
 <div class="row report-row"><small>Notes are included in the report and your progress backup.</small>
 <button class="btn small" id="d-report">${icon(FileText, 16)}Report .txt</button></div></section>
 <h2>How the model works</h2>
 ${c.theory.map(([title, explanation, equation]) => `<div class="theory-block"><h3>${title}</h3><p>${explanation}</p><div class="equation">${equation}</div></div>`).join("")}
 <div class="model-limits"><h3>Model limits</h3><p>${c.limits}</p></div>
 <details><summary>One worked design</summary><p>${c.example}</p>
 <button id="try-design" class="btn primary small">Load this design ${icon(ArrowRight, 16)}</button></details>
 <details id="design-code" tabindex="-1"><summary>JavaScript model and download</summary>
 <p>This file runs your current settings. Save it, then run <code>node atlas-year-${c.id}.mjs</code> with Node.js. Edit the inputs at the end to run another experiment.</p>
 <button class="btn" id="d-code">${icon(Download, 17)}Download .mjs</button>
 <pre tabindex="0"><code id="design-source"></code></pre></details>
 <h3>Extend the model</h3><p>${c.losses}</p>
 </article>
 <aside><h2>Related lessons</h2>
 ${c.lessons.map((k) => go("lesson/" + k, icon(BookOpen, 17) + lessons.find((l) => l.slug === k).title, "entry")).join("")}
 <h2>Experiments</h2>${c.labs.map((id) => go("lab/" + id, icon(FlaskConical, 18) + labs[id - 1].name, "entry")).join("")}
 ${go("project/" + c.project, icon(FolderCode, 18) + paths[c.project - 1].project, "entry")}
 <h2>Sources</h2>${c.sources.map(([name, url]) => ext(url, name, "entry")).join("")}
 <h2>Share your work</h2><p>Compare results with other learners. Setup links include only the three inputs. Check your notes for private details before posting a report.</p>
 ${ext("https://github.com/dmoliveira/physics-atlas/discussions/new?category=show-and-tell", "Show and tell", "btn small")}
 </aside></div>
 <div class="design-end">${c.id < 4 ? go("capstone/" + (c.id + 1), "Next project · " + capstones[c.id].title + icon(ChevronRight, 17)) : go("learning", icon(Check, 17) + "My learning")}</div></section>`;
}
