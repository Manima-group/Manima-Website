import { getAttribution, track } from "./analytics";
import { site } from "@/content/site";

export type SubmitResult = { ok: true } | { ok: false; error: string };

/** Web3Forms access key. It is designed to be public (it only allows sending to the inbox it was created for). */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const ENDPOINT = "https://api.web3forms.com/submit";

export const FORM_TITLES: Record<string, string> = {
  quick: "Quick enquiry",
  requirements: "Project requirements",
  quote: "Quotation request",
  ai_project: "AI project enquiry",
  chatbot: "Chatbot enquiry",
  digital_twin: "Digital Twin enquiry",
  consultation: "Consultation request",
  demo: "Product demo request",
  training: "Training enquiry",
  newsletter: "Newsletter signup",
};

export const formsConfigured = Boolean(ACCESS_KEY);

const fallback = `Please email ${site.email}, call ${site.phone} or message us on WhatsApp instead.`;

/**
 * Sends an enquiry to the company inbox through Web3Forms (no backend of our own).
 * `fields` maps a human-readable label to the value, so the email is easy to read.
 * Success is reported only after Web3Forms confirms it accepted the message.
 */
export async function submitLead(formType: string, fields: Record<string, string>, meta: { email?: string; name?: string; botcheck?: string }): Promise<SubmitResult> {
  if (!ACCESS_KEY) return { ok: false, error: `Online forms are not switched on yet. ${fallback}` };
  const attribution = getAttribution();
  const title = FORM_TITLES[formType] || "Website enquiry";
  const body: Record<string, unknown> = {
    access_key: ACCESS_KEY,
    subject: `${title}${meta.name ? ` from ${meta.name}` : ""} — manima.co.in`,
    from_name: "Manima website",
    ...(meta.email ? { email: meta.email } : {}),
    botcheck: meta.botcheck || "",
    "Form": title,
    ...fields,
    "Page": typeof window !== "undefined" ? window.location.pathname : "",
    ...(attribution ? { "Source": JSON.stringify(attribution) } : {}),
  };
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean };
    if (res.ok && json.success) {
      const event = formType === "consultation" ? "book_consultation" : formType === "demo" ? "request_demo" : formType === "training" ? "training_enquiry" : formType === "newsletter" ? "newsletter_signup" : "generate_lead";
      track(event, { form_type: formType });
      if (event !== "generate_lead" && event !== "newsletter_signup") track("generate_lead", { form_type: formType });
      return { ok: true };
    }
    if (res.status === 429) return { ok: false, error: `Too many submissions from this connection. ${fallback}` };
    return { ok: false, error: `We could not send your enquiry. ${fallback}` };
  } catch {
    return { ok: false, error: `Network error. Your enquiry was not sent. Please check your connection and try again, or ${fallback.charAt(0).toLowerCase()}${fallback.slice(1)}` };
  }
}
