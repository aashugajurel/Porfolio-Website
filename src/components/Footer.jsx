import { profile } from "../data.js";
import Status from "./Status.jsx";
import ContactDialog from "./ContactDialog.jsx";
import { Socials } from "./Icons.jsx";

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function Footer() {
  return (
    <footer>
      <section id="about" className="about">
        <div className="photo" role="img" aria-label="Photo ">
          <img src="/ugly.png" alt="Photo" />
        </div>
        <div>
          <h2>What I’m up to</h2>
          <p>{profile.about}</p>
          <p className="muted">{profile.location}</p>
        </div>
      </section>
      <section id="contact" className="contact">
        <h2>Contact me</h2>
        <Status />
        <Socials />

        <div className="contact-actions">
          <ContactDialog />

          <a className="btn btn-ghost" href={profile.resume} download>
            Download resume
          </a>
        </div>
      </section>

      <p className="legal">
        © {new Date().getFullYear()} {profile.name} · Last updated :{" "}
        {fmt(profile.updated)}
      </p>
    </footer>
  );
}
