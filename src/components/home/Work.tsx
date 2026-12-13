import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/site";

function ProjectSchematic({
  index,
  initials,
}: {
  index: number;
  initials: string;
}) {
  const size = initials.length > 2 ? 34 : 44;
  const x = index === 0 ? 245 : index === 1 ? 160 : 55;
  const y = index === 1 ? 164 : 138;

  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        width="319"
        height="239"
        className="fill-bg stroke-line"
      />
      <line x1="0" y1="28" x2="320" y2="28" className="stroke-line" />
      <rect x="12" y="10" width="8" height="8" className="fill-none stroke-accent" />
      <rect x="26" y="10" width="8" height="8" className="fill-none stroke-line-strong" />
      <rect x="40" y="10" width="8" height="8" className="fill-none stroke-line-strong" />
      <text
        x="308"
        y="18"
        textAnchor="end"
        className="fill-text-3 font-mono text-[9px] uppercase tracking-[0.12em]"
      >
        FIG. 0{index + 1}
      </text>

      {index === 0 ? (
        <g className="fill-none stroke-line-strong">
          <rect x="20" y="48" width="150" height="14" />
          <rect x="20" y="70" width="110" height="14" />
          <rect x="20" y="100" width="130" height="6" />
          <rect x="20" y="114" width="100" height="6" />
          <rect x="20" y="128" width="120" height="6" />
          <rect x="20" y="176" width="70" height="22" className="stroke-accent" />
          <rect x="190" y="48" width="110" height="150" />
        </g>
      ) : null}

      {index === 1 ? (
        <g className="fill-none stroke-line-strong">
          <rect x="20" y="48" width="280" height="14" />
          <rect x="20" y="70" width="200" height="14" />
          <rect x="20" y="104" width="84" height="94" />
          <rect x="118" y="104" width="84" height="94" />
          <rect x="216" y="104" width="84" height="94" />
        </g>
      ) : null}

      {index === 2 ? (
        <g className="fill-none stroke-line-strong">
          <rect x="20" y="48" width="70" height="150" />
          <rect x="104" y="48" width="196" height="22" />
          <rect x="104" y="80" width="196" height="22" />
          <rect x="104" y="112" width="196" height="22" />
          <rect x="104" y="144" width="196" height="22" />
          <rect x="104" y="176" width="90" height="22" className="stroke-accent" />
        </g>
      ) : null}

      <text
        x={x}
        y={y}
        textAnchor="middle"
        fontSize={size}
        className="fill-accent font-display font-bold"
      >
        {initials}
      </text>
    </svg>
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
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 80}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hud-panel group flex h-full flex-col"
            >
              <div className="aspect-[4/3] border-b border-line">
                <ProjectSchematic index={index} initials={project.initials} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="hud-label">CASE-0{index + 1}</span>
                  <span className="hud-label">{project.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight transition-colors duration-150 group-hover:text-accent">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-3">
                  {project.description}
                </p>
                <span className="hud-label mt-auto inline-flex items-center gap-2 pt-5 text-accent">
                  View live site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
