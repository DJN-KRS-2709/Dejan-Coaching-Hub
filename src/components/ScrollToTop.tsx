import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// On a new page, start at the top. If the link has a #section, scroll to that section instead.
// A link to the page you are already on (the logo or "Home" on the home page, "Course" on
// /course) also goes back to the top.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const find = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
      else if (tries++ < 10) window.setTimeout(find, 50);
    };
    find();
  }, [pathname, hash]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== window.location.origin) return;
      const samePage = a.pathname.replace(/\/+$/, "") === window.location.pathname.replace(/\/+$/, "");
      if (samePage && !a.hash) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
};

export default ScrollToTop;
