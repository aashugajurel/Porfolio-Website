import { useEffect, useRef, useState } from "react";
import { profile } from "../data.js";
import Status from "./Status.jsx";
import { Socials } from "./Icons.jsx";

const LINKS = [
  ["top", "Home"],
  ["work", "Projects"],
  ["notes", "Notes"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const btn = useRef(null);
  const lastY = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Hide navbar on scroll down, show on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (open || y < 80) setHidden(false);
      else if (y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Esc closes the menu; page scroll is locked while it is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <>
      <div className={hidden ? "bar is-hidden" : "bar"}>
        <a className="brand" href="#top" onClick={() => setOpen(false)}>{profile.name}</a>

        <div className="bar-right">
          <nav className="nav-desk" aria-label="Desktop navigation">
            <ul>
              {LINKS.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            ref={btn}
            className={open ? "burger is-x" : "burger"}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={open ? "scrim is-open" : "scrim"} onClick={() => setOpen(false)} />
      <nav id="menu" className={open ? "menu is-open" : "menu"} aria-label="Mobile menu">
        <ul>
          {LINKS.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="menu-foot">
          <Status />
          <Socials />
          <div className="menu-actions">
            <a className="btn" tabIndex={open ? 0 : -1} href="#contact" onClick={() => setOpen(false)}>Contact me</a>
            <a className="btn btn-ghost" tabIndex={open ? 0 : -1} href={profile.resume} download>Download resume</a>
          </div>
        </div>
      </nav>
    </>
  );
}