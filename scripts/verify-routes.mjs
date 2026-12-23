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
    if (!body.includes("AI-Native Diagnostic") || !body.includes("From €60,000") || !body.includes("€1,900 per person")) {
      broken.push(`${path}: missing Step 1/Step 2 pricing on home`);
    }
    if (body.includes("Executive Diagnostic") || body.includes("Executive AI-native diagnostic")) {
      broken.push(`${path}: stale Executive Diagnostic wording on home`);
    }
    if (/\bCore\b/.test(body) || /\bEnterprise\b/.test(body.replace(/Enterprise Payouts/g, ""))) {
      broken.push(`${path}: tier names should not appear on home`);
    }
    if (body.includes("€120,000 to €160,000")) {
      broken.push(`${path}: old tier price band still on home`);
    }
    const footerNav = await page.locator('footer nav[aria-label="Footer"]').innerText();
    if (!footerNav.includes("For Companies") || !footerNav.includes("For Individuals")) {
      broken.push(`${path}: missing For Companies / For Individuals in footer nav`);
    }
    if (!body.toLowerCase().includes("for teams")) {
      broken.push(`${path}: home path widget should default to team view`);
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