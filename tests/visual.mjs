import { chromium } from "@playwright/test";
import fs from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
const url = process.env.BASE_URL || "http://127.0.0.1:3017";
const catalog = JSON.parse(fs.readFileSync("app/catalog.json"));
const refs = fs.existsSync("coverage/ref")
  ? Object.assign(
      {},
      ...fs
        .readdirSync("coverage/ref")
        .map((f) => JSON.parse(fs.readFileSync("coverage/ref/" + f))),
    )
  : {};
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
const selected = catalog.filter(
  (x) => process.argv.length === 2 || process.argv.includes(x.id),
);
fs.mkdirSync("coverage/screens", { recursive: true });
const results =
  process.argv.length > 2 && fs.existsSync("coverage/visual.json")
    ? JSON.parse(fs.readFileSync("coverage/visual.json"))
    : {};
async function worker() {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1040 },
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text().slice(0, 160));
  });
  await page.goto(url + "/?preview=1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.title.includes("Logging"));
  while (selected.length) {
    const { id, height } = selected.shift();
    await page.evaluate(
      (id) => (location.hash = "/screen/" + id.replace(":", "-")),
      id,
    );
    const frame = page.locator('[data-screen="' + id + '"]');
    await frame.waitFor({ timeout: 12000 });
    await page.evaluate(() => document.fonts.ready);
    const missing = await frame.evaluate(async (el) => {
      const images = Array.from(el.querySelectorAll("img"));
      await Promise.allSettled(images.map((im) => im.decode()));
      return images.filter((im) => !im.naturalWidth || !im.width || !im.height)
        .length;
    });
    const path = "coverage/screens/" + id.replace(":", "-") + ".png";
    const shot = await frame.screenshot({
      path,
      animations: "disabled",
      timeout: 12000,
    });
    let diff;
    if (refs[id]) {
      const ref = PNG.sync.read(Buffer.from(refs[id], "base64"));
      const reduced = await page.evaluate(
        async ({ w, h, s }) => {
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingQuality = "high";
          const img = new Image();
          img.src = "data:image/png;base64," + s;
          await img.decode();
          ctx.drawImage(img, 0, 0, w, h);
          return canvas.toDataURL().split(",")[1];
        },
        { w: ref.width, h: ref.height, s: shot.toString("base64") },
      );
      const actual = PNG.sync.read(Buffer.from(reduced, "base64"));
      diff = +(
        (100 *
          pixelmatch(actual.data, ref.data, null, ref.width, ref.height, {
            threshold: 0.13,
          })) /
        (ref.width * ref.height)
      ).toFixed(2);
    }
    const controls = await frame.evaluate((el) =>
      Array.from(el.querySelectorAll("[role=button]")).map((n) => ({
        name: n.getAttribute("aria-label"),
        to: n.getAttribute("data-go"),
      })),
    );
    for (const action of controls)
      if (action.to && !catalog.some((s) => s.id === action.to))
        errors.push(id + " missing " + action.to);
    results[id] = { height, missing, diff, controls: controls.length };
    if (Object.keys(results).length % 20 === 0)
      console.log(Object.keys(results).length);
  }
}
try {
  await Promise.all(Array.from({ length: 3 }, worker));
} finally {
  await browser.close();
  fs.writeFileSync("coverage/visual.json", JSON.stringify(results, null, 2));
  console.log(
    "Pages",
    Object.keys(results).length,
    "with missing assets",
    Object.values(results).filter((x) => x.missing).length,
    "errors",
    [...new Set(errors)].slice(0, 4),
  );
  console.log(
    "Largest differences (%)",
    Object.entries(results)
      .sort((a, b) => (b[1].diff || 0) - (a[1].diff || 0))
      .slice(0, 12),
  );
  if (errors.length || Object.values(results).some((x) => x.missing))
    process.exitCode = 1;
}
