import { useState } from "react";
import { projects } from "../data.js";

export default function Projects() {
  const [open, setOpen] = useState(0); // first project starts open

  return (
    <ol className="projects">
      {projects.map((p, i) => {
        const isOpen = open === i;
        return (
          <li key={p.title} className={isOpen ? "project is-open" : "project"}>
            <button
              className="project-head"
              aria-expanded={isOpen}
              aria-controls={`proj-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="project-title">{p.title}</span>
              <span className="project-meta">{p.stack} · {p.year}</span>
              <span className="project-summary">{p.summary}</span>
            </button>
            <div className="project-body" id={`proj-${i}`}>
              <div>
                <dl>
                  <dt>Problem</dt><dd>{p.problem}</dd>
                  <dt>What I built</dt><dd>{p.did}</dd>
                  <dt>Result</dt><dd>{p.result}</dd>
                </dl>
                <p className="project-links">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
