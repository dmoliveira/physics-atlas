import { questionPanel, mountQuestions } from "./questions.js";
import { filmQuestions } from "./prompts.js";
import { capstones } from "../capstones/catalog.js";
import { designURL } from "../capstones/records.js";
import {
  Clapperboard,
  Headphones,
  Play,
  ArrowRight,
  FlaskConical,
  Download,
  Check,
  CircleCheck,
  BookOpen,
  SkipBack,
} from "lucide";
import { stories } from "./stories.js";
import { curves, series } from "./curves.js";
import { labs } from "../labs.js";
import { paths, lessons } from "../course.js";
import { labURL } from "../experiments/settings.js";
import { chart, scrubPlot, readable } from "../study/plot.js";
import "./library.css";

const timings = import.meta.glob("./times/*.json", {
  eager: true,
  import: "default",
});
export const films = stories.map((f) => {
  const { frames, fps } = timings["./times/" + f.id + ".json"];
  return {
    ...f,
    path: f.capstone
      ? { ...capstones[f.capstone - 1], id: f.id }
      : paths.find((p) => p.film === f.id),
    duration: frames.at(-1) / fps,
    scenes: f.scenes.map((s, i) => ({ ...s, start: frames[i] / fps })),
  };
});
const byID = (id) => films.find((f) => f.id === id);
export const filmPath = (id) => films.find((f) => String(f.id) === id)?.path;
const clock = (seconds) =>
  Math.floor(seconds / 60) +
  ":" +
  String(Math.floor(seconds % 60)).padStart(2, "0");
const filmRecord = (f) => ({
  url: "film/" + f.id,
  title: f.title,
  type: "Narrated film · " + clock(f.duration),
  words: [f.path.title, f.question, ...f.scenes.map((s) => s.heading)].join(
    " ",
  ),
  i: Clapperboard,
});
export const filmRecords = films.map(filmRecord);

export function featureLink(id, { go, icon, state }) {
  const f = byID(id);
  return go(
    "film/" + id,
    `<div class="video-thumb"><img loading="lazy" alt="" src="./art/${id}.webp">${icon(Play, 21)}</div>
 <span><small>${state.watched.includes(id) ? "Watched" : "Watch the film"} · ${clock(f.duration)}</small><b>${f.title}</b></span>${icon(ArrowRight)}`,
    "featured-video",
  );
}

