// Shared by the downloader and the module worker. All keys include the
// exact scope because several Pages projects can share a single origin.
export const packs = ["core", "audio", "clips", "films", "workbooks"];
export const group = (file) =>
  packs.slice(1).find((key) => file.startsWith(key + "/")) || "core";
export const validFile = (file) =>
  typeof file === "string" &&
  /^(?:(?:assets|art|posters|licenses|audio|clips|films|workbooks)\/[a-zA-Z0-9_.-]+\.(?:css|js|woff2?|txt|mp3|mp4|vtt|webp|pdf|svg|png)|index\.html|mark\.svg|manifest\.webmanifest|icon-\d+\.png)$/.test(
    file,
  );
export function layout(scope) {
  const root = new URL("./", scope).href;
  const prefix = "physics-atlas-offline-v1:" + root;
  return {
    root,
    index: prefix + "index",
    prefix: prefix + "pack/",
    pointer: (id) => root + "__atlas_saved_" + id,
    worker: root + "worker.js",
  };
}
export async function savedPack(store, id) {
  const hit = await caches.match(store.pointer(id), { cacheName: store.index });
  if (!hit) return null;
  const data = await hit.json();
  if (data.id !== id || !data.cache?.startsWith(store.prefix + id + "/"))
    return null;
  return data;
}
// A media element may ask for an open-ended range, a fixed slice or the
// final bytes of a file. Ignore malformed or multi-range requests (full 200).
export function byteRange(header, length) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header?.trim() || "");
  if (!match || !(match[1] || match[2])) return null;
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, length - Number(match[2]));
  const end =
    match[1] && match[2] ? Math.min(length - 1, Number(match[2])) : length - 1;
  if (start >= length || end < start) return { invalid: true };
  return { start, end };
}
