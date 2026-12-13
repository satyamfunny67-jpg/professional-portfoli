import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-16 border-t border-line py-16 sm:py-24", className)}
    >
      <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle">
              <span className="text-accent-text">{index}</span>
              <span aria-hidden="true"> / </span>
              {eyebrow}
            </p>
            <h2
              id={`${id}-heading`}
              className="mt-3 text-[clamp(1.875rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em]"
            >
              {title}
            </h2>
          </div>
          {lead ? (
            <p className="max-w-xl text-base text-ink-muted sm:text-lg lg:col-span-5">
              {lead}
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
