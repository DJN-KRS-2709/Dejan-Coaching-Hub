import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import type { ReactNode } from "react";
import { AppShell } from "./App";
import { takeCollectedHead } from "@/lib/head";

// Build-time prerender of one route (scripts/prerender.mjs). Returns the page markup and the
// head the page asked for through usePageTitle.
export function render(url: string) {
  const Router = ({ children }: { children: ReactNode }) => <StaticRouter location={url}>{children}</StaticRouter>;
  const html = renderToString(<AppShell router={Router} />);
  return { html, head: takeCollectedHead() };
}

export { headTags, PUBLIC_PATHS } from "@/lib/head";
