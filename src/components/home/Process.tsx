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
      <ol className="mx-auto mt-10 max-w-5xl border-t border-ink">
        {process.map((item, index) => (
          <li key={item.step} className="border-b border-hairline">
            <Reveal
              delay={index * 60}
              className="grid gap-2 py-5 lg:grid-cols-12 lg:items-baseline lg:gap-6"
            >
              <span aria-hidden="true" className="display-md lg:col-span-1">
                {item.step}
              </span>
              <h3 className="display-sm lg:col-span-4">
                {item.title}
                <span className="label mt-1 block text-ink-3">
                  {item.subtitle}
                </span>
              </h3>
              <p className="text-ink-2 lg:col-span-7">{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
