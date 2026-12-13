import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { projects } from "@/data/site";

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      eyebrow="Selected work"
      title="Three live client sites"
      lead="Real projects in production — an NGO platform, a school portal and a coaching institute. Each one designed and built end to end."
      tone="white"
    >
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 80}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[1.25rem] bg-tint p-3 transition-colors duration-200 hover:bg-ink"
            >
              <div className="overflow-hidden rounded-2xl">
                <ProjectArt art={project.art} className="aspect-[4/3] w-full" />
              </div>
              <div className="p-3 pt-4">
                <p className="label text-ink-3 group-hover:text-white/80">
                  {project.category}
                </p>
                <h3 className="display-sm mt-2 group-hover:text-white">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2 group-hover:text-white/90">
                  {project.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold group-hover:text-white">
                  View live site
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
