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
      <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((capability, index) => {
          const Icon = icons[capability.id as keyof typeof icons];
          return (
            <Reveal
              key={capability.id}
              delay={index * 60}
              className="card mx-auto flex min-h-[20rem] w-full max-w-[19rem] flex-col p-5 sm:p-6"
            >
              <div className="flex items-start justify-between">
                <span className="label text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="display-sm mt-6">{capability.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {capability.description}
              </p>
              <ul className="label mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-4 text-ink-3">
                {capability.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
