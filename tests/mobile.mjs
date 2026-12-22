import { chromium } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const url = process.env.BASE_URL || "http://127.0.0.1:3017";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
try {
  await page.goto(url + "/?preview=1");
  await page.waitForFunction(() => document.title.includes("Logging"));
  for (const s of JSON.parse(fs.readFileSync("app/catalog.json"))) {
    await page.evaluate(
      (id) => (location.hash = "/screen/" + id.replace(":", "-")),
      s.id,
    );
    const el = page.locator('[data-screen="' + s.id + '"]');
    await el.waitFor({ timeout: 12000, state: "attached" });
    await page.waitForFunction(() => !document.querySelector(".demo"));
    const bounds = await el.evaluate((n) => [
      n.clientWidth,
      n.scrollWidth,
      n.clientHeight,
      n.querySelectorAll("[role=button]").length,
    ]);
    if (
      bounds[1] > bounds[0] + 3 ||
      bounds[2] < 100 ||
      (!bounds[3] && s.id !== "508:6779")
    )
      errors.push([s.id, ...bounds]);
    if (s.id === "588:309") {
      await page.screenshot({ path: "coverage/screens/m-588-309.png" });
    }
    if (s.id === "754:1010")
      await page.getByRole("button", { name: /Student Discover/ }).waitFor();
    if (
      [
        "754:1010",
        "5:38450",
        "220:1048",
        "624:14",
        "508:7016",
        "220:4342",
        "508:8106",
      ].includes(s.id)
    )
      await page.screenshot({
        path: "coverage/screens/m-" + s.id.replace(":", "-") + ".png",
      });
  }
  console.log("Mobile issues", errors.length, errors.slice(0, 15));
  if (errors.length) process.exitCode = 1;
} finally {
  await browser.close();
}
