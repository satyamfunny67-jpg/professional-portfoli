import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type Project } from "@/data/site";
import { cn } from "@/lib/utils";

const coverTones = ["tone-invert", "bg-muted", ""];

function ProjectCover({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "card relative flex aspect-[4/5] flex-col overflow-hidden",
        coverTones[index % coverTones.length],
      )}
    >
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
        <span className="label text-ink-3">{project.domain}</span>
        <span className="h-2.5 w-2.5 rounded-full border border-ink" />
      </div>
      <p className="display-xl m-auto px-4 text-center leading-none">
        {project.initials}
      </p>
      <p className="label border-t border-hairline px-5 py-3.5 text-ink-3">
        {project.category}
      </p>
    </div>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      eyebrow="Selected work"
      title="Three live client sites"
      lead="Real projects in production — an NGO platform, a school portal and a coaching institute. Each one designed and built end to end."
    >
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-3 lg:gap-6">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 80}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mx-auto block w-full max-w-[21rem] lg:max-w-none"
            >
              <ProjectCover project={project} index={index} />
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink pt-3">
                <h3 className="display-sm group-hover:underline group-hover:underline-offset-4">
                  {project.name}
                </h3>
                <span className="label shrink-0 text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {project.description}
              </p>
              <span className="label mt-3 inline-flex items-center gap-2">
                View live site
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
