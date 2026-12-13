"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, List, X } from "@phosphor-icons/react";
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

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper">
      <div className="relative mx-auto flex h-16 w-full max-w-container items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex min-h-[44px] items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center bg-ink font-display text-sm font-semibold leading-none text-paper">
            UB
          </span>
          <span className="font-display text-lg font-medium tracking-tight">
            Uttam Bhartiya
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden md:absolute md:left-1/2 md:flex md:-translate-x-1/2 md:items-center md:gap-8"
        >
          {nav.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "label flex min-h-[44px] items-center border-b-2",
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-ink-3 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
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
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            {menuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <List className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-hairline bg-paper md:hidden">
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-container flex-col px-5 py-4 sm:px-8"
          >
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "display-sm flex min-h-[56px] items-center justify-between border-b border-hairline",
                    active ? "text-ink" : "text-ink-2",
                  )}
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              );
            })}
            <ActionLink
              href="/products-pricing"
              size="md"
              className="mt-4 w-full sm:hidden"
            >
              Start a project
            </ActionLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
