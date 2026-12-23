import { chromium } from "playwright";

const BASE = "http://127.0.0.1:4173";
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

const ROUTES = [
  "/",
  "/individuals",
  "/course",
  "/self-check?for=team",
  "/self-check?for=person",
  "/speaking",
  "/work-with-me#diagnostic",
  "/work-with-me#coaching",
];

const errors = [];
const broken = [];

async function checkRoute(page, path) {
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  const url = `${BASE}${path}`;
  const response = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  if (!response || response.status() >= 400) {
    broken.push(`${path}: HTTP ${response?.status()}`);
  }
  await page.waitForTimeout(500);

  const href = page.url();
  if (path === "/course" && !href.includes("/individuals")) {
    broken.push(`${path}: expected redirect to /individuals, got ${href}`);
  }
  if (path.startsWith("/work-with-me#diagnostic") && !href.includes("#diagnostic")) {
    broken.push(`${path}: expected #diagnostic, got ${href}`);
  }
  if (path.startsWith("/work-with-me#coaching") && !href.includes("/individuals")) {
    broken.push(`${path}: expected /individuals, got ${href}`);
  }

  if (path === "/") {
    const body = await page.locator("body").innerText();
    if (!body.includes("€60,000") || !body.includes("€120,000 to €160,000+")) {
      broken.push(`${path}: missing updated Core/Enterprise pricing in body`);
    }
    if (body.includes("up to 40 people") || body.includes("up to 100 people")) {
      broken.push(`${path}: stale people counts on home`);
    }
  }

  for (const link of await page.locator("a[href]").evaluateAll((els) => els.map((a) => a.getAttribute("href")))) {
    if (!link || link.startsWith("mailto:") || link.startsWith("http") || link.startsWith("#")) continue;
    if (link === "/course") continue;
    const target = link.startsWith("/") ? `${BASE}${link.split("#")[0]}` : null;
    if (target) {
      try {
        const r = await page.request.get(target);
        if (r.status() >= 400) broken.push(`${path}: link ${link} -> ${r.status()}`);
      } catch {
        broken.push(`${path}: link ${link} failed`);
      }
    }
  }

  if (consoleErrors.length) {
    errors.push({ path, consoleErrors: [...new Set(consoleErrors)] });
  }
}

async function main() {
  const browser = await chromium.launch();
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    for (const route of ROUTES) {
      await checkRoute(page, route);
    }
    await context.close();
  }
  await browser.close();

  if (broken.length || errors.length) {
    console.error(JSON.stringify({ broken, errors }, null, 2));
    process.exit(1);
  }
  console.log("OK: all routes checked at 1280 and 390 with no console errors or broken links.");
}

main();