import { skills } from "../data.js";

export default function Skills() {
  return (
    <div className="skills">
      {skills.map((g) => (
        <section key={g.group}>
          <h3>{g.group}</h3>
          <p>{g.items.join(", ")}</p>
        </section>
      ))}
    </div>
  );
}
