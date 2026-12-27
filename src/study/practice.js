import {
  ArrowRight,
  Shuffle,
  ClipboardList,
  Printer,
  Check,
  Link2,
  RotateCcw,
  BookOpen,
  Target,
  ChevronRight,
  PencilLine,
} from "lucide";
import { guideFor } from "./examples.js";
import { applicationsFor } from "./applications.js";
import { readable } from "./plot.js";
import { feedback, nudge, rounding } from "./feedback.js";
import {
  config,
  scopes,
  kinds,
  sizes,
  randomSeed,
  setKey,
  scoreKey,
  setTitle,
  setSelection,
  makeItem,
  right,
  summary,
  saveAnswer,
} from "./sets.js";
import { recordApplication, schedule } from "../progress.js";
import { studyPaths } from "../course.js";
import "./practice.css";

const letter = (i) => String.fromCharCode(65 + i);
const unit = (q) => q.unit ?? q.l.unit;
const resultText = (q) =>
  q.concept
    ? letter(q.answer) + ". " + q.choices[q.answer]
    : readable(q.answer) + " " + unit(q);
const entered = (q, v) =>
  v === "skip"
    ? "Skipped"
    : q.concept
      ? letter(v) + ". " + q.choices[v]
      : v + " " + unit(q);
const lessonLink = (q) =>
  "lesson/" +
  q.l.slug +
  (q.concept ? "" : q.applied ? "?part=context" : "?example=" + q.a + q.b);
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
    const items = await Promise.all(
      setSelection(cfg).map(async (row) =>
        makeItem(
          row,
          row.applied
            ? await applicationsFor(row.l.path)
            : row.concept
              ? await guideFor(row.l.path)
              : null,
        ),
      ),
    );
    if (!root.isConnected) return;
    if (sheet) worksheet(root, api, items);
    else practice(root, api, cfg, items);
  } catch {
    if (root.isConnected)
      root.innerHTML =
        '<p role="alert">This question set could not load. Check the connection, then reload the page.</p>';
  }
}

function worksheet(root, { icon }, items) {
  root.innerHTML = `<div class="no-print worksheet-tools row">
 <label><input type="checkbox" id="with-key"> Include worked answer key</label>
 <button class="btn primary" id="print-set">${icon(Printer, 18)}Print or save PDF</button>
 </div>
 <div class="paper">
 <p class="write-name">Name ____________________________ &nbsp; Date ______________</p>
 <p>Choose one response for each concept. For calculations, show your reasoning and include units. ${rounding}</p>
 <ol class="questions">${items
   .map(
     (q, i) => `<li><h2>${i + 1}. ${q.l.title}</h2><p>${q.question}</p>
 ${q.concept ? q.choices.map((answer, j) => `<div class="paper-answer">${letter(j)}. ${answer}</div>`).join("") : `<div class="working-space">Answer ___________________ ${unit(q)}</div>`}
 </li>`,
   )
   .join("")}</ol>
 <section id="key-set" hidden><h2>Worked answer key</h2><ol class="questions">
 ${items.map((q, i) => `<li><h3>${i + 1}. ${q.l.title}</h3><strong>${resultText(q)}</strong><p>${q.steps}</p></li>`).join("")}</ol></section>
 </div>`;
  root.querySelector("#with-key").onchange = (e) =>
    (root.querySelector("#key-set").hidden = !e.target.checked);
  root.querySelector("#print-set").onclick = () => window.print();
}

