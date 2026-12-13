import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/data/site";
import { cn } from "@/lib/utils";

const tones = ["bg-yellow", "bg-red", "bg-green", "bg-orange"];

export function Process() {
  return (
    <Section
      id="process"
      index="03"
      eyebrow="Process"
      title="How a project runs"
      lead="A clear path from the first conversation to the handover — you always know what comes next."
      tone="blue"
    >
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((item, index) => (
          <Reveal
            key={item.step}
            delay={index * 60}
            className="flex min-h-[18rem] flex-col rounded-[1.25rem] bg-white p-6"
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-extrabold text-ink",
                tones[index % tones.length],
              )}
            >
              {item.step}
            </span>
            <h3 className="display-sm mt-5">{item.title}</h3>
            <p className="label mt-1 text-ink-3">{item.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
