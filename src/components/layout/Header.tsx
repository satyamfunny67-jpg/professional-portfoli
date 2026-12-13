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
    <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-paper">
      <div className="mx-auto flex h-16 w-full max-w-container items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-[44px] items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue font-display text-sm font-extrabold text-ink">
            UB
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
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
                  "flex min-h-[44px] items-center rounded-full px-4 font-display text-sm font-bold transition-colors duration-200",
                  active ? "bg-ink text-white" : "text-ink hover:bg-tint",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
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
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-tint md:hidden"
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
        <div id="mobile-nav" className="border-t-2 border-ink/10 bg-paper md:hidden">
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-container flex-col gap-2 px-4 py-4 sm:px-6"
          >
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "display-sm flex min-h-[52px] items-center justify-between rounded-2xl px-4",
                    active ? "bg-ink text-white" : "bg-tint text-ink",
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
              className="mt-1 w-full sm:hidden"
            >
              Start a project
            </ActionLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
