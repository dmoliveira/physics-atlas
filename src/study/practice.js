import {
  ArrowRight,
  Shuffle,
  ClipboardList,
  Printer,
  Check,
  Link2,
  BookOpen,
  Target,
  ChevronRight,
  PencilLine,
} from "lucide";
import {
  config,
  scopes,
  kinds,
  sizes,
  randomSeed,
  setKey,
  scoreKey,
  setTitle,
} from "./sets.js";
import { studyPaths } from "../course.js";
import "./practice.css";

const instance = (name, cfg) => name + "?" + setKey(cfg);
const setLink = (cfg, go, label, cls = "link") =>
  go(instance("set", cfg), label, cls);

export function practiceLobby({ back, go, state, icon }, params) {
  const initial = config(params);
  const previousEdition =
    new URLSearchParams(params).has("seed") &&
    !initial.edition &&
    !initial.scope.startsWith("p");
  const current = state.sets.filter((row) => row.answers.includes(null));
  const finished = state.sets.filter((row) => !row.answers.includes(null));
  const row = (set, done) => {
    const cfg = config(set.key);
    const count = set.answers.filter((x) => x !== null).length;
    const score = state.scores[scoreKey(cfg)];
    return setLink(
      cfg,
      go,
      `${icon(done ? Check : PencilLine, 21)}<span><strong>${setTitle(cfg)}</strong><small>Set ${cfg.seed} · ${done ? (score ? "Best " + score.best + " / " + cfg.count : "Review answers") : count + " of " + cfg.count + " answered"}</small></span>${icon(ChevronRight)}`,
      "entry",
    );
  };
  const options = (list, selected) =>
    list
      .map(
        ([id, name]) =>
          `<option value="${id}" ${id === selected ? "selected" : ""}>${name}</option>`,
      )
      .join("");
  const topics =
    options(
      Object.entries(scopes).filter(([scope]) => !scope.startsWith("p")),
      initial.scope,
    ) +
    [1, 2, 3, 4]
      .map(
        (year) =>
          `<optgroup label="Year ${year} paths">${options(
            studyPaths
              .filter((p) => p.year === year)
              .map((p) => [
                "p" + p.id,
                String(p.order).padStart(2, "0") + " · " + p.title,
              ]),
            initial.scope,
          )}</optgroup>`,
      )
      .join("");
  return `<section class="wrap section set-page">${back()}<div class="row"><h1>Practice sets</h1>${go("review", "Spaced practice" + icon(ArrowRight, 16))}</div>
 <p class="lead">Choose a topic, solve a set and revisit the questions you missed.</p>
 <div class="columns"><div>
 <form class="panel" id="make-set">
 <h2>Build a set</h2>
 <input type="hidden" name="edition" value="${previousEdition ? 1 : 2}">
 ${previousEdition ? "<small>This set uses the first edition of the course. Select a new topic to use the expanded course.</small>" : ""}
 <label>Topic<select id="set-scope" name="scope">${topics}</select></label>
 <div class="pair">
 <label>Question type<select name="kind">${options(Object.entries(kinds), initial.kind)}</select></label>
 <label>Questions<select name="count" id="set-size">${options(
   sizes(initial.scope).map((n) => [n, n]),
   initial.count,
 )}</select></label>
 </div>
 <label for="set-number">Set number</label>
 <div class="row"><input type="number" name="seed" id="set-number" value="${new URLSearchParams(params).has("seed") ? initial.seed : randomSeed()}" step="1" min="1" max="999999" required>
 <button type="button" class="btn" id="reroll">${icon(Shuffle, 17)} Random</button></div>
 <small>Use the same number and settings to repeat the same questions.</small>
 <div class="actions"><button type="submit" class="btn primary" value="set">Start practice ${icon(ArrowRight)}</button><button type="submit" class="btn" value="worksheet">${icon(Printer, 18)}Worksheet</button></div>
 </form>
 ${current.length ? `<h2>Continue a set</h2>${current.map((set) => row(set, false)).join("")}` : ""}
 ${finished.length ? `<h2>Completed sets</h2>${finished.map((set) => row(set, true)).join("")}` : ""}
 </div>
 <div>
 <div class="panel practice-aside"><h3>${icon(ClipboardList, 20)} How it works</h3>
 <p>Mixed sets alternate concepts and calculations. New year sets draw from all six paths in turn. All-course sets balance the four years.</p>
 <p>Applications ask you to make a prediction or solve a practical problem using the ideas from a lesson. Try a set on camera calibration, forces and motion in the first path.</p>
 ${go("set?scope=p1&kind=applications&count=8&seed=101", "Try eight applications " + icon(ArrowRight, 16))}
 <p>Your first answers set the score. Retry missed questions for extra practice. Mixed sets and numerical problems also update your spaced review schedule.</p>
 <small>This browser keeps your last 25 sets and personal bests. Export a backup in My learning.</small></div>
 <div class="panel practice-aside"><h3>${icon(BookOpen, 20)} Yearly workbooks</h3>
 <p>Download 48 questions and 12 lab challenges for each year, with a separate answer key.</p>
 ${go("workbooks", "Get the PDFs " + icon(ArrowRight, 16))}</div>
 <div class="panel practice-aside"><h3>${icon(Printer, 20)} Teaching a class?</h3>
 <p>Open the worksheet to print, save as PDF or share the same problems. Turn on the answer key to include the worked solutions.</p>
 ${go("worksheet?scope=p1&kind=mix&count=8&seed=1024", "Sample worksheet " + icon(ArrowRight, 16))}</div>
 </div></div></section>`;
}

