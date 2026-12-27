const files = import.meta.glob("./applications/*.js");
const loaded = new Map();

export async function applicationsFor(id) {
  if (!loaded.has(id)) {
    const load = files[`./applications/${id}.js`];
    if (!load) throw new Error("No applications for this path");
    loaded.set(
      id,
      load().then((module) => module.default),
    );
  }
  return loaded.get(id);
}
