import { titles as debugTitles } from "./debug/titles.js";
import { validCheckpoints } from "./film/prompts.js";
import { workshops, comparisons } from "./workshops/catalog.js";
import { solved } from "./workshops/model.js";
import {
  workshopList,
  workshopPage,
  comparisonPage,
  activityRecords,
} from "./workshops/views.js";
import {
  community,
  communityRecord,
  mountCommunity,
} from "./workshops/community.js";
import { GraduationCap, CodeXml } from "lucide";
import { offlinePage, mountOffline } from "./offline/page.js";
import { capstones } from "./capstones/catalog.js";
import { designProgress } from "./capstones/records.js";
import {
  designRecords,
  designList,
  designBanner,
  designPage,
  designTitle,
} from "./capstones/projects.js";
import { handbook, handbookRecords, setupHandbook } from "./study/handbook.js";
import { workbooks } from "./study/workbooks.js";
import {
  practiceLobby,
  setupLobby,
  roundPage,
  loadRound,
} from "./study/practice.js";
import { mountExamples, jumpLinks, listenText } from "./study/examples.js";
import {
  filmRecords,
  filmPath,
  library,
  loadLibrary,
  filmView,
  mountFilm,
  featureLink,
} from "./film/library.js";
import { foundations, related } from "./content/connections.js";
import "./style.css";
import "./study/plots.css";
import { labTools } from "./experiments/notebook.js";
import {
  createElement,
  Search,
  Bookmark,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Target,
  TimerReset,
  Library,
  FlaskConical,
  BookOpen,
  Box,
  Check,
  Volume2,
  VolumeX,
  Download,
  Upload,
  Heart,
  Menu,
  Play,
  CircleCheck,
  LayoutGrid,
  List,
  Sigma,
  Orbit,
  FolderCode,
  Lightbulb,
  RefreshCw,
  Map,
  NotebookPen,
  ClipboardCheck,
} from "lucide";
import { lessons, paths, studyPaths, problem, accepts } from "./course.js";
import { labs, labsFor } from "./labs.js";
import { readable } from "./study/plot.js";
import { feedback, nudge, rounding } from "./study/feedback.js";
import { clean, empty, read, key, queue, schedule } from "./progress.js";
const $ = (s) => document.querySelector(s);
const main = $("main"),
  dialog = $("dialog");
const repo = "https://github.com/dmoliveira/physics-atlas";
const forum = repo + "/discussions";
const support = "https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00";
const icon = (item, size = 19) =>
  createElement(item, {
    width: size,
    height: size,
    "stroke-width": 1.8,
    "aria-hidden": "true",
  }).outerHTML;
const ext = (url, text, cls = "link") =>
  `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text} ${icon(ArrowUpRight, 16)}</a>`;
const go = (url, text, cls = "link") =>
  `<a class="${cls}" href="#/${url}">${text}</a>`;
const logo = go(
  "",
  '<img src="./mark.svg" alt="" width="36" height="36">Physics Atlas',
  "brand",
);
const pad = (n) => String(n).padStart(2, "0");
let filter = "All",
  year = 0,
  dimension = "all",
  state,
  dispose,
  noticeTimer,
  temporary = false;
function notify(msg) {
  $("#notice").textContent = msg;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => ($("#notice").textContent = ""), 3200);
}
try {
  state = read();
} catch {
  state = empty();
  temporary = true;
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    temporary = true;
    notify("Storage unavailable. Use My learning to export your work.");
  }
}
function toggle(key, value) {
  const list = state[key];
  if (list.includes(value)) list.splice(list.indexOf(value), 1);
  else list.push(value);
  persist();
}
const records = studyPaths
  .flatMap((p) => [
    {
      url: "path/" + p.id,
      title: p.title,
      type: "Learning path",
      words: p.description,
      i: Map,
    },
    ...p.items.map((l) => ({
      url: "lesson/" + l.slug,
      title: l.title,
      type: p.title,
      words: [l.idea, l.apply, l.formula, l.unit].join(" "),
      i: BookOpen,
    })),
    ...labsFor(p.id).map((l) => ({
      url: "lab/" + l.id,
      title: l.name,
      type: (l.spatial ? "3D" : "2D") + " interactive lab",
      words: p.title + " " + l.description + " " + l.formula,
      i: FlaskConical,
    })),
    {
      url: "debug/" + p.id,
      title: debugTitles[p.id],
      type: "Debug the model",
      words: p.title + " JavaScript repair code programming",
      i: CodeXml,
    },
    {
      url: "project/" + p.id,
      title: p.project,
      type: "Project",
      words: p.milestones.join(" "),
      i: FolderCode,
    },
  ])
  .concat(
    filmRecords,
    [
      {
        url: "debug",
        title: "Debug the model",
        type: "Programming exercises",
        words: "repair JavaScript tests code",
        i: CodeXml,
      },
    ],
    handbookRecords,
    designRecords,
    activityRecords,
    communityRecord,
    [
      {
        url: "workbooks",
        title: "Workbooks",
        type: "Study tools",
        words: "pdf printable teaching classroom handouts answer keys",
        i: BookOpen,
      },
      {
        url: "practice",
        title: "Practice sets",
        type: "Study tools",
        words: "quiz exercises worksheet print questions",
        i: Target,
      },
      {
        url: "practice?kind=applications",
        title: "Application challenges",
        type: "Study tools",
        words: "real world examples problems in context",
        i: Lightbulb,
      },
      {
        url: "review",
        title: "Spaced practice",
        type: "Study tools",
        words: "review due",
        i: TimerReset,
      },
      {
        url: "offline",
        title: "Offline downloads",
        type: "Study tools",
        words: "install travel cache downloads offline storage internet",
        i: Download,
      },
      {
        url: "resources",
        title: "Reading list",
        type: "Study tools",
        words: "Textbooks references",
        i: Library,
      },
    ],
  );
const back = (url = "", text = "Explore") =>
  go(url, icon(ArrowLeft, 16) + text, "back");
