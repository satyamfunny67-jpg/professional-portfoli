"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type RevealWindow = Window & { __ubReveal?: number };

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const fallback = window as RevealWindow;

    if (!root.classList.contains("js-reveal")) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window) || elements.length === 0) {
      root.classList.remove("js-reveal");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "true";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    window.clearTimeout(fallback.__ubReveal);

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
