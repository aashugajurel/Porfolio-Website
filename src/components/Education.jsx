import { education } from "../data.js";

export default function Education() {
  return (
    <ol className="timeline">
      {education.map((e) => (
        <li key={e.what}>
          <span className="when">{e.when}</span>
          <div>
            <h3>{e.what}</h3>
            <p className="where-small">{e.where}</p>
            {e.note && <p>{e.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
