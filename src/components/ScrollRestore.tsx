"use client";

import { useEffect } from "react";
import { stripBasePath } from "@/lib/base-path";

const KEY = "kannva-scroll";

/**
 * Restores the scroll position after a language switch (which crosses root
 * layouts and therefore reloads the document). Normal route changes keep
 * Next.js's default scroll-to-top behaviour.
 */
export default function ScrollRestore() {
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (!raw) return;
      sessionStorage.removeItem(KEY);
      const saved = JSON.parse(raw) as { path?: unknown; y?: unknown };
      if (
        typeof saved.path !== "string" ||
        typeof saved.y !== "number" ||
        saved.path !== stripBasePath(window.location.pathname) ||
        window.location.hash
      ) {
        return;
      }
      const html = document.documentElement;
      const previous = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, saved.y);
      html.style.scrollBehavior = previous;
    } catch {
      /* ignore malformed or unavailable storage */
    }
  }, []);

  return null;
}