const mediaTypes = { films: "Films", clips: "Lab clips", audio: "Audio" };
export function library({ back, icon }, params) {
  const type = new URLSearchParams(params).get("type");
  const kind = Object.hasOwn(mediaTypes, type) ? type : "films";
  return `<section class="wrap section media-library">
  ${back()}<div class="row"><h1>Videos & audio</h1></div>
  <p>Watch a calculation unfold, preview an experiment or listen to a lesson on the go.</p>
  <div class="media-tools">
   <div class="switch" aria-label="Media type">${Object.entries(mediaTypes)
     .map(
       ([k, n]) =>
         `<button data-kind="${k}" aria-pressed="${kind === k}">${n}</button>`,
     )
     .join("")}</div>
   <select id="media-year" aria-label="Study year">${[0, 1, 2, 3, 4].map((i) => `<option value="${i}">${i ? "Year " + i : "All years"}</option>`).join("")}</select>
   <input type="search" id="media-filter" aria-label="Find a topic" placeholder="Find a topic">
  </div>
  <p id="media-count" role="status"></p><div id="shelf"></div>
 </section>`;
}
export function loadLibrary({ go, icon, save, state }) {
  const $ = (s) => document.querySelector(s);
  const typeButtons = document.querySelectorAll("[data-kind]");
  function update() {
    const type = $('[data-kind][aria-pressed="true"]').dataset.kind;
    const year = Number($("#media-year").value);
    const words = $("#media-filter").value.toLowerCase().trim().split(/\s+/);
    const list =
      type === "films"
        ? films
        : type === "clips"
          ? [...labs].sort(
              (a, b) => paths[a.path - 1].order - paths[b.path - 1].order,
            )
          : lessons;
    const matches = list.filter((item) => {
      const path = type === "films" ? item.path : paths[item.path - 1];
      const text = [
        item.title,
        item.name,
        item.question,
        item.description,
        path.title,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!year || year === path.year) && words.every((w) => text.includes(w))
      );
    });
    $("#media-count").textContent =
      matches.length +
      " of " +
      list.length +
      " " +
      {
        films: "narrated films · chapters and English captions",
        clips: "silent demos · 18 seconds each",
        audio: "spoken introductions · downloadable MP3",
      }[type];
    const shelf = $("#shelf");
    shelf.className = type === "audio" ? "audio-list" : "cards";
    shelf.innerHTML =
      matches
        .map((item) => {
          if (type === "audio") {
            const url = "lesson/" + item.slug;
            return `<div class="audio-item">${go(url + "?listen=1", icon(Headphones, 20) + `<span><b>${item.title}</b><small>${paths[item.path - 1].title}</small></span>`, "listen-link")}
        <a class="icon" aria-label="Download ${item.title} MP3" download href="./audio/${item.slug}.mp3">${icon(Download)}</a>${save(url)}</div>`;
          }
          const film = type === "films";
          const path = film ? item.path : paths[item.path - 1];
          const url = (film ? "film/" : "lab/") + item.id;
          const resume = state.videoTime[item.id] || 0;
          const solved = film
            ? filmQuestions(item.id).filter((q) =>
                state.filmChecks.includes(q.key),
              ).length
            : 0;
          return `<article class="card film-card ${film ? "" : "clip"}">
       <div class="art"><img src="./${film ? "art" : "posters"}/${item.id}.webp" alt="" loading="lazy"><span class="playtime">${icon(Play, 14)}${film ? clock(item.duration) : "0:18"}</span>${save(url)}</div>
       <div class="body"><div class="category ${path.level.toLowerCase()}">Year ${path.year}<i></i>${item.capstone ? "Capstone · " : ""}${path.title}</div>
       <h2>${go(url + (film ? "" : "?clip=1"), film ? item.title : item.name, "stretch")}</h2>
       ${film ? `<p>${item.question}</p>${solved ? `<small>${solved} / 2 questions solved</small>` : ""}${state.watched.includes(item.id) ? `<div class="success">${icon(CircleCheck, 16)} Watched</div>` : resume ? `<div class="meter"><progress value="${resume}" max="${item.duration}" aria-label="Film progress"></progress>${clock(resume)}</div>` : ""}` : `<small>${item.spatial ? "3D" : "2D"} experiment · Open clip and lab</small>`}</div></article>`;
        })
        .join("") || "<p>No matches. Try another topic or year.</p>";
  }
  typeButtons.forEach(
    (btn) =>
      (btn.onclick = () => {
        typeButtons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn)),
        );
        history.replaceState(null, "", "#/videos?type=" + btn.dataset.kind);
        update();
      }),
  );
  $("#media-filter").oninput = update;
  $("#media-year").onchange = update;
  update();
}

const watchedLabel = (on, icon) =>
  icon(on ? CircleCheck : Check, 16) + (on ? "Watched · Undo" : "Mark watched");
const jump = (s, k) =>
  `<button class="seek" data-seek="${k}"><time>${clock(s.start)}</time><span>${s.heading}</span></button>`;
