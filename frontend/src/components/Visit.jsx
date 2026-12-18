import { useState } from "react";

export default function Visit() {
  const [state, setState] = useState({ status: "idle", msg: "" });
  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    setState({ status: "busy", msg: "" });
    try {
      const r = await fetch("/api/appointments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Something went wrong");
      e.target.reset();
      setState({ status: "ok", msg: "Appointment requested. We will confirm on WhatsApp." });
    } catch (err) {
      setState({ status: "err", msg: err.message === "Failed to fetch" ? "Could not reach the server. Start the Flask backend and try again." : err.message });
    }
  }
  return (
    <section id="visit" className="visit">
      <div>
        <h2>Your next favourite look awaits.</h2>
        <p>Visit the boutique for a private fitting, or send us a message.</p>
        <p className="meta">Alaiha Boutique, Rajaji Nagar, Bengaluru<br />Open daily, 10:30 am to 8:30 pm<br />Instagram: @alaihaboutique</p>
      </div>
      <form onSubmit={submit}>
        <input name="name" placeholder="Your name" required />
        <input name="phone" placeholder="Phone number" required inputMode="tel" />
        <input name="date" type="date" required aria-label="Preferred date" />
        <textarea name="message" rows="3" placeholder="What are you looking for?" />
        <input name="website" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
        <button className="btn dark" disabled={state.status === "busy"}>{state.status === "busy" ? "Sending..." : "Book an appointment"}</button>
        {state.msg && <p className={"form-msg " + state.status} role="status">{state.msg}</p>}
      </form>
    </section>
  );
}
