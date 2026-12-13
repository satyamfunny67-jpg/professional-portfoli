"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { projectCategories, projects, type ProjectCategory } from "@/data/site";
import { cn } from "@/lib/utils";

export function ProjectGrid() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");
  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by industry"
        className="mt-8 flex flex-wrap gap-2"
      >
        {projectCategories.map((category) => {
          const selected = active === category.id;
          const count =
            category.id === "all"
              ? projects.length
              : projects.filter((project) => project.category === category.id)
                  .length;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category.id)}
              className={cn(
                "min-h-[44px] border px-4 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150",
                selected
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-line text-ink-muted hover:border-line-strong hover:text-ink",
              )}
            >
              {category.label}
              <span className="ml-1.5 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <div className="mt-8 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <article
            key={project.name}
            className="group relative flex flex-col border-b border-r border-line bg-bg transition-colors duration-200 hover:bg-surface focus-within:outline focus-within:outline-[3px] focus-within:-outline-offset-[3px] focus-within:outline-accent"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
              <Image
                src={project.image}
                alt={`${project.name} website designed and built by Uttam Bhartiya`}
                width={960}
                height={600}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                {project.categoryLabel}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold tracking-tight">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {project.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-ink-muted">
                {project.description}
              </p>
              <span
                aria-hidden="true"
                className="mt-auto inline-flex items-center gap-1.5 border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-text"
              >
                View live site
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
