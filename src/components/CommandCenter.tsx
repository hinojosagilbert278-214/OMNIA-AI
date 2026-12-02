"use client";

import { useState } from "react";

export default function CommandCenter() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "omnia-sim", message }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      setReply(data.reply ?? data.error ?? "Unexpected response.");
    } catch {
      setReply("Request failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card" aria-label="AI Command Center">
      <h2>AI Command Center <span className="badge">Simulation</span></h2>
      <textarea
        value={message}
        maxLength={4000}
        onChange={(e) => setMessage(e.target.value)}
        aria-label="Message"
      />
      <button onClick={send} disabled={busy || message.trim() === ""}>Send</button>
      {reply && <p role="status">{reply}</p>}
    </section>
  );
}
