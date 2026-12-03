// Consent-aware event helper. Events go to the GTM/GA4 dataLayer only; never include personal data.
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const PII_KEYS = /email|phone|name|message|requirement|company/i;

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const clean: Params = {};
  for (const [k, v] of Object.entries(params)) if (!PII_KEYS.test(k)) clean[k] = v;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...clean });
  if (process.env.NODE_ENV !== "production") console.debug("[track]", event, clean);
}

// First-touch / last-touch attribution kept in sessionStorage+localStorage (no personal data).
const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export type Attribution = Partial<Record<(typeof ATTR_KEYS)[number] | "referrer" | "landing_page", string>>;

function classify(a: Attribution): string {
  const s = (a.utm_source || "").toLowerCase();
  const ref = (a.referrer || "").toLowerCase();
  if (a.gclid || (s === "google" && /cpc|ppc|paid/.test(a.utm_medium || ""))) return "google_ads";
  if (s) return s;
  if (ref.includes("google.")) return "google_organic";
  if (ref.includes("linkedin.")) return "linkedin";
  if (ref.includes("instagram.")) return "instagram";
  if (ref.includes("facebook.")) return "facebook";
  if (ref.includes("youtube.")) return "youtube";
  if (ref.includes("wa.me") || ref.includes("whatsapp")) return "whatsapp";
  if (ref) return "referral";
  return "direct";
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    const current: Attribution = { landing_page: url.pathname };
    ATTR_KEYS.forEach((k) => {
      const v = url.searchParams.get(k);
      if (v) current[k] = v.slice(0, 200);
    });
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) current.referrer = document.referrer.slice(0, 300);
    const hasSignal = Object.keys(current).length > 1;
    if (!localStorage.getItem("manima_first_touch")) {
      localStorage.setItem("manima_first_touch", JSON.stringify({ ...current, channel: classify(current), at: new Date().toISOString() }));
    }
    if (hasSignal || !sessionStorage.getItem("manima_last_touch")) {
      sessionStorage.setItem("manima_last_touch", JSON.stringify({ ...current, channel: classify(current), at: new Date().toISOString() }));
    }
  } catch {
    /* storage may be blocked */
  }
}

export function getAttribution() {
  try {
    return {
      first_touch: JSON.parse(localStorage.getItem("manima_first_touch") || "null"),
      last_touch: JSON.parse(sessionStorage.getItem("manima_last_touch") || "null"),
    };
  } catch {
    return { first_touch: null, last_touch: null };
  }
}
