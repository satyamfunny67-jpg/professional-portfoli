import Link from "next/link";
import type { ReactNode } from "react";
import { cn, isHttpHref } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors duration-150 ease-out";

const variants: Record<Variant, string> = {
  primary:
    "border border-accent bg-accent text-accent-ink hover:border-accent-hover hover:bg-accent-hover",
  secondary:
    "border border-line-strong text-ink hover:border-accent hover:text-accent-text",
  ghost: "border border-transparent text-ink-muted hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "min-h-[44px] px-4",
  md: "min-h-[48px] px-6",
  lg: "min-h-[56px] px-7",
};

export function actionClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  ariaLabel?: string;
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: ActionLinkProps) {
  const classes = actionClasses(variant, size, className);
  const internal = href.startsWith("/") || href.startsWith("#");

  if (internal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  const external = isHttpHref(href);
  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
