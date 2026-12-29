"use client";
import React, { useState } from "react";

const field = "mt-2 w-full rounded-lg border border-ide-control bg-ide-input px-3 py-2.5 text-base text-ide-strong";
const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState({ status: "idle", text: "" });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (state.status === "sending") return;
    setState({ status: "sending", text: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setForm(EMPTY);
      setState({ status: "sent", text: "Message sent. I'll reply to the email address you gave." });
    } catch {
      setState({ status: "error", text: "Your message wasn't sent. Check your connection and try again, or book a call instead." });
    }
  };

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      <label className="block text-sm font-medium text-ide-strong">Name
        <input className={field} name="name" autoComplete="name" required value={form.name} onChange={change} />
      </label>
      <label className="block text-sm font-medium text-ide-strong">Email
        <input className={field} name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
      </label>
      <label className="block text-sm font-medium text-ide-strong">Subject (optional)
        <input className={field} name="subject" value={form.subject} onChange={change} />
      </label>
      <label className="block text-sm font-medium text-ide-strong">What are you building?
        <textarea className={field} name="message" rows={6} required value={form.message} onChange={change} />
      </label>
      <button type="submit" disabled={state.status === "sending"} className="rounded-full bg-ide-button px-5 py-3 text-sm font-semibold text-ide-onAccent hover:bg-ide-buttonHover disabled:opacity-60">
        Send message
      </button>
      <p role="status" className={state.status === "error" ? "text-ide-coral" : "text-ide-mint"}>{state.text}</p>
    </form>
  );
}
