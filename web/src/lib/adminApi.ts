"use client";
// Admin API client. Session is an HttpOnly cookie; mutations carry the CSRF token returned by /auth/me.
let csrf = "";

export type Me = { id: number; email: string; name: string; role: string; permissions: string[]; csrf_token: string };

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (init.method && init.method !== "GET") headers.set("X-CSRF-Token", csrf);
  const res = await fetch(`/api/v1/admin${path}`, { ...init, headers, credentials: "same-origin", cache: "no-store" });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, typeof body.detail === "string" ? body.detail : `Request failed (${res.status})`);
  }
  return res.json();
}

export async function loadMe(): Promise<Me | null> {
  try {
    const me = await api<Me>("/auth/me");
    csrf = me.csrf_token;
    return me;
  } catch {
    return null;
  }
}

export async function login(email: string, password: string): Promise<Me> {
  const me = await api<Me>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  csrf = me.csrf_token;
  return me;
}

export const STAGES = [
  "New", "Contacted", "Qualified", "Meeting Scheduled", "Requirement Analysis", "Proposal Preparation",
  "Quotation Sent", "Negotiation", "Won", "Client Onboarded", "Lost", "Unqualified", "Follow-up Required",
];

export const FORM_LABELS: Record<string, string> = {
  quick: "Quick enquiry", requirements: "Requirements", quote: "Quotation", ai_project: "AI project", chatbot: "Chatbot",
  digital_twin: "Digital Twin", consultation: "Consultation", demo: "Demo request", training: "Training",
};

export type LeadRow = {
  id: number; reference: string; form_type: string; name: string; email: string | null; phone: string | null; company: string | null;
  service_interest: string | null; product_interest: string | null; industry: string | null; stage: string; lead_score: number;
  source_channel: string | null; budget: string | null; timeline: string | null; assigned_to: { id: number; name: string } | null;
  follow_up_at: string | null; expected_value: number | null; won_value: number | null; crm_sync_status: string; created_at: string;
};

export const fmtDate = (s: string | null) => (s ? new Date(s).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "");
