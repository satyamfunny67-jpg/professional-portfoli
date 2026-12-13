import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export type Tone = "white" | "tint" | "blue" | "yellow" | "red" | "green";

const tones: Record<Tone, string> = {
  white: "bg-paper text-ink",
  tint: "bg-tint text-ink",
  blue: "bg-blue text-ink",
  yellow: "bg-yellow text-ink",
  red: "bg-red text-ink",
  green: "bg-green text-ink",
};

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: Tone;
  children: ReactNode;
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  tone = "white",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto w-full max-w-container px-4 sm:px-6"
    >
      <div className={cn("block", tones[tone])}>
        <Reveal className="max-w-3xl">
          <p className="label flex flex-wrap items-center gap-3">
            <span className="inline-flex h-7 items-center rounded-full bg-ink px-3 text-white">
              {index}
            </span>
            {eyebrow}
          </p>
          <h2 id={`${id}-heading`} className="display-lg mt-4">
            {title}
          </h2>
          {lead ? <p className="lead mt-3 max-w-2xl">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
