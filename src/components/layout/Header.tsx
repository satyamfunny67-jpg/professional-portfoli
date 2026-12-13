"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { Monogram } from "@/components/ui/Monogram";
import { ActionLink } from "@/components/ui/ActionLink";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/products-pricing", label: "Products & Pricing" },
];

export function Header() {
  const pathname = usePathname();
  const current = pathname.replace(/\/$/, "") || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [shortcut, setShortcut] = useState("⌘K");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const isApple = /Mac|iPhone|iPad/.test(navigator.platform);
    setShortcut(isApple ? "⌘K" : "Ctrl K");
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="glass-bar mx-auto flex h-16 w-full max-w-container items-center justify-between gap-3 px-3 sm:px-5">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-3"
          aria-label="Uttam Bhartiya — home"
        >
          <Monogram className="h-10 w-10 shrink-0" />
          <span className="font-sans text-base font-extrabold tracking-tight sm:text-lg">
            Uttam Bhartiya
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex md:items-center md:gap-2">
          {nav.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[44px] items-center rounded-full border-2 px-4 font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-150",
                  active
                    ? "border-ink bg-yellow text-ink"
                    : "border-transparent text-ink-2 hover:border-ink hover:bg-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("ub:open-palette"))}
            className="neu flex h-11 items-center gap-2 rounded-full px-3.5 text-ink"
          >
            <MagnifyingGlass className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Open quick actions</span>
            <kbd className="hidden font-mono text-[11px] font-bold uppercase tracking-[0.08em] lg:inline">
              {shortcut}
            </kbd>
          </button>
          <ActionLink
            href="/products-pricing"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Start a project
          </ActionLink>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="neu flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <List className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="glass mx-auto mt-3 w-full max-w-container p-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[48px] items-center justify-between rounded-xl border-2 px-4 font-mono text-xs font-bold uppercase tracking-[0.08em]",
                    active
                      ? "border-ink bg-yellow text-ink"
                      : "border-ink/25 bg-white/70 text-ink",
                  )}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              );
            })}
            <ActionLink href="/products-pricing" size="md" className="mt-2 w-full">
              Start a project
            </ActionLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
