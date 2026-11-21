import { useState } from "react";

// Shared by Projects and Notes. items: [{ title, meta, summary, rows: [[label, text]], links }]
export default function Accordion({ items, prefix, numbered }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="rows">
      {items.map((it, i) => {
        const isOpen = open === i;
        const n = String(i + 1).padStart(2, "0");
        return (
          <li key={it.title} className={isOpen ? "row is-open" : "row"}>
            {numbered && <span className="num" aria-hidden="true">{n}</span>}
            <div className="row-main">
              <button className="row-head" aria-expanded={isOpen} aria-controls={`${prefix}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="row-title">{it.title}</span>
                <span className="row-meta">{it.meta}</span>
                <span className="row-sum">{it.summary}</span>
              </button>
              <div className="row-body" id={`${prefix}-${i}`}>
                <div>
                  <dl>{it.rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
                  {it.links?.length > 0 && (
                    <p className="row-links">
                      {it.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
