import {
  BookOpen,
  Volume2,
  Play,
  Film,
  FileText,
  Download,
  RefreshCw,
  Trash2,
  CircleCheck,
  CloudOff,
  ArrowRight,
} from "lucide";
import { packs } from "./common.js";
import { localCopies, editions, install, removePack } from "./store.js";
import "./page.css";
const titles = {
  core: [
    "Interactive course",
    "Lessons, graphics, exercises, 2D and 3D labs, coding projects, capstones and the handbook.",
    BookOpen,
  ],
  audio: [
    "Lesson audio",
    "192 spoken introductions. Longer read-aloud sessions depend on voices available on your device.",
    Volume2,
  ],
  clips: [
    "Lab previews",
    "48 short, captioned experiment demonstrations.",
    Play,
  ],
  films: [
    "Narrated films",
    "28 walkthroughs with English captions. Written transcripts and live models are already in the course.",
    Film,
  ],
  workbooks: [
    "Printable workbooks",
    "Four student books and their four answer keys in PDF.",
    FileText,
  ],
};
const mb = (n) => (n / 1000000).toFixed(1) + " MB";
export function offlinePage({ go, back, icon }) {
  return `<section class="wrap section downloads" id="downloads">${back("learning", "My learning")}
 <div class="category">${icon(CloudOff, 17)} Study anywhere</div>
 <h1>Offline downloads</h1>
 <p>Save the interactive course first, then choose any audio, videos or books you want. Return to this address in the same browser. If you install the app on your home screen, save the files from inside the app.</p>
 <div class="panel download-status">
 <div class="row"><strong id="stored-total">Checking this browser…</strong>
 <button class="link" id="recheck">${icon(RefreshCw, 16)}Check for updates</button></div>
 <small id="connected"></small>
 <div id="transfer" hidden><progress aria-label="File download progress" value="0" max="1"></progress>
 <div class="row"><span id="transfer-label"></span><button id="cancel-save" class="link">Cancel download</button></div></div>
 <p id="pack-message" role="status"></p>
 <button class="link" id="use-edition" hidden>Reload the saved course ${icon(ArrowRight, 16)}</button>
 </div>
 <div id="pack-list"></div>
 <div class="offline-help"><h2>Keep your work safe</h2>
 <p>Downloads contain public course files. Clearing site data or running out of space may remove them. Notes, bookmarks and scores are kept separately in your browser. ${go("learning", "Export a progress backup")} before switching devices or clearing data.</p>
 <p>While downloads are enabled, you study the saved edition. Return here when connected to update it. External readings, community discussions and support links need an internet connection.</p>
 <div class="actions">${go("workbooks", "Open the PDF library")}${go("videos", "Browse media")}</div></div>
 </section>`;
}
export function mountOffline(root, { icon }) {
  const $ = (s) => root.querySelector(s);
  const message = (text, error = false) => {
    $("#pack-message").textContent = text;
    $("#pack-message").classList.toggle("retry", error);
  };
  const ready =
    window.isSecureContext &&
    "serviceWorker" in navigator &&
    "caches" in window &&
    navigator.locks &&
    crypto.subtle &&
    !import.meta.env.DEV;
  const status = $("#connected"),
    check = $("#recheck"),
    list = $("#pack-list"),
    bar = $("#transfer");
  if (!ready) {
    check.hidden = true;
    $("#stored-total").textContent = "Offline storage unavailable";
    status.textContent = import.meta.env.DEV
      ? "Use a production build to test downloads."
      : "Use a current browser with secure storage enabled on HTTPS or localhost. You can still save the PDFs and individual media files.";
    return;
  }
  let copies = {},
    remote,
    job,
    checking,
    alive = true;
  function redraw() {
    const saved = Object.values(copies);
    $("#stored-total").textContent = saved.length
      ? mb(saved.reduce((n, d) => n + d.bytes, 0)) + " saved in this browser"
      : "No saved downloads";
    const connected = !!remote && navigator.onLine;
    const updates = packs.filter(
      (id) => copies[id] && remote && copies[id].edition !== remote[id].edition,
    ).length;
    status.textContent = connected
      ? updates
        ? updates + " update" + (updates === 1 ? "" : "s") + " available."
        : "The latest file list is ready."
      : "The file list is unavailable. Connect to the internet to save or update files.";
    list.innerHTML = packs
      .map((id) => {
        const [title, desc, img] = titles[id],
          old = copies[id],
          pack = remote?.[id];
        const current =
          old && pack && pack.edition === old.edition && !old.incomplete;
        const can =
          connected &&
          (id === "core" || (copies.core && !copies.core.incomplete));
        const size = pack?.bytes || old?.bytes;
        const label = old?.incomplete ? "Repair" : old ? "Update" : "Save";
        return `<section class="panel pack" data-pack="${id}">
    <div class="pack-heading"><span class="pack-icon">${icon(img, 22)}</span>
    <div><h2>${title}</h2><small>${id === "core" ? "Start here" : "Optional"}${size ? " · " + mb(size) : ""}</small></div></div>
    <p>${desc}</p>
    <div class="row">
    <div class="actions">
    ${!current && (!old || connected) ? `<button class="btn small ${id === "core" ? "primary" : ""}" data-install="${id}" ${can ? "" : "disabled"} aria-label="${label} ${title}">${icon(Download, 16)}${label}</button>` : ""}
    ${old ? `<span class="pack-tag ${old.incomplete ? "retry" : "success"}">${old.incomplete ? "Incomplete" : icon(CircleCheck, 16) + "Saved"}</span>` : ""}
    </div>
    ${old ? `<button class="link" data-remove="${id}" aria-label="${id === "core" ? "Remove all downloads" : "Remove " + title}">${icon(Trash2, 16)}${id === "core" ? "Remove all" : "Remove"}</button>` : ""}
    </div></section>`;
      })
      .join("");
    check.disabled = !!job;
    list.inert = !!job;
  }
  async function refresh() {
    if (job) return;
    checking?.abort();
    const ctrl = (checking = new AbortController());
    check.disabled = true;
    try {
      const local = await localCopies();
      if (!alive || ctrl.signal.aborted) return;
      copies = local;
      if (!navigator.onLine) {
        remote = null;
        redraw();
        return;
      }
      if (!remote && Object.keys(copies).length) {
        redraw();
        check.disabled = true;
        status.textContent = "Checking for updates…";
      }
      const timer = setTimeout(() => ctrl.abort("timeout"), 20000);
      const available = await editions(ctrl.signal).catch(() => null);
      clearTimeout(timer);
      if (!alive || ctrl !== checking || job) return;
      remote = available;
      redraw();
    } catch {
      if (!alive) return;
      $("#stored-total").textContent = "Could not check offline storage";
      message(
        "Allow storage for this site or try another browser. Your progress export remains available in My learning.",
        true,
      );
      check.disabled = false;
    }
  }
  async function change(id, remove) {
    if (job || !packs.includes(id)) return;
    if (
      remove &&
      id === "core" &&
      !confirm(
        "Remove all course downloads from this browser? Your progress, bookmarks and notes will stay.",
      )
    )
      return;
    checking?.abort();
    const ctrl = (job = new AbortController());
    list.inert = true;
    check.disabled = true;
    $("#use-edition").hidden = true;
    message(
      remove ? "Removing…" : "Keep this page open until the download finishes.",
    );
    try {
      if (remove) {
        await removePack(id);
        message(
          id === "core"
            ? "Downloads removed. Your study progress is unchanged."
            : titles[id][0] + " removed.",
        );
      } else {
        bar.hidden = false;
        const meter = $("progress"),
          pack = remote[id];
        meter.max = pack.bytes;
        meter.value = 0;
        $("#transfer-label").textContent = "Preparing files…";
        $("#cancel-save").focus({ preventScroll: true });
        await install(
          id,
          pack,
          (count, bytes) => {
            meter.value = bytes;
            $("#transfer-label").textContent =
              count +
              " / " +
              pack.items.length +
              " files · " +
              mb(bytes) +
              " of " +
              mb(pack.bytes);
          },
          ctrl,
        );
        $("#use-edition").hidden = id !== "core";
        message(
          titles[id][0] +
            " saved. " +
            (id === "core"
              ? "Reload to use the saved edition."
              : "Available offline."),
        );
      }
    } catch (error) {
      const detail =
        error.name === "AbortError"
          ? "Download cancelled."
          : error.name === "QuotaExceededError"
            ? "Storage is full. Remove an optional download or free some space."
            : error.name === "TypeError"
              ? "Check the connection and try again."
              : error.message;
      message(detail + " Existing downloads are unchanged.", true);
    } finally {
      job = null;
      bar.hidden = true;
      if (alive) {
        await refresh();
        const next = $("#use-edition").hidden
          ? $('[data-pack="' + id + '"] button:enabled') || check
          : $("#use-edition");
        next?.focus({ preventScroll: true });
      }
    }
  }
  check.onclick = () => {
    message("");
    refresh();
  };
  $("#use-edition").onclick = () => location.reload();
  $("#cancel-save").onclick = () => job?.abort();
  list.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) change(b.dataset.install || b.dataset.remove, !!b.dataset.remove);
  };
  window.addEventListener("online", refresh);
  window.addEventListener("offline", refresh);
  refresh();
  return () => {
    alive = false;
    checking?.abort();
    job?.abort();
    window.removeEventListener("online", refresh);
    window.removeEventListener("offline", refresh);
  };
}
