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
        "scroll-mt-16 border-t border-hairline px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label text-ink-3">
            <span className="text-ink">{index}</span>
            <span aria-hidden="true"> — </span>
            {eyebrow}
          </p>
          <h2 id={`${id}-heading`} className="display-lg mt-4">
            {title}
          </h2>
          {lead ? (
            <p className="mx-auto mt-4 max-w-2xl text-ink-2">{lead}</p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
