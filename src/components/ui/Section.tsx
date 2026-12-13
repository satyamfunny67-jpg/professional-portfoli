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
      className={cn("scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8", className)}
    >
      <div className="mx-auto w-full max-w-container">
        <Reveal>
          <p className="flex flex-wrap items-center gap-3">
            <span className="sticker bg-yellow">{index}</span>
            <span className="label text-ink-3">{eyebrow}</span>
          </p>
          <h2
            id={`${id}-heading`}
            className="display mt-5 text-[clamp(2.5rem,8vw,7rem)]"
          >
            {title}
          </h2>
          {lead ? (
            <p className="glass-soft mt-6 max-w-xl p-5 text-base leading-relaxed text-ink-2 sm:text-lg lg:ml-auto">
              {lead}
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
