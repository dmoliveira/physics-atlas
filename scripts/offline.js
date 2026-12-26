import { relative, join, sep } from "node:path";
import { createHash } from "node:crypto";
import { readFile, writeFile, readdir, copyFile } from "node:fs/promises";
import { packs, group, validFile } from "../src/offline/common.js";
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const manifest = { version: 1, packs: {} };
const entries = (
  await readdir("dist", { recursive: true, withFileTypes: true })
).filter((e) => e.isFile());
const files = entries
  .map((e) => relative("dist", join(e.parentPath, e.name)).split(sep).join("/"))
  .sort();
for (const path of files) {
  if (!validFile(path)) throw Error("Unclassified offline file " + path);
}
for (const id of packs) {
  const items = [];
  let bytes = 0;
  for (const path of files.filter((path) => group(path) === id)) {
    const data = await readFile("dist/" + path);
    bytes += data.length;
    items.push([path, data.length, sha(data)]);
  }
  if (!items.length) throw Error("Missing " + id);
  manifest.packs[id] = { bytes, edition: sha(JSON.stringify(items)), items };
  console.log(id, items.length, "files", Math.ceil(bytes / 1000), "kB");
}
for (const f of ["common.js", "worker.js"])
  await copyFile("src/offline/" + f, "dist/" + f);
await writeFile("dist/downloads.json", JSON.stringify(manifest));
