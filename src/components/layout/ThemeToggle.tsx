"use client";

import { useEffect } from "react";
import { Moon, Sun } from "@phosphor-icons/react";

export function ThemeToggle() {
  useEffect(() => {
    const toggle = () => {
      const root = document.documentElement;
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try {
        localStorage.setItem("ub-theme", next);
      } catch {}
    };

    window.addEventListener("ub:toggle-theme", toggle);
    return () => window.removeEventListener("ub:toggle-theme", toggle);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("ub:toggle-theme"))}
      aria-label="Toggle colour theme"
      className="flex h-11 w-11 items-center justify-center border border-line text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
    >
      <Sun className="theme-icon-dark h-5 w-5" aria-hidden="true" />
      <Moon className="theme-icon-light h-5 w-5" aria-hidden="true" />
    </button>
  );
}
