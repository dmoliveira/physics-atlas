// Render the animated course. For storyboarding, --proofs writes seven
// stills per film and requires no recorded audio. Output frames stream to FFmpeg.
import { chromium } from "playwright";
import { createServer } from "vite";
import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { stories } from "../src/film/stories.js";
const args = process.argv.slice(2);
const selected = args.filter((s) => !s.startsWith("--")).map(Number);
const proofs = args.includes("--proofs");
const cache = ".work/films/";
await mkdir(cache, { recursive: true });
await mkdir("public/films", { recursive: true });
const server = await createServer({
  server: { host: "127.0.0.1", port: 5280, hmr: false, watch: null },
});
await server.listen();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (e) => console.error(e));
  await page.goto(server.resolvedUrls.local[0], { waitUntil: "networkidle" });
  for (const movie of stories) {
    if (selected.length && !selected.includes(movie.id)) continue;
    const id = movie.id,
      source = cache + id;
    const timing = proofs
      ? {
          fps: 20,
          frames: movie.scenes
            .map((s, i) => i * 200)
            .concat(movie.scenes.length * 200),
        }
      : JSON.parse(await readFile("src/film/times/" + id + ".json", "utf8"));
    const { fps, frames } = timing;
    const count = frames.at(-1);
    await page.evaluate(
      async ({ movie, timing }) => {
        const { animator } = await import("/scripts/film-canvas.js");
        window.frame = await animator(movie, timing);
      },
      { movie, timing },
    );
    if (proofs) {
      for (let j = 0; j < movie.scenes.length; j++) {
        const data = await page.evaluate(
          (n) => window.frame(n, "image/png"),
          frames[j] + (j === 3 ? 170 : 100),
        );
        await writeFile(source + "-" + j + ".png", Buffer.from(data, "base64"));
      }
      if (movie.capstone) {
        const png = await page.evaluate(async (id) => {
          const { capstones } = await import("/src/capstones/catalog.js");
          const { drawCapstone } = await import("/src/capstones/draw.js");
          const cap = capstones[id - 1],
            canvas = document.createElement("canvas");
          canvas.width = 1260;
          canvas.height = 630;
          drawCapstone(
            canvas.getContext("2d"),
            id,
            cap.solution,
            cap.model(...cap.solution),
            [0.59, 0.67, 0.69, 0.52][id - 1],
          );
          return canvas.toDataURL("image/webp", 0.94).split(",")[1];
        }, movie.capstone);
        await writeFile(
          "public/art/" + id + ".webp",
          Buffer.from(png, "base64"),
        );
      }
      console.log("Proofs", id);
      continue;
    }
    const metadata =
      [
        ";FFMETADATA1",
        "title=" + movie.title,
        "artist=Physics Atlas",
        ...movie.scenes.flatMap((scene, i) => [
          "[CHAPTER]",
          "TIMEBASE=1/" + fps,
          "START=" + frames[i],
          "END=" + frames[i + 1],
          "title=" + scene.heading,
        ]),
      ].join("\n") + "\n";
    await writeFile(source + ".ffmeta", metadata);
    const ff = spawn(
      "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-filter_threads",
        "2",
        "-threads",
        "1",
        "-f",
        "image2pipe",
        "-framerate",
        String(fps),
        "-vcodec",
        "mjpeg",
        "-i",
        "-",
        "-i",
        source + ".wav",
        "-f",
        "ffmetadata",
        "-i",
        source + ".ffmeta",
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-map_metadata",
        "2",
        "-map_chapters",
        "2",
        "-vf",
        "scale=in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "fast",
        "-crf",
        "22",
        "-g",
        String(2 * fps),
        "-colorspace",
        "bt709",
        "-color_primaries",
        "bt709",
        "-color_trc",
        "bt709",
        "-c:a",
        "aac",
        "-b:a",
        "72k",
        "-movflags",
        "+faststart",
        source + ".mp4",
      ],
      { stdio: ["pipe", "ignore", "inherit"] },
    );
    const finished = once(ff, "exit");
    for (let n = 0; n < count; n += 4) {
      const data = await page.evaluate(
        ([n, count]) =>
          Array.from({ length: Math.min(4, count - n) }, (_, k) =>
            window.frame(n + k),
          ),
        [n, count],
      );
      for (const value of data) {
        if (!ff.stdin.write(Buffer.from(value, "base64")))
          await once(ff.stdin, "drain");
      }
    }
    ff.stdin.end();
    if ((await finished)[0]) throw Error(movie.title);
    await rename(source + ".mp4", "public/films/" + id + ".mp4");
    console.log(id, movie.title, "·", count / fps, "s");
  }
} finally {
  await browser.close();
  await server.close();
}
