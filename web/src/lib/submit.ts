import { getAttribution, track } from "./analytics";

export type SubmitResult = { ok: true; reference: string; duplicate?: boolean } | { ok: false; error: string; fieldErrors?: Record<string, string> };

export function newIdempotencyKey() {
  return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Posts a lead to the backend. Success is reported only after the server confirms a durable save. */
export async function submitLead(formType: string, data: Record<string, unknown>, files: File[], idempotencyKey: string): Promise<SubmitResult> {
  const fd = new FormData();
  const attribution = getAttribution();
  fd.append(
    "payload",
    JSON.stringify({ form_type: formType, ...data, page_url: window.location.pathname, attribution }),
  );
  files.forEach((f) => fd.append("files", f));
  try {
    const res = await fetch("/api/v1/leads", { method: "POST", body: fd, headers: { "Idempotency-Key": idempotencyKey } });
    const body = await res.json().catch(() => ({}));
    if (res.ok && body.reference) {
      const event = formType === "consultation" ? "book_consultation" : formType === "demo" ? "request_demo" : formType === "training" ? "training_enquiry" : "generate_lead";
      track(event, { form_type: formType, service: String(data.service_interest || "") });
      if (event !== "generate_lead") track("generate_lead", { form_type: formType });
      return { ok: true, reference: body.reference, duplicate: body.duplicate };
    }
    if (res.status === 422 && body.field_errors) return { ok: false, error: "Please correct the highlighted fields.", fieldErrors: body.field_errors };
    if (res.status === 429) return { ok: false, error: "Too many submissions from this connection. Please wait a few minutes, or contact us by phone or WhatsApp." };
    return { ok: false, error: body.detail && typeof body.detail === "string" ? body.detail : "We could not save your enquiry. Please try again, or email business@manima.co.in." };
  } catch {
    return { ok: false, error: "Network error. Your enquiry was not sent. Please check your connection and try again." };
  }
}
