"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { projectCategories, projects, type ProjectCategory } from "@/data/site";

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
        className="mt-8 flex flex-wrap gap-3"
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
              className="neu flex min-h-[44px] items-center gap-1.5 rounded-full px-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
            >
              {category.label}
              <span className="tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:gap-8">
        {visible.map((project, index) => (
          <article
            key={project.name}
            className="glass group relative flex flex-col transition-transform duration-150 ease-out hover:-translate-y-1 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-ink"
          >
            <div className="p-3 pb-0 sm:p-4 sm:pb-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-ink bg-paper-2">
                <Image
                  src={project.image}
                  alt={`${project.name} website designed and built by Uttam Bhartiya`}
                  width={960}
                  height={600}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  {project.categoryLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
              <span
                aria-hidden="true"
                className="display text-4xl text-ink/20"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 font-sans text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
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
              <p className="mb-5 mt-2 text-sm leading-relaxed text-ink-2 sm:text-base">
                {project.description}
              </p>
              <span
                aria-hidden="true"
                className="mt-auto inline-flex items-center gap-1.5 border-t-2 border-ink pt-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
              >
                View live site
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
