import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/data/site";
import { cn } from "@/lib/utils";

const dots = ["bg-red", "bg-yellow", "bg-blue", "bg-pink"];

export function Process() {
  return (
    <Section
      id="process"
      index="03"
      eyebrow="Process"
      title="How a project runs"
      lead="A clear path from the first conversation to the handover — you always know what comes next."
    >
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((item, index) => (
          <li key={item.step}>
            <Reveal delay={index * 60} className="glass flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <span
                  aria-hidden="true"
                  className="display outline-type text-7xl"
                >
                  {item.step}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 rounded-full border-2 border-ink",
                    dots[index % dots.length],
                  )}
                />
              </div>
              <h3 className="mt-6 font-sans text-2xl font-extrabold tracking-tight">
                {item.title}
              </h3>
              <p className="label mt-1 text-ink-3">{item.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
