import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const url = process.env.BASE_URL || "http://127.0.0.1:3017";
const errors = [];
async function journey(name, fn) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1040 },
  });
  page.setDefaultTimeout(4300);
  page.on("pageerror", (e) =>
    errors.push(name + " " + e.message.slice(0, 180)),
  );
  const at = async (id) => page.locator('[data-screen="' + id + '"]').waitFor();
  const jump = async (id) => {
    await page.evaluate(
      (id) => (location.hash = "/screen/" + id.replace(":", "-")),
      id,
    );
    await at(id);
  };
  const click = async (label, id) => {
    await page
      .getByRole("button", { name: label, exact: typeof label === "string" })
      .first()
      .click();
    if (id) await at(id);
  };
  const fill = async (key, v) =>
    page.getByLabel(key, { exact: true }).first().fill(v);
  try {
    await page.goto(url);
    await page.waitForFunction(
      () =>
        document.querySelector("[data-screen]") &&
        document.title.includes("Logging"),
    );
    await fn({ page, at, jump, click, fill });
    console.log("PASS", name);
  } catch (e) {
    console.error(name, page.url(), e.message.slice(0, 500));
    errors.push(name);
  } finally {
    await page.close();
  }
}
const checks = [
  [
    "Shared submission and publication",
    async ({ jump, click, fill, page, at }) => {
      await jump("508:8106");
      await click("Use sample proposal");
      await fill("Event title", "Campus spring fair");
      const upload = page.waitForEvent("filechooser");
      await click(/Choose PDF or drag/);
      await (
        await upload
      ).setFiles({
        name: "proposal.pdf",
        mimeType: "application/pdf",
        buffer: Buffer.from("%PDF-1.7"),
      });
      await click("Submit proposal", "508:8490");
      await jump("624:113");
      await page
        .getByText("Campus spring fair", { exact: true })
        .first()
        .waitFor();
      await click("Review →", "624:926");
      await click("Approve proposal", "624:1487");
      await click("Confirm approval", "624:1206");
      await jump("508:7257");
      await click("Create event", "508:9201");
      await click("Create event", "508:9434");
      await click("Use sample poster", "508:9591");
      await click("Continue to extraction results", "508:9900");
      await click("Publish event", "508:10029");
      await click("Publish event", "837:32");
      await jump("220:1048");
      await page.reload();
      await at("220:1048");
      await page
        .getByText("Campus spring fair", { exact: true })
        .first()
        .waitFor();
    },
  ],
  [
    "Committee login and CSV",
    async ({ click, fill, page, at, jump }) => {
      await click(/^Club Committee Submit/, "736:268");
      await fill("Email address", "committee@example.edu");
      await fill("Password", "password");
      await click("Log In");
      await at("508:7016");
      await click("Participants", "508:11391");
      await click("View Participants", "508:11600");
      await click("Export CSV", "508:11801");
      await click("Cancelled · 4");
      await click("Export CSV");
      const download = page.waitForEvent("download");
      await click("Download CSV");
      assert.equal(
        (await download).suggestedFilename(),
        "participants-Cancelled.csv",
      );
      await jump("508:7257");
      await click("Rejected", "508:7942");
    },
  ],
  [
    "Profile persistence",
    async ({ jump, fill, click, page, at }) => {
      await jump("220:12795");
      await fill("Full name", "Sam Taylor");
      await click("Save Changes", "220:13152");
      await page.reload();
      await at("220:13152");
      await page.getByText("Sam Taylor", { exact: true }).first().waitFor();
    },
  ],
  [
    "Changes requested",
    async ({ jump, click, page }) => {
      await jump("624:926");
      await click("Request changes");
      await page
        .getByPlaceholder("Reason for the committee")
        .fill("Add a safety lead.");
      await click("Confirm request", "624:1356");
      await jump("508:7257");
      await click("Edit / Resubmit", "508:8827");
      await page.getByText("Add a safety lead.").waitFor();
    },
  ],
  [
    "Draft edit",
    async ({ jump, click, page, fill }) => {
      await jump("508:8106");
      await fill("Event title", "A new event");
      await click("Save draft", "508:8358");
      await click("Continue editing", "508:8106");
      assert.equal(
        await page.getByLabel("Event title", { exact: true }).inputValue(),
        "A new event",
      );
    },
  ],
  [
    "Student sign-in",
    async ({ page, at, click, fill }) => {
      await click(/^Student Discover/, "5:38450");
      await click("Log In", "5:38534");
      await fill("Email address", "student@example.edu");
      await fill("Password", "demo1234");
      await click("Log In");
      await at("479:468");
      for (const id of ["483:881", "504:43", "504:108", "220:1048"])
        await click("Next", id);
      assert.ok(await page.getByText("Good morning, Alex.").count());
    },
  ],
  [
    "Finance booking",
    async ({ jump, click }) => {
      await jump("220:1048");
      await click("Explore Event", "220:4151");
      await click("Register", "220:4342");
      await click("Confirm Registration", "220:4564");
      await click("View My Events", "220:4765");
      await click("Cancel Registration", "220:4993");
      await click("Confirm Cancellation", "220:5238");
    },
  ],
  [
    "Pickleball",
    async ({ jump, click, fill, page, at }) => {
      await jump("220:1048");
      await fill("Search", "pickleball");
      await page.keyboard.press("Enter");
      await at("220:1488");
      await click("View Details", "220:2992");
      await click("Register", "220:3058");
      await click("Confirm registration", "220:3125");
      await click("View My Events", "220:3191");
      await click("Cancel registration", "220:3643");
      await click("Confirm cancellation", "220:3710");
    },
  ],
  [
    "Feedback",
    async ({ jump, click, fill }) => {
      await jump("220:8448");
      await click("Give Feedback", "220:8651");
      await click("Submit Feedback", "220:8777");
      await click("Rating 4", "220:8903");
      await fill("Comment", "Great workshop");
      await click("Submit Feedback", "220:9155");
      await click("Back to Past Events", "220:9286");
    },
  ],
  [
    "Committee draft",
    async ({ jump, click, fill }) => {
      await jump("508:7016");
      await click("New proposal", "508:8106");
      await fill("Event title", "Spring fair");
      await click("Save draft", "508:8358");
    },
  ],
  [
    "Admin review",
    async ({ jump, click, page, at }) => {
      await jump("624:113");
      await click("Review →", "624:926");
      await click("Approve proposal", "624:1487");
      await page.keyboard.press("Escape");
      await at("624:926");
      await click("Approve proposal", "624:1487");
      await click("Confirm approval", "624:1206");
    },
  ],
  [
    "Reject",
    async ({ jump, click, fill }) => {
      await jump("624:926");
      await click("Reject proposal", "624:1567");
      await click("Review decision", "624:1650");
      await fill("Reason for the committee", "Please revise staffing.");
      await click("Review decision", "624:1816");
      await click("Confirm rejection", "624:1281");
    },
  ],
  [
    "Publication",
    async ({ jump, click, page, at }) => {
      await jump("508:9201");
      await click("Create event", "508:9434");
      const chooser = page.waitForEvent("filechooser");
      await click(/Choose poster or drag/);
      await (
        await chooser
      ).setFiles({
        name: "poster.png",
        mimeType: "image/png",
        buffer: Buffer.from("fixture"),
      });
      await at("508:9591");
      await click("Continue to extraction results", "508:9900");
      await click("Publish event", "508:10029");
      await click("Publish event", "837:32");
    },
  ],
  [
    "Admin sign-in",
    async ({ click, at, fill }) => {
      await click(/^University Admin Review/, "736:524");
      await fill("Email address", "admin@example.edu");
      await fill("Password", "password");
      await click("Log In");
      await at("624:14");
      await click("Sign out", "624:3998");
    },
  ],
  [
    "Notices",
    async ({ jump, fill, click }) => {
      await jump("624:3479");
      await fill("Title", "Semester opens");
      await fill("Content", "Welcome back!");
      await click("Publish", "624:3649");
      await click("Confirm publish", "624:3319");
    },
  ],
  [
    "Profile",
    async ({ jump, fill, click }) => {
      await jump("220:12686");
      await click("Edit Profile", "220:12795");
      await fill("Full name", "Samantha Tan");
      await click("Save Changes", "220:13152");
    },
  ],
];
try {
  while (checks.length)
    await Promise.all(checks.splice(0, 3).map(([n, fn]) => journey(n, fn)));
} finally {
  await browser.close();
}
if (errors.length) {
  console.error(errors);
  process.exitCode = 1;
}
