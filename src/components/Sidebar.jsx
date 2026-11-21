import { useEffect, useState } from "react";
import { profile } from "../data.js";

const NAV = [
  ["work", "Projects"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export default function Sidebar() {
  const [active, setActive] = useState("work");

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  return (
    <header className="side">
      <h1 className="name">{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <p className="where">{profile.location}</p>
      <nav aria-label="Sections">
        <ul>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
