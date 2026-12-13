'use client';

import { useState } from 'react';
import type { Project } from '../lib/projects';

const FIRST = 3;

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(false);
  const visible = open ? projects : projects.slice(0, FIRST);

  return (
    <>
      <div className={`work-grid ${open ? 'is-open' : ''}`} id="work-grid">
        {visible.map((p, i) => (
          <article className={`case ${open && i === 0 ? 'case-lead' : ''}`} key={p.n}>
            <a className="case-media" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.client} live website`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.alt} loading="lazy" decoding="async" />
            </a>
            <div className="case-body">
              <div className="case-top">
                <span className="mono case-num">{p.n}</span>
                <span className="mono case-cat">{p.category}</span>
              </div>
              <h3>{p.client}</h3>
              <p>{p.summary}</p>
              <a className="case-link" href={p.url} target="_blank" rel="noopener noreferrer">
                View live website <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      {projects.length > FIRST && (
        <div className="more-row">
          <button
            type="button"
            className="v2-btn v2-btn-ghost"
            aria-expanded={open}
            aria-controls="work-grid"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Show less' : `See all ${projects.length} projects`}
            <span aria-hidden="true">{open ? '↑' : '↓'}</span>
          </button>
        </div>
      )}
    </>
  );
}
