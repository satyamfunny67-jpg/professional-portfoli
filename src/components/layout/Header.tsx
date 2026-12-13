"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { Monogram } from "@/components/ui/Monogram";
import { ActionLink } from "@/components/ui/ActionLink";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-container items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-3"
          aria-label="Uttam Bhartiya — home"
        >
          <Monogram className="h-9 w-9 shrink-0" />
          <span className="font-display text-base font-bold tracking-tight">
            Uttam Bhartiya
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex md:items-center md:gap-1">
          {nav.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-[44px] items-center px-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150",
                  active ? "text-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1.5 h-[2px] bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("ub:open-palette"))}
            className="flex h-11 items-center gap-2 border border-line px-3 text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
          >
            <MagnifyingGlass className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Open quick actions</span>
            <kbd className="hidden font-mono text-[11px] uppercase tracking-[0.08em] lg:inline">
              {shortcut}
            </kbd>
          </button>
          <ThemeToggle />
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
            className="flex h-11 w-11 items-center justify-center border border-line text-ink md:hidden"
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
        <div id="mobile-nav" className="border-t border-line bg-bg md:hidden">
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-container flex-col px-4 py-4 sm:px-6"
          >
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[48px] items-center justify-between border-b border-line font-mono text-xs uppercase tracking-[0.08em]",
                    active ? "text-accent-text" : "text-ink",
                  )}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              );
            })}
            <ActionLink href="/products-pricing" size="md" className="mt-4 w-full">
              Start a project
            </ActionLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
