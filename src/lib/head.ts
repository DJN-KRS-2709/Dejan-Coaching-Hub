import { EN_ONLY, langOf, PAGE_PAIRS, twinOf } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";

// Everything in <head> that changes per page: title, description, canonical, hreflang, Open
// Graph and Twitter tags, robots and the html lang. The same data is written into each
// prerendered HTML file at build time (scripts/prerender.mjs) and updated in the browser on
// client-side navigation (usePageTitle). Keep PUBLIC_PATHS in sync with public/sitemap.xml.
export const SITE_URL = "https://www.dejan-krstic.com";
export const SITE = "Dejan Krstic";
export const PUBLIC_PATHS = [...PAGE_PAIRS.flat(), ...Object.keys(EN_ONLY)];

// Pages whose text is German even on the English address. The Impressum is German on both.
const GERMAN_TEXT = new Set(["/impressum"]);

export interface Head {
  path: string;
  lang: Lang;
  title: string;
  description: string;
  canonical: string | null;
  alternates: { en: string; de: string } | null;
  noindex: boolean;
}

export const trimPath = (p: string) => (p !== "/" ? p.replace(/\/+$/, "") || "/" : "/");

export function buildHead(pathname: string, pageTitle: string, description: string): Head {
  const path = trimPath(pathname);
  const known = PUBLIC_PATHS.includes(path);
  const twin = known ? twinOf(path) : null;
  return {
    path,
    lang: GERMAN_TEXT.has(path) ? "de" : langOf(path),
    title: pageTitle ? `${pageTitle} | ${SITE}` : SITE,
    description,
    canonical: known ? SITE_URL + path : null,
    alternates: twin ? { en: SITE_URL + twin.en, de: SITE_URL + twin.de } : null,
    noindex: !known,
  };
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The per-page tags as HTML, for the prerendered files.
export function headTags(h: Head): string {
  const out = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? `<meta name="robots" content="noindex" />` : "",
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:locale" content="${h.lang === "de" ? "de_DE" : "en_US"}" />`,
    h.canonical ? `<meta property="og:url" content="${h.canonical}" />` : "",
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    h.canonical ? `<link rel="canonical" href="${h.canonical}" />` : "",
    h.alternates ? `<link rel="alternate" hreflang="en" href="${h.alternates.en}" />` : "",
    h.alternates ? `<link rel="alternate" hreflang="de" href="${h.alternates.de}" />` : "",
    h.alternates ? `<link rel="alternate" hreflang="x-default" href="${h.alternates.en}" />` : "",
  ];
  return out.filter(Boolean).join("\n    ");
}

function setMeta(attr: "name" | "property", key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(selector: string, attrs: Record<string, string> | null) {
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!attrs) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement("link");
    document.head.appendChild(link);
  }
  for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
}

// The same tags, in the browser after a client-side navigation.
export function applyHead(h: Head) {
  document.title = h.title;
  document.documentElement.lang = h.lang;
  setMeta("name", "description", h.description);
  setMeta("name", "robots", h.noindex ? "noindex" : null);
  setMeta("property", "og:title", h.title);
  setMeta("property", "og:description", h.description);
  setMeta("property", "og:locale", h.lang === "de" ? "de_DE" : "en_US");
  setMeta("property", "og:url", h.canonical);
  setMeta("name", "twitter:title", h.title);
  setMeta("name", "twitter:description", h.description);
  setLink('link[rel="canonical"]', h.canonical ? { rel: "canonical", href: h.canonical } : null);
  const a = h.alternates;
  setLink('link[rel="alternate"][hreflang="en"]', a ? { rel: "alternate", hreflang: "en", href: a.en } : null);
  setLink('link[rel="alternate"][hreflang="de"]', a ? { rel: "alternate", hreflang: "de", href: a.de } : null);
  setLink('link[rel="alternate"][hreflang="x-default"]', a ? { rel: "alternate", hreflang: "x-default", href: a.en } : null);
}

// Collects the head of the page being prerendered (server render only; effects do not run there).
let collected: Head | null = null;
export const collectHead = (h: Head) => {
  collected = h;
};
export const takeCollectedHead = () => {
  const h = collected;
  collected = null;
  return h;
};