function toShot(s, { go, icon }, cls = "link", cap) {
  if (s.settings)
    return go(
      designURL(cap, s.settings),
      icon(FlaskConical, 17) + "Try this design",
      cls,
    );
  return s.lab
    ? go(
        labURL(s.lab, [s.a, s.b]),
        icon(FlaskConical, 17) + "Try these settings",
        cls,
      )
    : "";
}
export function filmView(p, api) {
  const { go, icon, state, back, save } = api;
  const f = byID(p.film);
  const next = films[films.indexOf(f) + 1];
  const cap = f.capstone ? capstones[f.capstone - 1] : null;
  const time = Math.min(state.videoTime[f.id] || 0, Math.floor(f.duration) - 1);
  const watched = state.watched.includes(f.id);
  const lesson = lessons.find((l) => l.slug === f.lesson);
  const base = "./films/" + f.id;
  const calculation = f.scenes.find((s) => s.steps);
  return `<section class="wrap section film">
  ${back("videos", "Videos & audio")}
  <div class="category ${p.level.toLowerCase()}">Year ${p.year}<i></i>${p.title}<i></i>${clock(f.duration)}</div>
  <div class="row"><h1>${f.title}</h1>${save("film/" + f.id)}</div>
  <div class="film-grid">
   <div class="feature">
    <video id="feature" controls playsinline preload="none" aria-label="${f.title}" poster="./art/${f.id}.webp" src="${base}.mp4"><track kind="captions" src="${base}.vtt" label="English" srclang="en"></video>
    <p id="playback-status" role="status"></p>
    <div class="actions under-film">
     ${!watched && time > 1 ? `<button id="resume-film" class="btn primary small">${icon(Play, 15)}Resume at ${clock(time)}</button>` : ""}
     <button id="watched" class="btn small" aria-pressed="${watched}">${watchedLabel(watched, icon)}</button>
     <button class="link" data-jump="film-text">${icon(BookOpen, 16)}Transcript</button>
     <a download class="link" href="${base}.mp4">${icon(Download, 16)}MP4</a><a download class="link" href="${base}.vtt">Captions</a>
    </div>
    ${questionPanel(f, api, clock)}
   </div>
   <aside class="panel chapters"><h2>Chapters</h2>${f.scenes.map(jump).join("")}
    <div id="follow-along"></div>
   </aside>
  </div>
  <div class="film-grid after-film">
   <div>
   <h2>Explore the calculation</h2><p>${f.question}</p>
   <section class="panel calculation">
     <h3>${calculation.heading}</h3>
     <ol>${calculation.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
     <div id="film-plot"></div>
     <div class="row"><label for="film-input">${curves[f.id].x}</label><b id="film-x"></b></div>
     <input id="film-input" type="range" min="${curves[f.id].min}" max="${curves[f.id].max}" step="any" value="${curves[f.id].focus}">
     <div class="row"><span>${curves[f.id].y}</span><output id="film-y" for="film-input"></output></div>
     <div class="row calc-reset"><small>${curves[f.id].fixed}</small><button class="link" id="film-reset">${icon(SkipBack, 15)}Reset</button></div>
   </section>
   <details class="transcript" id="film-text" tabindex="-1"><summary>Full transcript and experiment settings</summary>
    ${f.scenes
      .map(
        (s, i) => `<section>${jump(s, i)}<p>${s.speech}</p>
     ${s.lab === 3 ? `<p>[Test tones at ${s.a} Hz and ${s.b} Hz]</p>` : ""}
     ${s.lab ? `<p class="film-settings">${labs[s.lab - 1].controls.map(([n, u], j) => n + " " + [s.a, s.b][j] + " " + u).join(" · ")}</p>` : ""}
     ${s.settings ? `<p class="film-settings">${cap.controls.map(([n, u], j) => n + " " + s.settings[j] + " " + u).join(" · ")}</p>` : ""}
     ${toShot(s, api, "link", cap)}</section>`,
      )
      .join("")}
   </details>
   </div><div class="film-rest">
     <h2>Keep exploring</h2>
     ${go("lesson/" + lesson.slug, icon(BookOpen) + lesson.title, "entry")}
     ${[...new Set(f.scenes.map((s) => s.lab).filter(Boolean))].map((id) => go("lab/" + id, icon(FlaskConical) + labs[id - 1].name, "entry")).join("")}
     ${cap ? go("capstone/" + cap.id, "Open capstone" + icon(ArrowRight, 17), "btn primary") : go("path/" + p.id, "Open path" + icon(ArrowRight, 17))}
     ${next ? `<h2>Next film</h2>${featureLink(next.id, api)}` : go("videos", "Browse films")}
   </div>
  </div>
 </section>`;
}

