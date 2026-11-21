import { useRef, useState } from "react";
import { profile } from "../data.js";

// Button + popup form. Messages are emailed to you through Web3Forms (free).
export default function ContactDialog() {
  const dlg = useRef(null);
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  const open = () => { setState("idle"); dlg.current.showModal(); };
  const close = () => dlg.current.close();

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio message (${f.get("topic")}) from ${f.get("name")}`,
          from_name: "Portfolio website",
          name: f.get("name"), email: f.get("email"),
          topic: f.get("topic"), message: f.get("message"), botcheck: f.get("botcheck"),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error("failed");
      e.target.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <button className="btn" onClick={open}>Send a message</button>
      <dialog ref={dlg} aria-labelledby="dlg-title" onClick={(e) => e.target === dlg.current && close()}>
        <div className="dlg">
          <button className="dlg-x" onClick={close} aria-label="Close">×</button>
          <h2 id="dlg-title">Send me a message</h2>
          <p className="muted">I usually reply within a few days.</p>
          <form onSubmit={submit}>
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
            <label>What is this about?
              <select name="topic">
                <option>Internship</option><option>Job opportunity</option>
                <option>Collaboration</option><option>Just saying hi</option>
              </select>
            </label>
            <label>Message<textarea name="message" required minLength={10} /></label>
            <input className="hp" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
            {state === "sent" && <p className="form-msg">Thanks. Your message is on its way.</p>}
            {state === "error" && <p className="form-msg err">Could not send. Please email me directly at {profile.email}.</p>}
          </form>
        </div>
      </dialog>
    </>
  );
}