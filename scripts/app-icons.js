// Render the same geometric orbit mark as the navigation at app-icon sizes.
import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const size of [180, 192, 512]) {
    const png = await page.evaluate((n) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = n;
      const c = canvas.getContext("2d");
      c.scale(n / 100, n / 100);
      const bg = c.createLinearGradient(12, 0, 90, 100);
      bg.addColorStop(0, "#12304a");
      bg.addColorStop(1, "#071120");
      c.fillStyle = bg;
      c.fillRect(0, 0, 100, 100);
      c.translate(50, 50);
      c.strokeStyle = "#66f3d2";
      c.lineWidth = 3.7;
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        c.ellipse(
          0,
          0,
          36,
          13.7,
          ((60 * k - 32) * Math.PI) / 180,
          0,
          2 * Math.PI,
        );
        c.stroke();
      }
      c.beginPath();
      c.arc(0, 0, 5, 0, Math.PI * 2);
      c.fillStyle = "#ffce86";
      c.fill();
      return canvas.toDataURL().split(",")[1];
    }, size);
    await writeFile("public/icon-" + size + ".png", Buffer.from(png, "base64"));
  }
} finally {
  await browser.close();
}