function save(url) {
  const on = state.saved.includes(url);
  const name = records.find((r) => r.url === url)?.title;
  const label = (on ? "Remove bookmark for " : "Bookmark ") + name;
  return `<button data-save="${url}" aria-pressed="${on}" class="icon save" aria-label="${label}" title="${label}">${icon(Bookmark, 19)}</button>`;
}
function resume() {
  const current = lessons.find((l) => l.slug === state.last);
  if (!current)
    return lessons.find((l) => !state.done.includes(l.slug)) || lessons[0];
  const ix = lessons.indexOf(current);
  return (
    [...lessons.slice(ix), ...lessons.slice(0, ix)].find(
      (l) => !state.done.includes(l.slug),
    ) || current
  );
}
const searchKeys = /Mac|iPhone|iPad/.test(navigator.platform)
  ? "⌘ K"
  : "Ctrl K";
const logoSearch = `<button class="search" data-action="search" aria-keyshortcuts="Control+k Meta+k">${icon(Search, 18)} <span>Search</span> <kbd>${searchKeys}</kbd></button>`;
function header(active) {
  const navs = [
    ["", "Explore"],
    ["labs", "Labs"],
    ["videos", "Videos"],
    ["projects", "Projects"],
  ];
  $("header").innerHTML = `<div class="wrap header">${logo}
 <nav aria-label="Main">${navs.map(([url, name]) => `<a ${url === active ? 'aria-current="page"' : ""} href="#/${url}">${name}</a>`).join("")}
 <details class="study-menu"><summary class="${active === "study" ? "study-active" : ""}">Study ${icon(ChevronDown, 15)}</summary>
 <div>${go("workshops", icon(GraduationCap, 17) + "Guided workshops") + go("debug", icon(CodeXml, 17) + "Debug the model") + go("practice", icon(Target, 17) + "Practice sets") + go("workbooks", icon(BookOpen, 17) + "Workbooks") + go("review", icon(TimerReset, 17) + "Spaced practice") + go("handbook", icon(Sigma, 17) + "Handbook") + go("resources", icon(Library, 17) + "Reading list") + go("offline", icon(Download, 17) + "Offline downloads")}</div></details>
 <a ${active === "learning" ? 'aria-current="page"' : ""} href="#/learning">My learning</a>
 <a href="#/community" ${active === "community" ? 'aria-current="page"' : ""}>Community</a></nav>
 <div class="tools">${logoSearch}<a class="icon" aria-label="Bookmarks" title="Bookmarks" href="#/bookmarks">${icon(Bookmark, 22)}<span id="pin" ${state.saved.length ? "" : "hidden"}></span></a>
 <button class="icon mobile" aria-label="Menu" data-action="menu" aria-expanded="false">${icon(Menu, 24)}</button></div></div>`;
}
$("footer").innerHTML =
  `<div class="wrap row">${logo}<div class="actions">${go("practice", "Practice") + go("resources", "Reading list") + go("offline", "Offline") + ext(repo, "GitHub") + go("community", "Community") + ext(support, icon(Heart, 16) + "Support")}</div></div>`;
function hero() {
  const started = state.last || state.done.length;
  return `<section class="hero"><div class="wrap">
 <div class="copy"><div class="eyebrow"><span></span>For computer science & engineering</div>
 <h1>Physics in motion<span>.</span></h1>
 <p>Build intuition through visual lessons, interactive simulations, and real-world engineering projects.</p>
 <div class="actions">${go("lesson/" + resume().slug, (started ? "Continue learning" : "Start learning") + icon(ArrowRight), "btn primary") + go("labs", icon(FlaskConical) + "Explore labs", "btn glass")}</div></div>
 ${go("lab/9", icon(Orbit, 18) + "Orbital mechanics" + icon(ArrowUpRight, 15), "spotlight")}
 </div></section>`;
}
const progress = (n, total) =>
  `<progress value="${n}" max="${total}" aria-label="${n} of ${total} complete"></progress>`;
const completed = (p) =>
  p.items.filter((l) => state.done.includes(l.slug)).length;
