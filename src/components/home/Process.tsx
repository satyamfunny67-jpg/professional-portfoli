import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/data/site";

export function Process() {
  return (
    <Section
      id="process"
      index="03"
      eyebrow="Process"
      title="How a project runs"
      lead="A clear path from the first conversation to the handover — you always know what comes next."
    >
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((item, index) => (
          <li key={item.step}>
            <Reveal delay={index * 60} className="hud-panel flex h-full flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-accent font-mono text-xs font-semibold text-accent">
                  {item.step}
                </span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
                <span className="hud-label">{item.subtitle}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-3">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
