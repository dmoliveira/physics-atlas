import { CircleCheck, Play, Lightbulb, X } from "lucide";
import { filmQuestions } from "./prompts.js";
import "./questions.css";

export function questionPanel(film, { icon }, clock) {
  return `<section class="panel film-questions" id="film-questions" aria-labelledby="test-yourself">
 <div class="row"><h2 id="test-yourself">${icon(Lightbulb, 19)} Check your understanding</h2><small id="film-count"></small></div>
 <div class="question-buttons">
 ${filmQuestions(film.id)
   .map(
     (
       q,
       i,
     ) => `<button class="btn small" data-checkpoint="${i}" aria-expanded="false" aria-controls="film-problem">
 <span>Question ${i + 1}</span> <small>${clock(film.scenes[q.chapter].start)}</small></button>`,
   )
   .join("")}
 <label><input type="checkbox" id="pause-checks">Pause for unanswered questions</label></div>
 <div id="film-problem" hidden></div>
 </section>`;
}
// Timeupdate catches ordinary playback. Seeked and playing also handle a
// direct jump to a chapter, including playback from a cached byte range.
export function mountQuestions(root, film, player, api, jumpTo) {
  const { icon, state, persist } = api;
  const items = filmQuestions(film.id),
    seen = new Set();
  const $ = (s) => root.querySelector(s),
    cards = [...root.querySelectorAll("[data-checkpoint]")];
  const active = $("#film-problem"),
    enabled = $("#pause-checks");
  let selected = -1,
    resume = false;
  enabled.checked = state.pauseChecks;
  enabled.onchange = () => {
    state.pauseChecks = enabled.checked;
    persist();
  };
  function progress() {
    const n = items.filter((q) => state.filmChecks.includes(q.key)).length;
    $("#film-count").textContent = n + " / " + items.length + " solved";
    cards.forEach((c, i) => {
      const solved = state.filmChecks.includes(items[i].key);
      c.classList.toggle("solved-film", solved);
      c.querySelector("span").innerHTML =
        (solved ? icon(CircleCheck, 15) : "") + "Question " + (i + 1);
      if (solved) c.setAttribute("aria-description", "Solved");
    });
  }
  function close(restore = false) {
    if (selected === -1) return;
    const current = cards[selected];
    current.setAttribute("aria-expanded", "false");
    selected = -1;
    resume = false;
    active.hidden = true;
    active.replaceChildren();
    if (restore) current.focus({ preventScroll: true });
  }
  function open(i, automatic = false) {
    const q = items[i];
    if (!automatic && selected === i) {
      close(true);
      return;
    }
    const running = resume || !player.paused;
    close();
    seen.add(i);
    selected = i;
    resume = running;
    if (!player.paused) player.pause();
    cards[i].setAttribute("aria-expanded", "true");
    active.hidden = false;
    active.innerHTML = `<div class="row"><h3 tabindex="-1">Question ${i + 1}</h3><button class="icon" id="close-question" aria-label="Close question">${icon(X, 17)}</button></div>
   <p>${q.prompt}</p>
   <div class="picks">${q.options.map((option, k) => `<button class="btn" data-film-choice="${k}"><span>${String.fromCharCode(65 + k)}</span>${option}</button>`).join("")}</div>
   <div role="status" id="film-response"></div>
   <div class="actions">
    <button class="link" id="film-hint">Explain the answer</button>
    <button class="btn small" id="film-continue">${resume ? icon(Play, 16) + "Continue video" : "Close question"}</button>
   </div>`;
    const feedback = $("#film-response");
    $("#close-question").onclick = () => close(true);
    $("#film-hint").onclick = () => {
      feedback.innerHTML = `<p><b>${q.answer}.</b> ${q.why}</p>`;
    };
    $("#film-continue").onclick = () => {
      const run = resume;
      close(!run);
      if (run) {
        player.focus({ preventScroll: true });
        jumpTo(player.currentTime);
      }
    };
    active.querySelectorAll("[data-film-choice]").forEach((button, k) => {
      button.onclick = () => {
        active
          .querySelectorAll("[data-film-choice]")
          .forEach((b) => b.removeAttribute("data-result"));
        const right = k === q.correct;
        button.dataset.result = right ? "right" : "retry";
        if (!right) {
          feedback.innerHTML =
            '<p class="retry">Try another answer or read the explanation.</p>';
          return;
        }
        if (!state.filmChecks.includes(q.key)) {
          state.filmChecks.push(q.key);
          persist();
          progress();
        }
        feedback.innerHTML = `<p><strong class="success">Correct.</strong> ${q.why}</p>`;
        $("#film-hint").hidden = true;
        for (const other of active.querySelectorAll("[data-film-choice]")) {
          if (button !== other) other.disabled = true;
        }
      };
    });
    $("#film-problem h3").focus({ preventScroll: true });
    if (automatic || active.getBoundingClientRect().bottom > innerHeight)
      root.scrollIntoView({ block: "start" });
  }
  active.onkeydown = (e) => {
    if (e.key === "Escape") close(true);
  };
  cards.forEach((c, i) => (c.onclick = () => open(i)));
  function check() {
    // A native media surface covers the controls below the video.
    if (
      document.fullscreenElement === player ||
      document.pictureInPictureElement === player ||
      player.webkitDisplayingFullscreen ||
      !enabled.checked ||
      selected !== -1 ||
      player.paused ||
      player.seeking ||
      player.ended
    )
      return;
    const i = items.findIndex((q, j) => {
      const elapsed = player.currentTime - film.scenes[q.chapter].start;
      return (
        !seen.has(j) &&
        !state.filmChecks.includes(q.key) &&
        elapsed >= -0.15 &&
        elapsed < 1.25
      );
    });
    if (i >= 0) open(i, true);
  }
  const hide = () => close();
  player.addEventListener("play", hide);
  const events = ["playing", "timeupdate", "seeked"];
  for (const name of events) player.addEventListener(name, check);
  progress();
  return () => {
    for (const name of events) player.removeEventListener(name, check);
    player.removeEventListener("play", hide);
  };
}