function card(p, mode = "path", lab) {
  const url = mode + "/" + (lab?.id ?? p.id),
    isLab = mode === "lab",
    isPath = mode === "path";
  const name = isPath ? p.title : isLab ? lab.name : p.project;
  const meta = isPath
    ? icon(BookOpen, 16) +
      p.items.length +
      " lessons" +
      icon(FlaskConical, 16) +
      labsFor(p.id).length +
      " labs" +
      icon(FolderCode, 16) +
      "1 project"
    : isLab
      ? icon(Box, 16) +
        (lab.spatial ? "3D" : "2D") +
        " simulation" +
        icon(Play, 15) +
        "Video guide"
      : icon(ClipboardCheck, 16) + "3 milestones";
  const n = completed(p);
  const image = isLab ? "posters/" + lab.id : "art/" + p.film;
  return `<article class="card ${isLab ? "lab-card" : ""}">
 <div class="art"><img ${p.order < 4 ? "" : 'loading="lazy"'} src="./${image}.webp" alt="">${save(url)}</div>
 <div class="body"><div class="category ${p.level.toLowerCase()}">${isPath ? "Path " + pad(p.order) + " · Year " + p.year : p.title} <i></i> ${p.level}</div>
 <h3>${go(url, name, "stretch")}</h3>
 <div class="meta">${meta}</div>
 ${isPath && n ? `<div class="meter">${progress(n, p.items.length)}${n}/${p.items.length}</div>` : isLab && state.challenges.includes(lab.id) ? '<div class="success">Challenge completed</div>' : state.projects.includes(url) ? '<div class="success">Completed</div>' : ""}</div></article>`;
}
function catalogue(mode) {
  const selected = studyPaths.filter(
    (p) =>
      (filter === "All" || filter === p.level) && (!year || year === p.year),
  );
  const tiles = selected.flatMap((p) =>
    mode === "lab"
      ? labsFor(p.id)
          .filter(
            (l) =>
              dimension === "all" || (l.spatial ? "3D" : "2D") === dimension,
          )
          .map((l) => card(p, mode, l))
      : [card(p, mode)],
  );
  let title =
    mode === "path"
      ? "Learning paths"
      : mode === "lab"
        ? "Interactive labs"
        : "Projects";
  const top =
    mode === "path"
      ? ""
      : `<div class="intro">${back()}<h1>${title}</h1><p>${mode === "lab" ? "Change a parameter, watch the result, then test your prediction." : "Start with a prediction and a short JavaScript function. Compare your result with a worked solution, then download the program and data for your own experiments."}</p></div>`;
  return `${mode === "path" ? hero() : ""}<section class="wrap section">${top}${mode === "project" ? designBanner(mediaAPI()) : ""}
 <div class="row catalogue">${mode === "path" ? `<div class="route-choice"><h2>${title}</h2>${go("workshops", icon(GraduationCap, 17) + "Guided workshops " + icon(ArrowRight, 15))}</div>` : mode === "project" ? `<div class="route-choice"><h2>All topics</h2>${go("debug", icon(CodeXml, 17) + "Debug the model " + icon(ArrowRight, 15))}</div>` : "<h2>All topics</h2>"}
 <div class="actions filters">
 ${mode === "lab" ? `<select aria-label="Lab dimensions" id="dimension">${["all", "2D", "3D"].map((d) => `<option value="${d}" ${dimension === d ? "selected" : ""}>${d === "all" ? "2D & 3D" : d}</option>`).join("")}</select>` : ""}
 <select aria-label="Study year" id="year">${[0, 1, 2, 3, 4].map((n) => `<option value="${n}" ${n === year ? "selected" : ""}>${n ? "Year " + n : "All years"}</option>`).join("")}</select>
 <div class="switch" aria-label="Level">${["All", "Core", "Advanced"].map((v) => `<button data-filter="${v}" aria-pressed="${v === filter}">${v}</button>`).join("")}</div>
 <button data-action="view" class="icon view" aria-label="Switch to ${state.list ? "grid" : "list"} view" title="Switch view">${icon(state.list ? LayoutGrid : List, 21)}</button></div></div>
 <div class="cards ${state.list ? "list" : ""}">${tiles.join("") || '<div class="panel"><h3>No matching labs</h3><p>Try a different year or dimension.</p><button class="link" data-action="clear">Clear filters</button></div>'}</div></section>`;
}
const pathHeader = (p) =>
  `<div class="category ${p.level.toLowerCase()}">Year ${p.year}<i></i>Path ${pad(p.order)}<i></i>${p.level}</div>`;
function listRow(r, done = false) {
  return go(
    r.url,
    `${icon(done ? CircleCheck : r.i, 22)}<span><strong>${r.title}</strong><small>${r.type}</small></span>${icon(ChevronRight)}`,
    "entry" + (done ? " finished" : ""),
  );
}
const rowFor = (url, done) =>
  listRow(
    records.find((r) => r.url === url),
    done,
  );