export function mountFilm(p, api) {
  const { persist, state, notify, icon } = api;
  const f = byID(p.film);
  const $ = (s) => document.querySelector(s);
  const player = $("#feature"),
    button = $("#watched"),
    resume = $("#resume-film"),
    follow = $("#follow-along");
  const savedTime = Math.min(
    state.videoTime[f.id] || 0,
    Math.floor(f.duration) - 1,
  );
  let chapter = -1,
    lastWrite = -1;
  function updateWatch(value) {
    if (value && !state.watched.includes(f.id)) state.watched.push(f.id);
    if (!value) state.watched = state.watched.filter((id) => id !== f.id);
    if (value) {
      delete state.videoTime[f.id];
      if (resume) resume.hidden = true;
    }
    button.innerHTML = watchedLabel(value, icon);
    button.setAttribute("aria-pressed", String(value));
    persist();
  }
  button.onclick = () => updateWatch(!state.watched.includes(f.id));
  function remember() {
    const t = Math.floor(player.currentTime);
    if (
      t < 1 ||
      t === lastWrite ||
      player.ended ||
      state.watched.includes(f.id)
    )
      return;
    state.videoTime[f.id] = Math.min(t, Math.floor(f.duration));
    lastWrite = t;
    persist();
  }
  function tick() {
    remember();
    const i = Math.max(
      0,
      f.scenes.findLastIndex((s) => s.start <= player.currentTime + 0.0001),
    );
    if (i === chapter) return;
    chapter = i;
    document.querySelectorAll("[data-seek]").forEach((b) => {
      if (Number(b.dataset.seek) === i) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    const scene = f.scenes[i];
    follow.innerHTML =
      scene.lab || scene.settings
        ? toShot(scene, api, "btn small", capstones[f.capstone - 1])
        : scene.steps
          ? '<button class="link" id="jump-calc">Explore the calculation ↓</button>'
          : "<small>Choose a chapter to start there.</small>";
    if (scene.steps)
      $("#jump-calc").onclick = () => {
        player.pause();
        $("#film-input").focus({ preventScroll: true });
        $(".calculation").scrollIntoView({ block: "center" });
      };
  }
  // The transcript and exercises are usable before any video downloads.
  // Delay the notice to avoid a flash on local or already buffered seeks.
  const status = $("#playback-status");
  let waiting;
  function clearWait() {
    clearTimeout(waiting);
    status.textContent = "";
  }
  function waitForMedia() {
    clearTimeout(waiting);
    waiting = setTimeout(() => {
      if (!player.paused || player.seeking)
        status.textContent = navigator.onLine
          ? "Loading video… You can read the transcript while it loads."
          : "Offline. Save the film collection in Offline downloads when connected.";
    }, 650);
  }
  function unavailable() {
    clearWait();
    status.textContent = navigator.onLine
      ? "Video unavailable. Try the MP4 link, or read the transcript and open the experiments."
      : "This video is unavailable offline. The transcript and interactive examples still work.";
  }
  player.onwaiting = player.onseeking = waitForMedia;
  player.onplaying = player.onseeked = clearWait;
  player.onpause = () => {
    if (!player.error) clearWait();
  };
  player.onerror = unavailable;
  function jumpTo(time) {
    if (resume) resume.hidden = true;
    if (player.error) player.load();
    player.currentTime = time;
    waitForMedia();
    tick();
    player.play().catch((e) => {
      if (e.name !== "AbortError")
        notify("Use the video controls to start playback.");
    });
    const r = player.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight)
      player.scrollIntoView({ block: "start" });
  }
  if (resume) resume.onclick = () => jumpTo(savedTime);
  const disposeQuestions = mountQuestions(
    $("#film-questions"),
    f,
    player,
    api,
    jumpTo,
  );
  document
    .querySelectorAll("[data-seek]")
    .forEach(
      (btn) =>
        (btn.onclick = () => jumpTo(f.scenes[Number(btn.dataset.seek)].start)),
    );
  player.ontimeupdate = tick;
  player.onended = () => updateWatch(true);
  player.onplay = () => {
    if (resume) resume.hidden = true;
  };
  tick();
  const plot = $("#film-plot"),
    input = $("#film-input");
  const info = curves[f.id],
    { points } = series(f.id, 240);
  function refresh() {
    const x = Number(input.value),
      y = info.fn(x);
    $("#film-x").textContent = readable(x);
    $("#film-y").textContent = readable(y);
    plot.innerHTML = chart({
      points,
      xLabel: info.x,
      yLabel: info.y,
      marker: [x, y],
    });
  }
  input.oninput = refresh;
  scrubPlot(plot, (u) => {
    input.value = info.min + u * (info.max - info.min);
    refresh();
  });
  $("#film-reset").onclick = () => {
    input.value = info.focus;
    refresh();
  };
  refresh();
  return () => {
    disposeQuestions();
    remember();
    player.ontimeupdate = null;
    clearWait();
    player.onwaiting =
      player.onseeking =
      player.onplaying =
      player.onseeked =
      player.onpause =
      player.onerror =
        null;
    player.onended = null;
    player.pause();
  };
}
