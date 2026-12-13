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
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((capability, index) => {
          const Icon = icons[capability.id as keyof typeof icons];
          return (
            <Reveal
              key={capability.id}
              delay={index * 60}
              className="hud-panel flex min-h-[20rem] flex-col p-5"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="hud-label">
                  MOD-{String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-3">
                {capability.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {capability.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-text-3"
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