function practice(root, { go, icon, state, persist }, cfg, questions) {
  const $ = (s) => root.querySelector(s);
  const stored = state.sets.find((row) => row.key === setKey(cfg));
  let items = questions,
    answers = stored ? [...stored.answers] : items.map(() => null),
    retry = false;
  let index = answers.indexOf(null);
  function answer(value) {
    if (answers[index] !== null) return;
    const item = items[index];
    const correct = right(item, value);
    if (retry) answers[index] = value;
    else saveAnswer(state, cfg, items, answers, index, value);
    if (item.concept) {
      if (correct && !state.concepts.includes(item.l.slug))
        state.concepts.push(item.l.slug);
    } else if (item.applied) {
      if (correct) recordApplication(state, item.l.slug);
    } else schedule(state, item.l.slug, correct);
    persist();
    render();
    $("#set-feedback")?.focus({ preventScroll: true });
    $("#set-feedback")?.scrollIntoView({ block: "nearest" });
  }
  function move(i) {
    index = i;
    render();
    const target = $("#set-question") || $("#round-result");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }
  function results(s) {
    const stats = state.scores[scoreKey(cfg)];
    const next = { ...cfg, seed: cfg.seed === 999999 ? 1 : cfg.seed + 1 };
    root.innerHTML = `<div class="panel finish-set" id="round-result" tabindex="-1">
   <div class="row"><div><small>${retry ? "Retry" : "Set"} complete</small>
   <h2>${s.score === items.length ? "All correct" : s.missed.length + " to revisit"}</h2>
   </div><b class="score">${s.score} / ${items.length}</b></div>
   <progress value="${s.score}" max="${items.length}" aria-label="Correct answers"></progress>
   ${retry ? "<p>Retries leave your original score unchanged.</p>" : stats ? `<p>Personal best for these settings · ${stats.best} / ${cfg.count} in ${stats.count} completed ${stats.count === 1 ? "set" : "sets"}</p>` : ""}
   <div class="actions">
    ${s.missed.length ? `<button class="btn primary" id="retry-set">${icon(RotateCcw, 16)}Retry missed</button>` : ""}
    ${setLink(next, go, "New set" + icon(ArrowRight, 16), "btn" + (s.missed.length ? "" : " primary"))}
    ${retry ? '<button id="first-results" class="link">Original results</button>' : go("practice", "All sets")}
   </div>
   </div>
   <h2>Answer review</h2>
   ${items
     .map((q, i) => {
       const correct = right(q, answers[i]);
       return `<details class="check-row"><summary><span class="${correct ? "success" : "retry"}">${i + 1}. ${q.l.title}</span><small>${correct ? "Correct" : answers[i] === "skip" ? "Skipped" : "Revisit"}</small></summary>
        <p>${q.question}</p>
        ${correct ? "" : `<p>Your response · ${entered(q, answers[i])}</p>`}
        ${!correct && !q.concept && answers[i] !== "skip" ? `<p class="retry">${feedback(answers[i], q)}</p>` : ""}
        <p class="success">${resultText(q)}</p><p>${q.steps}</p>
        ${go(lessonLink(q), icon(BookOpen, 16) + "Study this example")}
       </details>`;
     })
     .join("")}`;
    if ($("#retry-set"))
      $("#retry-set").onclick = () => {
        items = s.missed.map((i) => items[i]);
        answers = items.map(() => null);
        retry = true;
        move(0);
      };
    if ($("#first-results"))
      $("#first-results").onclick = () =>
        practice(root, { go, icon, state, persist }, cfg, questions);
  }
  function render() {
    const s = summary(items, answers);
    if (index < 0) {
      results(s);
      return;
    }
    const q = items[index],
      value = answers[index],
      done = value !== null,
      ok = done && right(q, value);
    const next = s.open.find((i) => i > index) ?? s.open[0] ?? -1;
    const prompt = q.concept
      ? `<div class="choices">${q.choices.map((choice, i) => `<button data-pick="${i}" ${done ? "disabled" : ""} class="${done ? (i === q.answer ? "right" : value === i ? "wrong" : "") : ""}"><span>${letter(i)}</span>${choice}</button>`).join("")}</div>`
      : done
        ? `<p>Your response · ${entered(q, value)}</p>`
        : `<form id="set-check" class="actions"><input type="number" step="any" required placeholder="Your answer" aria-label="Numerical answer"><b>${unit(q)}</b><button class="btn primary small">Check answer</button></form><small>${rounding}</small>${nudge(q.l, q.hint)}`;
    root.innerHTML = `<div class="panel practice round-question" id="set-question" tabindex="-1">
    <div class="row"><small>${retry ? "Retry" : "Question"} ${index + 1} of ${items.length}</small><small>${s.score} correct</small></div>
    <progress max="${items.length}" value="${items.length - s.open.length}" aria-label="Questions answered"></progress>
    <h2>${q.l.title}</h2>
    <p id="set-prompt">${q.question}</p>
    ${prompt}
    ${
      done
        ? `<div id="set-feedback" tabindex="-1" role="status">
    <h3 class="${ok ? "success" : "retry"}">${ok ? "Correct" : value === "skip" ? "Skipped" : "Review this one"}</h3>
    ${!ok && !q.concept && value !== "skip" ? `<p class="retry">${feedback(value, q)}</p>` : ""}
    <p><b>${resultText(q)}</b></p><p>${q.steps}</p>
    <div class="actions"><button class="btn primary" id="next-item">${s.finished ? "See results" : "Next question"}${icon(ArrowRight, 17)}</button>
    ${go(lessonLink(q), "Open lesson" + icon(BookOpen, 16))}</div>
    </div>`
        : `<div class="row skip-row"><button class="link" id="skip-item">Skip and see answer</button><small>${q.concept ? "Choose one" : "Enter a number"}</small></div>`
    }
    </div>
    <div class="question-map" aria-label="Jump to a question">
     ${items
       .map((q, i) => {
         const answered = answers[i] !== null;
         const label = answered
           ? right(q, answers[i])
             ? "Correct"
             : "Revisit"
           : "Open";
         return `<button type="button" data-number="${i}" aria-current="${i === index ? "step" : "false"}" aria-label="Question ${i + 1}, ${label}" class="${label.toLowerCase()}">${i + 1}</button>`;
       })
       .join("")}
    </div>
    <small>${retry ? "These retries are for practice and leave your first score intact." : "Your first answer counts. Use the numbered buttons to move between questions. Skips count as misses."}</small>`;
    root
      .querySelectorAll("[data-number]")
      .forEach((b) => (b.onclick = () => move(Number(b.dataset.number))));
    if (done) {
      $("#next-item").onclick = () => move(next);
      return;
    }
    $("#skip-item").onclick = () => answer("skip");
    if (q.concept)
      root
        .querySelectorAll("[data-pick]")
        .forEach((b) => (b.onclick = () => answer(Number(b.dataset.pick))));
    else
      $("#set-check").onsubmit = (e) => {
        e.preventDefault();
        const field = $("#set-check input");
        if (Number.isFinite(field.valueAsNumber))
          answer(String(field.valueAsNumber));
      };
  }
  render();
}
