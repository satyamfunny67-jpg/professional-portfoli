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

    const pending = new Set<HTMLElement>(
      Array.from(
        document.querySelectorAll<HTMLElement>(
          "[data-reveal]:not([data-revealed='true'])",
        ),
      ),
    );

    if (pending.size === 0) return;

    let frame = 0;

    const revealVisible = () => {
      frame = 0;
      const limit = window.innerHeight * 0.92;
      pending.forEach((element) => {
        if (element.getBoundingClientRect().top < limit) {
          element.dataset.revealed = "true";
          pending.delete(element);
        }
      });
      if (pending.size === 0) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        root.classList.remove("js-reveal");
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(revealVisible);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    revealVisible();
    window.clearTimeout(fallback.__ubReveal);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
