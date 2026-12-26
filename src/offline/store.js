import { layout, packs, group, savedPack, validFile } from "./common.js";
const shaPattern = /^[0-9a-f]{64}$/;
const scope = () => layout(location.href);

export function inventory(data) {
  if (data?.version !== 1) throw Error("Unknown edition.");
  for (const id of packs) {
    const p = data.packs?.[id];
    if (
      !p ||
      !shaPattern.test(p.edition) ||
      !Array.isArray(p.items) ||
      !p.items.length
    )
      throw Error("Missing course files.");
    const unique = new Set();
    let bytes = 0;
    for (const [path, size, hash] of p.items) {
      if (
        !validFile(path) ||
        group(path) !== id ||
        unique.has(path) ||
        !shaPattern.test(hash) ||
        !Number.isSafeInteger(size) ||
        size <= 0
      )
        throw Error("Unexpected course file.");
      unique.add(path);
      bytes += size;
    }
    if (bytes !== p.bytes || (id === "core" && !unique.has("index.html")))
      throw Error("Incomplete edition.");
  }
  return data.packs;
}
export async function editions(signal) {
  const response = await fetch(scope().root + "downloads.json", {
    signal,
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw Error("The file list is unavailable.");
  return inventory(await response.json());
}
async function registration() {
  const store = scope();
  const reg = await navigator.serviceWorker.getRegistration(store.root);
  if (reg?.scope !== store.root) return null;
  const worker = reg.active || reg.waiting || reg.installing;
  if (worker && worker.scriptURL !== store.worker)
    throw Error("Another application controls this address.");
  return reg;
}
export async function localCopies() {
  const store = scope();
  const reg = await registration();
  const copies = {};
  for (const id of packs) {
    const data = await savedPack(store, id);
    if (!data) continue;
    const exists = await caches.has(data.cache);
    const files = exists ? await (await caches.open(data.cache)).keys() : [];
    copies[id] = {
      ...data,
      incomplete: !reg?.active || files.length !== data.count,
    };
  }
  return copies;
}
async function activate(signal) {
  const store = scope();
  await registration();
  const reg = await navigator.serviceWorker.register(store.worker, {
    scope: store.root,
    type: "module",
    updateViaCache: "none",
  });
  if (reg.active?.state === "activated") return;
  const worker = reg.installing || reg.waiting || reg.active;
  if (!worker) throw Error("Could not start offline storage.");
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(
      () => finish(Error("Offline storage took too long to start.")),
      25000,
    );
    const fail = () => finish(signal.reason);
    function finish(error) {
      clearTimeout(timeout);
      worker.removeEventListener("statechange", change);
      signal.removeEventListener("abort", fail);
      error ? reject(error) : resolve();
    }
    function change() {
      if (worker.state === "activated") finish();
      else if (worker.state === "redundant")
        finish(Error("This browser could not start offline storage."));
    }
    worker.addEventListener("statechange", change);
    signal.addEventListener("abort", fail, { once: true });
    if (signal.aborted) fail();
    else change();
  });
}
// Serialize changes across tabs. Only the completed cache named by the
// current pointer is eligible to serve files. Never touch another site's data.
function locked(action) {
  return navigator.locks.request(
    scope().index,
    { mode: "exclusive", ifAvailable: true },
    async (lock) => {
      if (!lock)
        throw Error(
          "Another tab is changing your downloads. Try again when it finishes.",
        );
      return action();
    },
  );
}
async function prune() {
  const store = scope(),
    keep = new Set();
  for (const id of packs) keep.add((await savedPack(store, id))?.cache);
  for (const key of await caches.keys()) {
    if (key.startsWith(store.prefix) && !keep.has(key))
      await caches.delete(key);
  }
}
async function verify(response, size, hash) {
  if (response.status !== 200)
    throw Error(
      "A file is unavailable. Try again after the site finishes updating.",
    );
  const data = await response.arrayBuffer();
  const sha = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(sha), (v) =>
    v.toString(16).padStart(2, "0"),
  ).join("");
  if (data.byteLength !== size || hex !== hash)
    throw Error(
      "A file changed during the download. Check for updates and retry.",
    );
  const headers = new Headers(response.headers);
  for (const key of [
    "Content-Encoding",
    "Transfer-Encoding",
    "Vary",
    "Content-Range",
  ])
    headers.delete(key);
  headers.set("Content-Length", String(size));
  return new Response(data, { headers });
}
export function install(id, pack, progress, controller) {
  return locked(async () => {
    const store = scope(),
      signal = controller.signal;
    signal.throwIfAborted();
    if (!packs.includes(id)) throw Error("Unknown download.");
    await prune();
    const old = await savedPack(store, id);
    const core = await savedPack(store, "core");
    if (id !== "core" && !core) throw Error("Save the course first.");
    const name = store.prefix + id + "/" + crypto.randomUUID();
    const next = await caches.open(name);
    let completed = 0,
      bytes = 0,
      offset = 0;
    async function transfer() {
      while (offset < pack.items.length) {
        signal.throwIfAborted();
        const [path, size, hash] = pack.items[offset++];
        const url = store.root + path;
        const response = await fetch(url, {
          cache: "no-store",
          signal,
          redirect: "error",
        });
        const verified = await verify(response, size, hash);
        signal.throwIfAborted();
        await next.put(url, verified);
        bytes += size;
        progress(++completed, bytes);
      }
    }
    try {
      const jobs = Array.from({ length: 4 }, () => transfer());
      try {
        await Promise.all(jobs);
      } catch (err) {
        controller.abort();
        await Promise.allSettled(jobs);
        throw err;
      }
      if (
        completed !== pack.items.length ||
        (await next.keys()).length !== completed
      )
        throw Error("Storage is full. Free up space and retry.");
      if (id === "core") await activate(signal);
      signal.throwIfAborted();
      const item = {
        id,
        edition: pack.edition,
        bytes,
        count: completed,
        cache: name,
        date: Date.now(),
      };
      const index = await caches.open(store.index);
      await index.put(store.pointer(id), Response.json(item));
    } catch (err) {
      await caches.delete(name);
      if (!core) await (await registration())?.unregister();
      throw err;
    }
    if (old?.cache) await caches.delete(old.cache);
  });
}
export function removePack(id) {
  return locked(async () => {
    const store = scope();
    if (id === "core") {
      await (await registration())?.unregister();
      await caches.delete(store.index);
    } else if (packs.includes(id)) {
      const index = await caches.open(store.index);
      await index.delete(store.pointer(id));
    }
    await prune();
  });
}
