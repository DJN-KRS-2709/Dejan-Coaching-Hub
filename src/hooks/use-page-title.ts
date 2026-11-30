import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyHead, buildHead, collectHead } from "@/lib/head";

// Sets the page title, description, canonical, hreflang, Open Graph tags and html lang.
// Every page calls this once. At build time the same values go into the prerendered HTML.
export function usePageTitle(title: string, description: string) {
  const { pathname } = useLocation();
  const head = buildHead(pathname, title, description);
  if (typeof window === "undefined") collectHead(head);
  const key = JSON.stringify(head);
  useEffect(() => {
    applyHead(JSON.parse(key));
  }, [key]);
}
