// Privacy-first consent state. No personal data is stored here: only a random consent ID,
// chosen categories, timestamp and policy version. See COOKIE_CONSENT_SPECIFICATION.md.
export const CONSENT_POLICY_VERSION = "2026-12-01";
export const CONSENT_COOKIE = "manima_consent";
const MAX_AGE_DAYS = 180;

export type ConsentCategories = { essential: true; functional: boolean; analytics: boolean; marketing: boolean };
export type ConsentState = {
  id: string;
  categories: ConsentCategories;
  version: string;
  timestamp: string;
  withdrawn?: boolean;
};

export const DEFAULT_CATEGORIES: ConsentCategories = { essential: true, functional: false, analytics: false, marketing: false };

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw.split("=").slice(1).join("="))) as ConsentState;
    if (parsed.version !== CONSENT_POLICY_VERSION) return null; // re-ask after a policy change
    return parsed;
  } catch {
    return null;
  }
}

export function writeConsent(categories: Omit<ConsentCategories, "essential">, withdrawn = false): ConsentState {
  const existing = readConsent();
  const state: ConsentState = {
    id: existing?.id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    categories: { essential: true, ...categories },
    version: CONSENT_POLICY_VERSION,
    timestamp: new Date().toISOString(),
    withdrawn,
  };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; Max-Age=${MAX_AGE_DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
  // Record pseudonymous consent server-side (best effort; never blocks the UI).
  fetch("/api/v1/consent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      consent_id: state.id,
      functional: state.categories.functional,
      analytics: state.categories.analytics,
      marketing: state.categories.marketing,
      policy_version: state.version,
      withdrawn,
    }),
    keepalive: true,
  }).catch(() => {});
  window.dispatchEvent(new CustomEvent("manima:consent", { detail: state }));
  return state;
}