function mediaAPI() {
  return { go, icon, back, save, notify, persist, state, ext };
}
function lessonList(p, current) {
  return `<div class="panel outline"><h3>${p.title}</h3><div class="meter">${progress(completed(p), p.items.length)}${completed(p)}/${p.items.length}</div>
 ${p.items.map((l) => go("lesson/" + l.slug, `<span>${state.done.includes(l.slug) ? icon(CircleCheck, 18) : pad(l.number)}</span>${l.title}`, "chapter " + (current === l.slug ? "here" : ""))).join("")}
 ${rowFor("film/" + p.film, state.watched.includes(p.film))}${labsFor(p.id)
   .map((l) => rowFor("lab/" + l.id, state.challenges.includes(l.id)))
   .join(
     "",
   )}${rowFor("debug/" + p.id, state.repairs.includes(p.id))}${rowFor("project/" + p.id, state.projects.includes("project/" + p.id))}
 ${go("practice?scope=p" + p.id, icon(Target, 22) + "<span><strong>Practise this path</strong><small>Quiz or printable worksheet</small></span>" + icon(ChevronRight), "entry")}</div>`;
}
function pathView(p) {
  const next = p.items.find((l) => !state.done.includes(l.slug)) || p.items[0];
  const review = foundations(p);
  return `<section class="wrap section">${back()}<div class="columns"><div>
 <img class="cover" src="./art/${p.film}.webp" alt="">${pathHeader(p)}
 <div class="row"><h1>${p.title}</h1>${save("path/" + p.id)}</div><p class="lead">${p.description}</p>
 <p><b>What you’ll need</b> · ${p.requires}</p>
 ${review.length ? `<div class="actions foundations" role="group" aria-label="Review earlier lessons">${review.map((l) => go("lesson/" + l.slug, icon(BookOpen, 16) + l.title, "btn small")).join("")}</div>` : ""}
 ${go("lesson/" + next.slug, (completed(p) ? "Continue path" : "Start path") + icon(ArrowRight), "btn primary")}
 <div class="actions path-practice">${go("practice?scope=p" + p.id, icon(Target, 17) + "Practice set") + go("practice?scope=p" + p.id + "&kind=applications", icon(Lightbulb, 17) + "Applications") + go("worksheet?scope=p" + p.id + "&seed=1", icon(ClipboardCheck, 17) + "Worksheet")}${go("handbook?path=" + p.id, icon(Sigma, 17) + "Equations")}</div>
 ${featureLink(p.film, mediaAPI())}
 <h2>What you’ll build</h2><p>${p.milestones[0]}</p>
 ${go("project/" + p.id, p.project + icon(ArrowRight))}
 <h2>Further reading</h2><div id="reading-links">${go("resources", "View reading list")}</div>
 </div>${lessonList(p)}</div></section>`;
}
const listen = `<button class="btn small" data-action="listen" aria-controls="narration" aria-expanded="false">${icon(Volume2, 17)} Listen</button>`;
function lessonView(l) {
  const p = paths[l.path - 1],
    ex = problem(l, 4, 3);
  const next = lessons[lessons.indexOf(l) + 1],
    done = state.done.includes(l.slug);
  const previous = lessons[lessons.indexOf(l) - 1];
  const connection = related(l);
  return `<section class="wrap section">${back("path/" + p.id, p.title)}
 <div class="columns"><article class="reading">
 <div class="row">${pathHeader(p)}<div class="actions">${listen}${save("lesson/" + l.slug)}</div></div>
 <h1>${l.title}</h1>${jumpLinks()}
 <section id="narration" class="panel" hidden>
 <b>Listen to the main idea</b>
 <audio controls preload="none" src="./audio/${l.slug}.mp3" aria-label="Narrated introduction"></audio>
 <div class="actions"><a download href="./audio/${l.slug}.mp3" class="link">${icon(Download, 16)}Download MP3</a>
 <button data-action="read" class="btn small">${icon(Volume2, 16)}Read full lesson aloud</button></div>
 <small>The recording covers the paragraph below. Full reading uses your device’s voice.</small>
 </section>
 <div id="spoken"><p class="lead">${l.idea}</p>
 <div class="equation">${l.formula}</div>
 <div id="extra"><h2>Worked example</h2><p>${ex.question}</p>
 <p>${ex.steps}</p><p class="answer">Result &nbsp; <b>${readable(ex.answer)} ${l.unit}</b></p>
 <div class="callout" id="context" tabindex="-1"><h3>${icon(Lightbulb)} Try it in context</h3><p>${l.apply}</p></div></div></div>
 <section class="panel practice" id="numeric" tabindex="-1"><div class="row"><h2>Practice with numbers</h2><button class="icon" data-action="another" title="New problem" aria-label="New problem">${icon(RefreshCw)}</button></div>
 <div id="exercise"></div></section>
 <details class="notes" id="study-notes" tabindex="-1" ${state.notes[l.slug] ? "open" : ""}><summary>${icon(NotebookPen)} My notes</summary>
 <textarea id="notes" aria-label="Personal notes" maxlength="6000" placeholder="Write a prediction or question…"></textarea><small>Saved in this browser. Export a backup from My learning.</small></details>
 <div class="actions">${labsFor(l.path)
   .map((m) => go("lab/" + m.id, icon(FlaskConical) + m.name, "btn small"))
   .join("")}${ext(forum + "/new?category=q-a", "Ask a question", "btn")}</div>
 ${connection ? `<p class="related-lesson">${paths[connection.path - 1].order < p.order ? "Review" : "Explore next"} · ${go("lesson/" + connection.slug, connection.title + icon(ArrowRight, 16))}</p>` : ""}
 <div class="finish actions"><button class="btn ${done ? "" : "primary"}" data-action="complete">${icon(done ? CircleCheck : Check)} ${done ? "Completed · Undo" : "Mark complete"}</button>
 ${l.number === p.items.length ? go("project/" + l.path, "Open project" + icon(ArrowRight), "btn") : ""}</div>
 <div class="row next">${previous ? go("lesson/" + previous.slug, icon(ArrowLeft, 16) + previous.title) : "<span></span>"}
 ${next ? go("lesson/" + next.slug, next.title + icon(ArrowRight, 16)) : go("learning", "View progress")}</div>
 </article>${lessonList(p, l.slug)}</div></section>`;
}
function exercise(l) {
  const roll = () => 2 + Math.floor(Math.random() * 8);
  let q;
  do {
    const a = roll(),
      b = roll();
    q = { ...problem(l, a, b), l, a, b };
  } while (
    q.question === problem(l, 4, 3).question ||
    q.question === $("#task")?.textContent
  );
  $("#exercise").innerHTML = `<p id="task">${q.question}</p>
 <form class="actions" id="check"><input type="number" step="any" required placeholder="Your answer" aria-label="Your answer"><b>${l.unit}</b><button class="btn primary small">Check answer</button></form>
 <small>${rounding}</small>
 <div id="feedback" role="status"></div>${nudge(l)}<details><summary>Show steps</summary><p>${q.steps}</p><b>${readable(q.answer)} ${l.unit}</b></details>`;
  $("#check").onsubmit = (e) => {
    e.preventDefault();
    const value = $("#check input").value;
    const right = accepts(value, q.answer);
    schedule(state, l.slug, right);
    persist();
    $("#feedback").innerHTML = right
      ? `<p class="success">Correct! ${q.steps}</p>${mode === "review" ? '<button class="link" data-action="advance">Continue review ' + icon(ArrowRight, 16) + "</button>" : '<button class="link" data-action="another">Try another ' + icon(RefreshCw, 16) + "</button>"}`
      : `<p class="retry">Try again. ${feedback(value, q)}</p>`;
  };
}
function projectView(p) {
  const url = "project/" + p.id;
  return `<section class="wrap section">${back("projects", "Projects")}<div class="columns"><article class="reading">
 <img class="cover" src="./art/${p.film}.webp" alt="">
 <div class="row">${pathHeader(p)}${save(url)}</div><h1>${p.project}</h1>
 <ol class="steps">${p.milestones.map((m, j) => `<li><b>${["Predict", "Build & test", "Explain"][j]}</b><p>${m}</p></li>`).join("")}</ol>
 <section class="panel" id="tutorial"></section>
 <details class="panel" id="project-solution"><summary>Worked solution</summary></details>
 <h2>Debug the model</h2>
 <p>Repair one expression, compare the curves and test 25 input pairs.</p>
 ${rowFor("debug/" + p.id, state.repairs.includes(p.id))}
 <div class="callout"><h3>Share your findings</h3><p>Post your assumptions, a graph or a short code sample, and one result that surprised you. Remove any private data before sharing.</p>
 ${ext(forum + "/new?category=show-and-tell", "Show and tell")}</div>
 <button class="btn primary" data-action="project">${icon(Check)}${state.projects.includes(url) ? "Completed · Undo" : "Mark project complete"}</button>
 </article>${lessonList(p)}</div></section>`;
}
function labView(l) {
  const p = paths[l.path - 1];
  return `<section class="wrap section">${back("labs", "Interactive labs")}<div class="columns">
 <article class="reading lab"><div class="row">${pathHeader(p)}${save("lab/" + l.id)}</div><h1>${l.name}</h1>
 <div id="player"></div>${labTools(l, icon, state)}<h2>How it works</h2><p>${l.description}</p><div class="equation">${l.formula}</div>
 <h2 id="clip">Watch the experiment</h2><p>18 seconds · Silent with on-screen explanations</p>
 <video controls playsinline preload="none" poster="./posters/${l.id}.webp" aria-label="${l.name} demonstration" src="./clips/${l.id}.mp4"></video>
 <details><summary>Video transcript</summary>${l.shots.map(([a, b, line], j) => `<p><b>0:${pad(j * 6)}</b> · ${l.controls.map(([name, unit], k) => name + " " + [a, b][k] + unit).join(", ")}<br>${line}</p>`).join("")}</details>
 ${ext(forum + "/new?category=q-a", "Ask about this experiment")}${featureLink(p.film, mediaAPI())}</article>${lessonList(p)}</div></section>`;
}

