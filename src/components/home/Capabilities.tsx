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
      <div className="mt-10 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((capability, index) => {
          const Icon = icons[capability.id as keyof typeof icons];
          return (
            <Reveal
              key={capability.id}
              delay={index * 60}
              className="flex h-full flex-col border-b border-r border-line bg-bg p-6 transition-colors duration-200 hover:bg-surface"
            >
              <Icon
                className="h-7 w-7 text-accent-text"
                aria-hidden="true"
              />
              <h3 className="mt-6 font-display text-xl font-bold tracking-tight">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {capability.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 border-t border-line pt-4">
                {capability.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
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
