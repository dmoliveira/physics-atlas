import {
  MessagesSquare,
  Lightbulb,
  GraduationCap,
  MessageCircleQuestion,
  Copy,
  Presentation,
  ArrowRight,
} from "lucide";
import { workshops } from "./catalog.js";
import { labs } from "../labs.js";
import { basePair, comparisonURL, describe } from "./model.js";
const forum = "https://github.com/dmoliveira/physics-atlas/discussions";
export const communityRecord = {
  url: "community",
  title: "Community",
  type: "Study tools",
  words:
    "share knowledge collaborate compare partners study group projects discussion classroom help",
  i: MessagesSquare,
};
export function community({ go, ext, icon, back }, params) {
  const topic = new URLSearchParams(params).get("topic");
  const w = workshops.find((w) => w.slug === topic) || workshops[0];
  return `<section class="wrap section community" id="community">
 ${back()}<div class="category">Study together</div>
 <h1>Community</h1>
 <p class="lead">Ask for help with a calculation, compare measurements or share something you built. Discussions are public. You need a GitHub account to post.</p>
 <div class="forum-doors">${[
   [
     "q-a",
     MessageCircleQuestion,
     "Ask a question",
     "Share the lesson, the equation you tried and where your result diverged.",
   ],
   [
     "show-and-tell",
     Presentation,
     "Show and tell",
     "Post your model, a figure and one observation a classmate can reproduce.",
   ],
   [
     "ideas",
     Lightbulb,
     "Suggest an idea",
     "Propose a new lab, a clearer diagram or another way to explain a concept.",
   ],
 ]
   .map(
     ([slug, i, label, text]) =>
       `<article class="panel">${icon(i, 26)}<h2>${label}</h2><p>${text}</p>${ext(forum + "/categories/" + slug, "Browse discussions")}</article>`,
   )
   .join("")}</div>
 <div class="columns">
 <div class="panel partner" id="partner">
 <div class="category">${icon(GraduationCap, 17)} Partner activity</div>
 <h2>Compare an experiment</h2>
 <p>Choose a workshop and one of its four experiments. Give a partner the inputs, agree on a prediction and compare your observations.</p>
 <div class="select-topic"><label>Workshop<select id="topic-name">${workshops.map((item) => `<option value="${item.slug}" ${item === w ? "selected" : ""}>${item.title}</option>`).join("")}</select></label>
 <label>Experiment<select id="topic-trial"></select></label></div>
 <div id="partner-trial"></div>
 <h3>Discussion starter</h3>
 <textarea id="starter-text" readonly aria-label="Discussion template" rows="9"></textarea>
 <div class="actions"><button id="copy-starter" class="btn small primary">${icon(Copy, 16)}Copy template</button>
 ${ext(forum + "/new?category=show-and-tell", "Open GitHub editor")}</div>
 <small id="starter-status" role="status"></small>
 <small>Only the public activity and setup link appear in the template. Edit a copy before posting. Your private notes and answers stay in this browser.</small>
 </div>
 <aside><h2>For a study group</h2>
 <h3>1. Make a prediction</h3><p>Give everyone the same two setups. Sketch the result alone before the group discusses it.</p>
 <h3>2. Compare evidence</h3><p>Run the models. Ask a partner to find the largest change in the table and explain its units. Export a paired PNG for the group.</p>
 <h3>3. Try to disprove it</h3><p>Change one input, swap roles and look for a case where your explanation needs another assumption.</p>
 <h3>4. Check individually</h3><p>Create a shared practice set. Use its number to compare questions without sharing scores.</p>
 <div class="actions">${go("practice", "Create a practice set " + icon(ArrowRight, 16))}${go("workbooks", "Printable workbooks")}</div>
 </aside></div>
 <div class="row partner-end"><p>Explain disagreements with units and examples. Leave out personal information, private work and student names.</p>${ext(forum, "All discussions", "btn small")}</div>
 </section>`;
}
export function mountCommunity(root, { go, icon }) {
  const $ = (s) => root.querySelector(s),
    topic = $("#topic-name"),
    trial = $("#topic-trial"),
    starter = $("#starter-text"),
    feedback = $("#starter-status");
  const selection = () => workshops.find((w) => w.slug === topic.value);
  const requested = new URLSearchParams(location.hash.split("?")[1]).get("lab");
  function show() {
    const t = selection().trials.find((t) => String(t.id) === trial.value);
    const lab = labs[t.id - 1];
    const url = new URL("./", location.href);
    url.hash = "/" + comparisonURL(lab.id, basePair(t));
    $("#partner-trial").innerHTML =
      `<div><img alt="" src="./posters/${lab.id}.webp"><div><b>${lab.name}</b><p>${t.extend}</p>${go("compare/" + lab.id, "Try this comparison " + icon(ArrowRight, 16))}</div></div>`;
    starter.value = [
      "## " + lab.name + " · " + selection().title,
      "",
      t.extend,
      "",
      "- A · " + describe(lab, t.a),
      "- B · " + describe(lab, t.b),
      "[Reproduce the setups](" + url.href + ")",
      "",
      "**Prediction**  …",
      "**Measurements and units**  …",
      "**What I held fixed**  …",
      "**One limitation or open question**  …",
    ].join("\n");
    feedback.textContent = "";
  }
  function options(first) {
    trial.innerHTML = selection()
      .trials.map(
        (t) =>
          `<option value="${t.id}" ${first && String(t.id) === requested ? "selected" : ""}>${labs[t.id - 1].name}</option>`,
      )
      .join("");
    show();
  }
  function sync() {
    history.replaceState(
      null,
      "",
      "#/community?topic=" + topic.value + "&lab=" + trial.value,
    );
  }
  topic.onchange = () => {
    options(false);
    sync();
  };
  trial.onchange = () => {
    show();
    sync();
  };
  $("#copy-starter").onclick = async () => {
    try {
      await navigator.clipboard.writeText(starter.value);
      feedback.textContent =
        "Template copied. Add your observations in your own words.";
    } catch {
      starter.focus();
      starter.select();
      feedback.textContent = "Copy the selected template.";
    }
  };
  options(true);
}