export function setupLobby(form) {
  const control = form.elements;
  const sync = () => {
    control.edition.value = "2";
    const n = Number(control.count.value);
    control.count.innerHTML = sizes(control.scope.value)
      .map((v) => `<option ${v === n ? "selected" : ""}>${v}</option>`)
      .join("");
    if (!sizes(control.scope.value).includes(n)) control.count.value = "8";
  };
  control.scope.onchange = sync;
  form.querySelector("#reroll").onclick = () => {
    control.seed.value = randomSeed();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const route = e.submitter?.value === "worksheet" ? "worksheet" : "set";
    location.hash = "/" + instance(route, config(new FormData(form)));
  };
}

export function roundPage({ back, icon, go }, params, sheet) {
  const cfg = config(params);
  return `<section class="wrap section set-page ${sheet ? "print-page" : "round-page narrow"}">
 <div class="no-print set-nav">${back(instance("practice", cfg), "Change settings")}
 <div class="actions">
 ${go(instance(sheet ? "set" : "worksheet", cfg), icon(sheet ? Target : Printer, 16) + (sheet ? "Practice online" : "Worksheet"))}
 <button class="link" id="copy-set">${icon(Link2, 16)} Copy link</button>
 </div></div>
 <input readonly hidden id="set-link" aria-label="Set link">
 <div class="set-heading"><div class="eyebrow">Physics Atlas · Set ${cfg.seed}</div><h1>${sheet ? "Practice worksheet" : scopes[cfg.scope]}</h1>
 <p>${sheet ? setTitle(cfg) : kinds[cfg.kind] + " · " + cfg.count + " questions"}</p></div>
 <section id="round"><p role="status">Preparing questions…</p></section>
 </section>`;
}

export async function loadRound(root, api, params, sheet) {
  const cfg = config(params);
  const { notify } = api;
  const input = document.querySelector("#set-link");
  document.querySelector("#copy-set").onclick = async () => {
    const link = new URL(location.href);
    link.hash = "/" + instance(sheet ? "worksheet" : "set", cfg);
    try {
      await navigator.clipboard.writeText(link.href);
      notify("Set link copied without answers or scores.");
    } catch {
      input.hidden = false;
      input.value = link.href;
      input.select();
      notify("Copy the selected link.");
    }
  };
  try {
    const { showQuestions } = await import("./round.js");
    if (root.isConnected) await showQuestions(root, api, cfg, sheet);
  } catch {
    if (root.isConnected)
      root.innerHTML =
        '<p role="alert">This question set could not load. Check the connection, then reload the page.</p>';
  }
}
