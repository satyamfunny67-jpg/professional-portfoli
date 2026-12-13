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
      <ol className="mt-10 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {process.map((item, index) => (
          <li key={item.step}>
            <Reveal delay={index * 60} className="flex h-full flex-col border-b border-r border-line bg-bg p-6">
              <span
                aria-hidden="true"
                className="font-display text-5xl font-extrabold leading-none tracking-tight text-accent-text"
              >
                {item.step}
              </span>
              <h3 className="mt-8 font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                {item.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
