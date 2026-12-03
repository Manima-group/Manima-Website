"use client";
import { useState } from "react";
import { EMAIL_RE } from "@/lib/forms";
import { track } from "@/lib/analytics";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) return setState("error"), setMsg("Enter a valid email address.");
    if (!consent) return setState("error"), setMsg("Please confirm you want to receive the newsletter.");
    setState("sending");
    try {
      const r = await fetch("/api/v1/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, consent: true, source: location.pathname }) });
      if (!r.ok) throw new Error();
      setState("done");
      setMsg("Thanks. Please check your inbox to confirm your subscription.");
      track("newsletter_signup", { location: location.pathname });
    } catch {
      setState("error");
      setMsg("Could not subscribe right now. Please try again later.");
    }
  };
  if (state === "done") return <p role="status" className="font-semibold text-ink">{msg}</p>;
  return (
    <form onSubmit={submit} noValidate className="max-w-xl space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="field-input flex-1" />
        <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Subscribing…" : "Subscribe"}</button>
      </div>
      <label className="flex items-start gap-3 text-sm text-body">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-orange-700" />
        Send me the Manima weekly AI newsletter. I can unsubscribe at any time.
      </label>
      <p role="status" aria-live="polite" className="text-sm text-red-700">{state === "error" ? msg : ""}</p>
    </form>
  );
}
