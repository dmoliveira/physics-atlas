import { byteRange, group, layout, savedPack, validFile } from "./common.js";
const store = layout(self.registration.scope);
self.addEventListener("install", (event) =>
  event.waitUntil(self.skipWaiting()),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);

async function partial(response, requested) {
  const blob = await response.blob();
  const range = byteRange(requested, blob.size);
  if (range?.invalid)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + blob.size },
    });
  if (!range)
    return new Response(blob, {
      headers: {
        "Content-Type": blob.type,
        "Content-Length": String(blob.size),
      },
    });
  const { start, end } = range;
  return new Response(blob.slice(start, end + 1, blob.type), {
    status: 206,
    headers: {
      "Content-Type": blob.type,
      "Accept-Ranges": "bytes",
      "Content-Range": `bytes ${start}-${end}/${blob.size}`,
      "Content-Length": String(end - start + 1),
    },
  });
}
async function respond(request, file) {
  let response;
  try {
    const saved = await savedPack(store, group(file));
    if (saved)
      response = await caches.match(store.root + file, {
        cacheName: saved.cache,
      });
  } catch {
    /* Cache storage may have been disabled during this visit. */
  }
  if (!response) return fetch(request);
  const requested = request.headers.get("range");
  return requested ? partial(response, requested) : response;
}
self.addEventListener("fetch", (event) => {
  const r = event.request;
  if (
    r.method !== "GET" ||
    r.cache === "no-store" ||
    !r.url.startsWith(store.root)
  )
    return;
  const url = new URL(r.url);
  if (url.search && r.mode !== "navigate") return;
  const file =
    url.pathname.slice(new URL(store.root).pathname.length) || "index.html";
  // The saved index and hashed scripts must change together. New releases
  // become active only after the student chooses a complete update.
  if (validFile(file)) event.respondWith(respond(r, file));
});
