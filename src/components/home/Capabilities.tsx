import {
  Code,
  Database,
  DeviceMobile,
  Robot,
} from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { capabilities } from "@/data/site";
import { cn } from "@/lib/utils";

const icons = {
  web: Code,
  mobile: DeviceMobile,
  ai: Robot,
  systems: Database,
} as const;

const tones = ["bg-blue", "bg-red", "bg-green", "bg-orange"];

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      index="01"
      eyebrow="Capabilities"
      title="What I build"
      lead="Design and engineering under one roof — from the first wireframe to the deployed product."
      tone="yellow"
    >
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((capability, index) => {
          const Icon = icons[capability.id as keyof typeof icons];
          return (
            <Reveal
              key={capability.id}
              delay={index * 60}
              className="flex min-h-[22rem] flex-col rounded-[1.25rem] bg-white p-6"
            >
              <span
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-2xl",
                  tones[index % tones.length],
                )}
              >
                <Icon
                  className="h-7 w-7 text-ink"
                  weight="duotone"
                  aria-hidden="true"
                />
              </span>
              <h3 className="display-sm mt-5">{capability.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {capability.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {capability.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-tint px-3 py-1 font-display text-xs font-bold text-ink"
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
