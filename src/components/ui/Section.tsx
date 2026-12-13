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
      className={cn(
        "scroll-mt-16 border-t border-line px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-container">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="hud-label text-accent">{index}</span>
            <span className="hud-label">{eyebrow}</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              id={`${id}-heading`}
              className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.025em] lg:col-span-8"
            >
              {title}
            </h2>
            {lead ? (
              <p className="text-text-3 lg:col-span-4">{lead}</p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
