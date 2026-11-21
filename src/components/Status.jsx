import { profile } from "../data.js";

const STATES = {
  available: ["is-available", "Open to internships and collaborations"],
  busy: ["is-busy", "Working elsewhere, replies may be slow"],
  away: ["is-away", "Not available right now"],
};

export default function Status() {
  const [cls, text] = STATES[profile.status] || STATES.away;
  return <p className={`status ${cls}`}><i aria-hidden="true" />{text}</p>;
}