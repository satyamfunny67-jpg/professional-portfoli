import {
  Code,
  Database,
  DeviceMobile,
  Robot,
} from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { capabilities } from "@/data/site";

const icons = {
  web: Code,
  mobile: DeviceMobile,
  ai: Robot,
  systems: Database,
} as const;

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      index="01"
      eyebrow="Capabilities"
      title="What I build"
      lead="Design and engineering under one roof — from the first wireframe to the deployed product."
    >
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((capability, index) => {
          const Icon = icons[capability.id as keyof typeof icons];
          return (
            <Reveal
              key={capability.id}
              delay={index * 60}
              className="glass relative flex h-full flex-col p-6 transition-transform duration-150 ease-out hover:-translate-y-1"
            >
              <span
                aria-hidden="true"
                className="display outline-type absolute right-5 top-5 text-6xl"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="neu flex h-14 w-14 items-center justify-center rounded-2xl">
                <Icon className="h-7 w-7 text-ink" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-sans text-2xl font-extrabold leading-tight tracking-tight">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                {capability.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {capability.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/30 bg-white/75 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink-2"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
