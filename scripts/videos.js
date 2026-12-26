// Rebuild the silent, open-captioned lab explainers from the live drawing code.
import { chromium } from "playwright";
import { createServer } from "vite";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { labs } from "../src/labs.js";

const server = await createServer({
  server: { host: "127.0.0.1", port: 5269 },
});
await server.listen();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0] + "src/labs.js");
  await page.evaluate(async () => {
    const { draw, format } = await import("/src/draw.js");
    const { labs } = await import("/src/labs.js");
    const canvas = (w, h) => {
      const el = document.createElement("canvas");
      el.width = w;
      el.height = h;
      return el.getContext("2d");
    };
    const plot = canvas(960, 480),
      c = canvas(960, 640);
    window.frame = (i, n) => {
      const l = labs[i],
        shot = Math.floor(n / 90);
      const [a, b, caption] = l.shots[shot];
      draw(
        plot,
        i + 1,
        [a, b],
        ((n % 90) / 15) * (l.id === 20 ? (b * 1.4) / 6 : 1),
        0.4 + (l.spatial ? n * 0.004 : 0),
      );
      c.fillStyle = "#081625";
      c.fillRect(0, 0, 960, 640);
      c.drawImage(plot.canvas, 0, 66);
      c.fillStyle = "#63efcd";
      c.font = "bold 25px sans-serif";
      c.fillText(l.name, 26, 44, 355);
      c.textAlign = "right";
      c.fillStyle = "white";
      c.font = "20px sans-serif";
      c.fillText(
        l.controls
          .map(([k, u], j) => k + " " + [a, b][j] + " " + u)
          .join("     "),
        932,
        44,
        525,
      );
      c.textAlign = "center";
      c.fillStyle = "#ffbf70";
      c.fillText(
        Object.entries(l.read(a, b))
          .map(([k, v]) => k + "  " + format(v))
          .join("      "),
        480,
        571,
        904,
      );
      c.fillStyle = "white";
      c.font = "bold 24px sans-serif";
      c.fillText(caption, 480, 615, 910);
      c.textAlign = "left";
      return c.canvas.toDataURL("image/jpeg", 0.94).split(",")[1];
    };
  });
  for (const i of labs.keys()) {
    if (
      process.argv.length > 2 &&
      !process.argv.slice(2).includes(String(i + 1))
    )
      continue;
    const cmd = spawn(
      "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-framerate",
        "15",
        "-vcodec",
        "mjpeg",
        "-i",
        "-",
        "-c:v",
        "libx264",
        "-threads",
        "3",
        "-preset",
        "fast",
        "-crf",
        "22",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        "public/clips/" + (i + 1) + ".mp4",
      ],
      { stdio: ["pipe", "ignore", "inherit"] },
    );
    const finished = once(cmd, "exit");
    for (let n = 0; n < 270; n++) {
      const data = await page.evaluate(([i, n]) => window.frame(i, n), [i, n]);
      if (!cmd.stdin.write(Buffer.from(data, "base64")))
        await once(cmd.stdin, "drain");
    }
    cmd.stdin.end();
    if ((await finished)[0]) throw Error(labs[i].name);
    console.log(labs[i].name);
  }
} finally {
  await browser.close();
  await server.close();
}
