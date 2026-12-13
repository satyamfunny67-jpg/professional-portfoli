"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { ActionLink } from "@/components/ui/ActionLink";
import { Logo } from "@/components/ui/Logo";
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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-container items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex min-h-[44px] items-center gap-3">
          <Logo className="h-9 w-9 shrink-0" />
          <span className="font-display text-base font-bold uppercase tracking-[0.06em]">
            Uttam Bhartiya
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex md:items-center md:gap-8">
          {nav.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "hud-label flex min-h-[44px] items-center border-b-2",
                  active
                    ? "border-accent text-accent"
                    : "border-transparent hover:text-text",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hud-label hidden items-center gap-2 lg:flex">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
            Online
          </span>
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
        <div id="mobile-nav" className="border-t border-line bg-bg md:hidden">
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
                    "flex min-h-[56px] items-center justify-between border-b border-line font-display text-lg font-semibold",
                    active ? "text-accent" : "text-text",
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
