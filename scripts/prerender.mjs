// Build step after `vite build` (client) and `vite build --ssr src/entry-server.tsx` (server):
// writes one HTML file per public route with its own title, description, canonical, hreflang,
// Open Graph tags, html lang and the rendered page, plus 404.html (noindex) for unknown paths.
// Vercel serves /course from dist/course.html (cleanUrls in vercel.json) and 404.html with
// status 404 for anything else.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const { render, headTags, PUBLIC_PATHS } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--page-head-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("dist/index.html is missing the <!--page-head--> marker or the root div");
}

const fileFor = (route) => (route === "/" ? "index.html" : route === "/__404" ? "404.html" : `${route.slice(1)}.html`);

const routes = [...PUBLIC_PATHS, "/__404"];
for (const route of routes) {
  const { html, head } = render(route);
  if (!head) throw new Error(`No head collected for ${route}`);
  if (route !== "/__404" && !head.canonical) throw new Error(`No canonical for ${route}`);
  const out = template
    .replace('<html lang="%LANG%">', `<html lang="${head.lang}">`)
    .replace("<!--page-head-->", headTags(head))
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path.join(dist, fileFor(route));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`prerendered ${route.padEnd(18)} -> ${path.relative(root, file)}  ${head.title}`);
}
