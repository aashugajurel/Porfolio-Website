import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Skeleton from "./components/Skeleton.jsx";
import Status from "./components/Status.jsx";
import Accordion from "./components/Accordion.jsx";
import Footer from "./components/Footer.jsx";
import { profile, projects, notes, education, skills } from "./data.js";

const projectItems = projects.map((p) => ({
  title: p.title,
  meta: p.meta,
  summary: p.summary,
  rows: [
    ["Problem", p.problem],
    ["What I built", p.built],
    ["Result", p.result],
  ],
  links: p.links,
}));

const noteItems = notes.map((n) => ({
  title: n.title,
  meta: n.meta,
  summary: n.summary,
  rows: [
    ["Problem", n.problem],
    ["Cause", n.cause],
    ["Fix", n.fix],
  ],
  links: n.links,
}));

export default function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Navbar />
      {loading ? (
        <Skeleton />
      ) : (
        <>
          <main id="top">
            <section className="hero">
              <Status />
              <h1><mark>{profile.statement}</mark></h1>
              <aside className="intro">
                <p>{profile.intro}</p>
                <h2>Currently learning</h2>
                <ul>{profile.learning.map((l) => <li key={l}>{l}</li>)}</ul>
              </aside>
            </section>

            <section id="work" className="block shift-a">
              <h2>Projects</h2>
              <Accordion items={projectItems} prefix="proj" numbered />
            </section>

            <section id="notes" className="block shift-b">
              <h2>Notes</h2>
              <p className="lead">Programming problems I hit, and how I solved them.</p>
              <Accordion items={noteItems} prefix="note" />
            </section>

            <div className="split">
              <section id="education">
                <h2>Education</h2>
                <ol className="timeline">
                  {education.map((e) => (
                    <li key={e.what}>
                      <span>{e.when}</span>
                      <div><h3>{e.what}</h3><p>{e.where}</p></div>
                    </li>
                  ))}
                </ol>
              </section>
              <section id="skills">
                <h2>Skills</h2>
                {skills.map((g) => (
                  <div className="skill" key={g.group}>
                    <h3>{g.group}</h3>
                    <p>{g.items.join(", ")}</p>
                  </div>
                ))}
              </section>
            </div>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}