function savedView() {
  return `<section class="wrap section narrow">${back("learning", "My learning")}<h1>Bookmarks</h1>
 <p>Saved in this browser, newest first.</p>
 ${
   state.saved.length
     ? [...state.saved]
         .reverse()
         .map(
           (url) =>
             `<div class="row bookmark">${rowFor(url)}${save(url)}</div>`,
         )
         .join("")
     : `<div class="panel empty">${icon(Bookmark, 32)}<h2>Save a place to come back to</h2><p>Use the bookmark icon on a lesson, path, film, lab or project.</p>${go("", "Browse paths" + icon(ArrowRight), "btn primary")}</div>`
 }</section>`;
}
function review() {
  const { due, started } = queue(state);
  current = due[0];
  return `<section class="wrap section narrow">${back("learning", "My learning")}
  <h1>Spaced practice</h1>
  ${
    current
      ? `<p>${due.length} due · Retrieve the idea before checking your notes.</p>
  <div class="panel practice"><h2>${current.title}</h2><div id="exercise"></div></div>
  <div class="finish actions">${go("lesson/" + current.slug, icon(BookOpen) + "Read the lesson")}${go("learning", "Finish for now")}</div>`
      : `<div class="panel"><h2>${started.length ? "You’re all caught up" : "Start your first review"}</h2>
    <p>${started.length ? "Next review on " + new Date(state.reviews[started[0].slug].due).toLocaleString() + "." : "Complete a lesson or attempt a practice question to add it to your review queue."}</p>
    ${go("lesson/" + resume().slug, "Continue learning" + icon(ArrowRight), "btn primary")}</div>`
  }
  <h2>How reviews work</h2><p>After a correct answer, you’ll see this topic again in 1, 3, 7, 14, 30, 90, 180 and then 365 days. A missed answer returns the topic to today’s queue. Extra correct answers between reviews keep your next date.</p></section>`;
}
function learning() {
  const next = resume(),
    nextTask = lessons.find((l) => !state.applications.includes(l.slug)),
    notes = Object.keys(state.notes).filter((k) => state.notes[k]);
  return `<section class="wrap section">${back()}<div class="row"><h1>My learning</h1>${go("bookmarks", icon(Bookmark) + "Bookmarks (" + state.saved.length + ")", "btn")}</div>
 <div class="metrics">${[
   [state.done.length, lessons.length, "Lessons completed"],
   [state.practice.length, lessons.length, "Lessons with a correct answer"],
   [state.concepts.length, lessons.length, "Concept checks passed"],
   [state.challenges.length, labs.length, "Lab challenges solved"],
   [state.projects.length, paths.length, "Path projects completed"],
   [
     capstones.filter((c) => designProgress(c, state.designs[c.id]).done)
       .length,
     capstones.length,
     "Capstone projects completed",
   ],
 ]
   .map(
     ([n, t, label]) =>
       `<div class="panel"><h2>${n} / ${t}</h2><p>${label}</p>${progress(n, t)}</div>`,
   )
   .join("")}</div>
 <div class="columns"><div><h2>${state.last ? "Continue learning" : "Start learning"}</h2>
 ${rowFor("lesson/" + next.slug)}
 <h2>Your four-year study plan</h2>
 <p>Work at your own pace. Each year has six paths. Each path includes eight lessons, two labs and a programming project. Each year ends with a design challenge.</p>
 ${[1, 2, 3, 4]
   .map(
     (
       y,
     ) => `<h3 class="year">Year ${y} · ${["Motion, maths & waves", "Fields, signals & light", "Engineering systems", "Models & modern physics"][y - 1]}</h3>
 ${studyPaths
   .filter((p) => p.year === y)
   .map((p) =>
     go(
       "path/" + p.id,
       `<img src="./art/${p.film}.webp" alt=""><span><strong>${p.title}</strong><small>${completed(p)}/${p.items.length} lessons · ${state.projects.includes("project/" + p.id) ? "Project complete" : "Project open"}</small></span>${icon(ChevronRight)}`,
       "entry",
     ),
   )
   .join("")}
   ${go("capstone/" + y, `<img src="./art/${20 + y}.webp" alt=""><span><strong>Capstone · ${capstones[y - 1].title}</strong><small>${designTitle(capstones[y - 1], state)}</small></span>${icon(ChevronRight)}`, "entry")}`,
   )
   .join("")}
 </div><div>
 <div class="panel"><h3>Applications</h3><p>${state.applications.length} of ${lessons.length} solved</p>
 ${nextTask ? `<p>${go("lesson/" + nextTask.slug + "?part=context", "Next challenge · " + nextTask.title + icon(ArrowRight, 16))}</p>` : ""}
 ${go("practice?kind=applications", "Practise applications" + icon(ArrowRight, 16), "btn small")}</div>
 <div class="panel"><h3>Practice sets</h3><p>${Object.values(state.scores).reduce((n, row) => n + row.count, 0)} completed · ${state.sets.filter((row) => row.answers.includes(null)).length} in progress</p>${go("practice", "Choose a set" + icon(ArrowRight, 16), "btn small")}</div>
 <div class="panel"><h3>Guided workshops</h3>
 <p>${state.predictions.length} of ${comparisons.length} predictions solved. Compare two experiments side by side.</p>
 ${workshops
   .filter((w) => solved(w, state) > 0)
   .map((w) =>
     go(
       "workshop/" + w.slug,
       icon(solved(w, state) === 4 ? CircleCheck : GraduationCap, 18) +
         w.title +
         " · " +
         solved(w, state) +
         "/4",
       "entry",
     ),
   )
   .join("")}
 ${go("workshops", "Choose a workshop " + icon(ArrowRight, 16), "btn small")}</div>
 <div class="panel"><h3>Debug the model</h3>
 <p>${state.repairs.length} of ${paths.length} programs repaired. Resume an expression or start a new challenge.</p>
 ${studyPaths
   .filter(
     (p) =>
       Object.hasOwn(state.programs, p.id) && !state.repairs.includes(p.id),
   )
   .map((p) => rowFor("debug/" + p.id))
   .join("")}
 ${go("debug", "Programming exercises " + icon(ArrowRight, 16), "btn small")}</div>
 <div class="panel"><h3>Spaced practice</h3>
 <p>Revisit lessons with fresh numbers and longer intervals as you improve.</p>
 ${go("review", "Review queue (" + queue(state).due.length + " due)" + icon(ArrowRight, 16), "btn small")}</div>
 <div class="panel"><h3>Progress backup</h3><p>${temporary ? "Browser storage is unavailable. Download your work before leaving." : "Notes, bookmarks and progress stay in this browser. Back up before clearing site data or switching devices."}</p>
 <div class="actions"><button class="btn small" data-action="export">${icon(Download, 16)}Export</button><button class="btn small" data-action="import">${icon(Upload, 16)}Import</button><input type="file" accept=".json" id="backup" hidden></div></div>
 <div class="panel"><h3>Study offline</h3><p>Save the course to use without an internet connection. Choose media and workbooks separately.</p>${go("offline", icon(Download, 16) + "Offline downloads", "btn small")}</div>
 <h2>My notes</h2>${notes.length ? notes.map((k) => rowFor("lesson/" + k)).join("") : "<p>Notes you write in a lesson will appear here.</p>"}
 <h2>Video progress</h2><p>${state.watched.length} of ${filmRecords.length} films watched · ${state.filmChecks.length} of ${validCheckpoints.length} questions solved</p>
 ${filmRecords
   .filter((record) => state.videoTime[record.url.split("/")[1]])
   .map((record) => listRow({ ...record, type: "Resume film" }))
   .join("")}
 ${go("videos", "Open videos and audio" + icon(ArrowRight, 16))}
 <h2>Lab notebooks</h2><p>${state.challenges.length} of ${labs.length} challenges completed</p>
 ${
   labs
     .filter(
       (l) =>
         state.labNotes[l.id] ||
         state.runs[l.id]?.length ||
         state.challenges.includes(l.id),
     )
     .map((l) =>
       listRow(
         {
           url: "lab/" + l.id,
           title: l.name,
           type:
             (state.runs[l.id]?.length || 0) +
             " runs" +
             (state.labNotes[l.id] ? " · Notes" : ""),
           i: NotebookPen,
         },
         state.challenges.includes(l.id),
       ),
     )
     .join("") ||
   go("labs", "Record your first experiment " + icon(ArrowRight, 16))
 }
 <h2>Study together</h2><p>Ask about a tricky calculation or compare your results with other learners. Posting requires a GitHub account.</p>
 ${go("community", "Community and partner activities")}</div></div></section>`;
}
function resources() {
  return `<section class="wrap section narrow">${back()}<h1>Reading list</h1><p>Go deeper with an open textbook, a lecture or a programming guide.</p>
 <div id="reading-links"><p role="status">Loading reading list…</p></div></section>`;
}
let current, unit, mode;
function updateConnection() {
  const tag = $("#connection-state");
  if (navigator.onLine || $("#downloads")) {
    tag?.remove();
  } else if (!tag) {
    main.insertAdjacentHTML(
      "afterbegin",
      `<div id="connection-state" role="status">Offline · ${go("offline", "Manage saved files")}</div>`,
    );
  }
}
window.addEventListener("offline", updateConnection);
window.addEventListener("online", updateConnection);
// Load the drawing code with the simulation. A fast navigation can remove
// the original target before the module arrives.
async function loadSimulation(target, module, mount) {
  target.inert = true;
  try {
    const renderer = await module;
    if (!target.isConnected) return;
    dispose = mount(renderer, target);
    target.inert = false;
  } catch {
    if (!target.isConnected) return;
    target.inert = false;
    target.innerHTML =
      '<p role="status">Reload to open this simulation or check your offline download.</p>';
  }
}
function render(stay = false) {
  dispose?.();
  dispose = null;
  $("audio")?.pause();
  $("video")?.pause();
  stopSpeech();
  const [locationPath, params] = location.hash.slice(2).split("?");
  const [route, id] = locationPath.split("/");
  const workshop = route === "workshop" && workshops.find((w) => w.slug === id);
  const pair =
    route === "compare" && comparisons.find((t) => String(t.id) === id);
  const cap =
    route === "capstone" ? capstones.find((c) => String(c.id) === id) : null;
  const lab = route === "lab" ? labs.find((l) => String(l.id) === id) : null;
  mode = route || "path";
  unit =
    route === "film"
      ? filmPath(id)
      : lab
        ? paths[lab.path - 1]
        : paths.find((p) => String(p.id) === id);
  current = lessons.find((l) => l.slug === id);
  let view,
    active = route;
  if (!route || route === "labs" || route === "projects") {
    mode = route === "labs" ? "lab" : route === "projects" ? "project" : "path";
    view = catalogue(mode);
  } else if (route === "debug" && (!id || unit)) {
    active = "study";
    view = `<section class="wrap section debug">
      ${unit ? back("debug", "Debug the model") + pathHeader(unit) : back("projects", "Projects")}
      <div class="row"><h1>${unit ? debugTitles[unit.id] : "Debug the model"}</h1>${unit ? save("debug/" + unit.id) : ""}</div>
      <div id="debug-page"><p role="status">Loading exercises…</p></div>
    </section>`;
  } else if (route === "workshops" || workshop || pair) {
    view = workshop
      ? workshopPage(workshop, mediaAPI())
      : pair
        ? comparisonPage(pair, mediaAPI(), params)
        : workshopList(mediaAPI(), params);
    active = "study";
  } else if (route === "community") {
    view = community(mediaAPI(), params);
  } else if (route === "capstones" || cap) {
    view = cap ? designPage(cap, mediaAPI()) : designList(mediaAPI());
    active = "projects";
  } else if (route === "videos") {
    view = library(mediaAPI(), params);
  } else if (unit && route === "film") {
    view = filmView(unit, mediaAPI());
    active = "videos";
  } else if (current && route === "lesson") {
    state.last = current.slug;
    persist();
    view = lessonView(current);
    active = "";
  } else if (unit && ["path", "project", "lab"].includes(route)) {
    view =
      route === "path"
        ? pathView(unit)
        : route === "lab"
          ? labView(lab)
          : projectView(unit);
    active = route === "path" ? "" : route + "s";
  } else if (route === "learning") view = learning();
  else if (route === "review") {
    view = review();
    active = "study";
  } else if (route === "bookmarks") {
    view = savedView();
    active = "learning";
  } else if (route === "offline") {
    view = offlinePage(mediaAPI());
    active = "study";
  } else if (route === "handbook") {
    view = handbook(mediaAPI(), id);
    active = "study";
  } else if (route === "workbooks") {
    view = workbooks(mediaAPI());
    active = "study";
  } else if (route === "practice") {
    view = practiceLobby(mediaAPI(), params);
    active = "study";
  } else if (route === "set" || route === "worksheet") {
    view = roundPage(mediaAPI(), params, route === "worksheet");
    active = "study";
  } else if (route === "resources") {
    view = resources();
    active = "study";
  } else
    view =
      '<section class="wrap section"><h1>Page not found</h1>' +
      back() +
      "</section>";
  header(active);
  main.innerHTML = view;
  updateConnection();
  if (pair)
    loadSimulation(
      $("#compare"),
      import("./workshops/player.js"),
      ({ mountComparison }, target) =>
        mountComparison(target, pair, params, mediaAPI()),
    );
  if ($("#community")) mountCommunity($("#community"), mediaAPI());
  if ($("#downloads")) dispose = mountOffline($("#downloads"), mediaAPI());
  if (cap)
    loadSimulation(
      $("#design"),
      import("./capstones/mount.js"),
      ({ mountDesign }, target) => mountDesign(target, cap, params, mediaAPI()),
    );
  if ($("#reference")) setupHandbook($("#reference"), mediaAPI(), params);
  if ($("#make-set")) setupLobby($("#make-set"));
  if ($("#round"))
    loadRound($("#round"), mediaAPI(), params, route === "worksheet");
  if ($("#shelf")) loadLibrary(mediaAPI());
  const reading = $("#reading-links");
  if (reading) {
    const pathID = unit?.id;
    import("./content/reading.js")
      .then(({ readingLinks }) => {
        if (reading.isConnected) reading.innerHTML = readingLinks(ext, pathID);
      })
      .catch(() => {
        if (reading.isConnected)
          reading.textContent = "Reload to open the reading list.";
      });
  }
  if ($("#feature")) dispose = mountFilm(unit, mediaAPI());
  if ($("#tutorial")) {
    const target = $("#tutorial");
    import("./tutorial.js")
      .then(({ tutorial }) => {
        if (target.isConnected) tutorial(target, unit.id, params, mediaAPI());
      })
      .catch(() => {
        if (target.isConnected)
          target.textContent = "Reload to open the JavaScript starter.";
      });
  }
  const editor = $("#debug-page");
  if (editor) {
    const pathId = unit?.id;
    import("./debug/view.js")
      .then(({ mountDebug }) => {
        if (editor.isConnected) mountDebug(editor, pathId, mediaAPI(), params);
      })
      .catch(() => {
        if (editor.isConnected)
          editor.textContent =
            "The editor could not load. Reload when connected or check your offline download.";
      });
  }
  const media = $("main audio,main video:not(#feature)");
  if (media)
    media.addEventListener("error", () => {
      if (!media.isConnected) return;
      notify(
        navigator.onLine
          ? "Could not load media. Try the download link."
          : "Save this media in Offline downloads while connected.",
      );
    });
  if (temporary)
    main.insertAdjacentHTML(
      "afterbegin",
      '<div class="warning">Storage unavailable. Export your work from My learning before leaving.</div>',
    );
  document.title = ($("h1")?.textContent || "Explore") + " · Physics Atlas";
  if ($("#exercise")) exercise(current);
  if ($("#extra"))
    mountExamples($("#extra"), current, { ...mediaAPI(), params });
  if ($("#notes")) {
    $("#notes").value = state.notes[current.slug] || "";
    $("#notes").oninput = (e) => {
      state.notes[current.slug] = e.target.value;
      persist();
    };
  }
  if ($("#player"))
    loadSimulation(
      $("#player"),
      import("./player.js"),
      ({ mountLab }, target) =>
        mountLab(target, lab.id, { icon, params, notify, state, persist }),
    );
  if ($("#backup"))
    $("#backup").onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      e.target.value = "";
      try {
        if (file.size > 10e6) throw Error();
        const backup = clean(JSON.parse(await file.text()));
        if (
          confirm(
            "Replace the progress, notes and bookmarks in this browser with this backup?",
          )
        ) {
          state = backup;
          persist();
          render(true);
          notify("Backup imported.");
        }
      } catch {
        notify("Choose a valid Physics Atlas JSON backup.");
      }
    };
  if (!stay) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    const requested = new URLSearchParams(params);
    if ($("#clip") && requested.get("clip") === "1")
      $("#clip").scrollIntoView();
    if ($("#narration") && requested.get("listen") === "1") {
      $("#narration").hidden = false;
      $('[data-action="listen"]').setAttribute("aria-expanded", "true");
      $("audio").focus({ preventScroll: true });
    }
  }
}
function search() {
  const words = $("#query").value.toLowerCase().trim().split(/\s+/);
  const matches = records.filter((r) =>
    words.every((w) =>
      [r.title, r.words, r.type].join(" ").toLowerCase().includes(w),
    ),
  );
  matches.sort(
    (a, b) =>
      Number(b.title.toLowerCase().includes(words[0])) -
      Number(a.title.toLowerCase().includes(words[0])),
  );
  $("#results").innerHTML =
    matches.map((r) => listRow(r)).join("") ||
    "<p>No matches. Try “energy” or “orbit”.</p>";
}
function openSearch() {
  $("#query").value = "";
  search();
  dialog.showModal();
  $("#query").focus();
}
$("#query").oninput = search;
$("#query").onkeydown = (e) => {
  if (e.key === "Enter") $("#results a")?.click();
};
let reader;
function stopSpeech() {
  if (reader) reader.innerHTML = icon(Volume2, 16) + "Read full lesson aloud";
  reader = null;
  window.speechSynthesis?.cancel();
}
function speak(button) {
  const api = window.speechSynthesis;
  if (!api || !window.SpeechSynthesisUtterance) {
    notify("Read aloud is unavailable in this browser.");
    return;
  }
  if (reader) {
    stopSpeech();
    return;
  }
  reader = button;
  button.innerHTML = icon(VolumeX, 17) + "Stop";
  const lines = listenText(current)
    .flatMap((text) => text.split(/(?<=[.!?])\s+/))
    .filter(Boolean);
  function next() {
    if (reader !== button) return;
    if (!lines.length) {
      stopSpeech();
      return;
    }
    const msg = new SpeechSynthesisUtterance(lines.shift());
    msg.lang = "en-US";
    msg.rate = 0.95;
    msg.onend = next;
    msg.onerror = (e) => {
      if (reader !== button || ["interrupted", "canceled"].includes(e.error))
        return;
      stopSpeech();
      notify("Check that a speech voice is available on this device.");
    };
    api.speak(msg);
  }
  next();
}
document.addEventListener("keydown", (e) => {
  if (
    (e.ctrlKey || e.metaKey) &&
    e.key.toLowerCase() === "k" &&
    !$(".expanded[open]")
  ) {
    e.preventDefault();
    openSearch();
  }
  if (e.key === "Escape" && $(".study-menu[open]")) {
    $(".study-menu").open = false;
    $(".study-menu summary").focus();
    return;
  }
  if (e.key === "Escape") {
    $("nav").classList.remove("open");
    $(".mobile").setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".study-menu summary") && $(".study-menu[open]"))
    $(".study-menu").open = false;
  const a = e.target.closest("a");
  if (a) {
    dialog.close();
    $("nav").classList.remove("open");
    $(".mobile").setAttribute("aria-expanded", "false");
    if (a.classList.contains("skip")) {
      e.preventDefault();
      main.focus();
      return;
    }
    if (a.hash === location.hash && a.origin === location.origin)
      window.scrollTo(0, 0);
    return;
  }
  const button = e.target.closest("button");
  if (!button) return;
  const { save: url, action, filter: f } = button.dataset;
  if (url) {
    toggle("saved", url);
    notify(state.saved.includes(url) ? "Bookmark added" : "Bookmark removed");
    if (mode === "bookmarks") render(true);
    else {
      button.outerHTML = save(url);
      $("#pin").hidden = !state.saved.length;
      $('[data-save="' + url + '"]')?.focus({ preventScroll: true });
    }
  }
  if (f || action === "view" || action === "clear") {
    if (action === "clear") {
      year = 0;
      filter = "All";
      dimension = "all";
    } else if (f) {
      filter = f;
      year = 0;
    } else {
      state.list = !state.list;
      persist();
    }
    const old = $(".catalogue").getBoundingClientRect().top;
    render(true);
    window.scrollBy(0, $(".catalogue").getBoundingClientRect().top - old);
    $(f ? '[data-filter="' + f + '"]' : ".view").focus({ preventScroll: true });
  }
  if (action === "menu")
    button.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
  if (action === "search") openSearch();
  if (button.dataset.jump) {
    const target = $("#" + button.dataset.jump);
    if (target) {
      if (target.tagName === "DETAILS") target.open = true;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    }
  }
  if (action === "listen") {
    const panel = $("#narration"),
      audio = $("audio");
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
    if (panel.hidden) {
      audio.pause();
      stopSpeech();
    } else {
      audio.onplay = () => stopSpeech();
      audio
        .play()
        .catch(() =>
          notify("Use the audio controls or download the recording."),
        );
    }
  }
  if (action === "read") {
    $("audio").pause();
    speak(button);
  }
  if (action === "advance") render();
  if (action === "another") {
    exercise(current);
    $("#check input").focus();
  }
  if (action === "complete") {
    toggle("done", current.slug);
    const done = state.done.includes(current.slug);
    button.classList.toggle("primary", !done);
    button.innerHTML =
      icon(done ? CircleCheck : Check) +
      (done ? "Completed · Undo" : "Mark complete");
    $(".outline").outerHTML = lessonList(paths[current.path - 1], current.slug);
    notify(done ? "Lesson completed" : "Lesson reopened");
  }
  if (action === "project") {
    toggle("projects", "project/" + unit.id);
    render(true);
  }
  if (action === "export") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }),
    );
    a.download = "physics-atlas-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  if (action === "import") $("#backup").click();
});
document.addEventListener("change", (e) => {
  const id = e.target.id;
  if (id !== "year" && id !== "dimension") return;
  if (id === "year") {
    year = Number(e.target.value);
    filter = "All";
  } else dimension = e.target.value;
  const top = $(".catalogue").getBoundingClientRect().top;
  render(true);
  window.scrollBy(0, $(".catalogue").getBoundingClientRect().top - top);
  $("#" + id).focus({ preventScroll: true });
});
window.addEventListener("hashchange", () => {
  year = 0;
  dimension = "all";
  filter = "All";
  render();
});
render();
