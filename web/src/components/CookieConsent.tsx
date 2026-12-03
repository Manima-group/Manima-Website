"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DEFAULT_CATEGORIES, readConsent, writeConsent } from "@/lib/consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState({ functional: false, analytics: false, marketing: false });

  useEffect(() => {
    if (!readConsent()) setVisible(true);
    const reopen = () => {
      const c = readConsent();
      setPrefs({
        functional: c?.categories.functional ?? false,
        analytics: c?.categories.analytics ?? false,
        marketing: c?.categories.marketing ?? false,
      });
      setCustom(true);
      setVisible(true);
    };
    window.addEventListener("manima:open-consent", reopen);
    return () => window.removeEventListener("manima:open-consent", reopen);
  }, []);

  // Lets other fixed elements (quick-contact bar) step aside while the banner is open.
  useEffect(() => {
    document.documentElement.dataset.consentOpen = String(visible);
  }, [visible]);

  if (!visible) return null;

  const save = (p: typeof prefs) => {
    writeConsent(p);
    setVisible(false);
  };

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white shadow-[0_-8px_24px_-12px_rgba(17,24,39,0.18)]">
      <div className="container-x py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p id="consent-title" className="font-semibold text-ink">Cookies on this website</p>
            <p className="mt-1 text-sm leading-6 text-body">
              We use essential cookies to run this site. With your permission we would also use analytics and marketing cookies to understand how the site is used.
              Optional cookies stay off until you choose. Read our <Link href="/cookie-policy" className="underline underline-offset-2 hover:text-orange-700">cookie policy</Link>.
            </p>
          </div>
          {!custom && (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn-secondary !min-h-[44px]" onClick={() => setCustom(true)}>
                Customise
              </button>
              <button type="button" className="btn btn-secondary !min-h-[44px]" onClick={() => save({ functional: false, analytics: false, marketing: false })}>
                Reject Optional
              </button>
              <button type="button" className="btn btn-primary !min-h-[44px]" onClick={() => save({ functional: true, analytics: true, marketing: true })}>
                Accept All
              </button>
            </div>
          )}
        </div>
        {custom && (
          <fieldset className="mt-4 border-t border-line pt-4">
            <legend className="sr-only">Cookie categories</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked disabled className="mt-1 h-4 w-4 accent-orange-700" />
                <span><strong className="block text-ink">Essential</strong>Required for security and forms. Always on.</span>
              </label>
              {(
                [
                  ["functional", "Functional", "Remembers preferences such as form progress."],
                  ["analytics", "Analytics", "Anonymous usage statistics (Google Analytics)."],
                  ["marketing", "Marketing", "Measures advertising campaigns."],
                ] as const
              ).map(([key, label, text]) => (
                <label key={key} className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={prefs[key]}
                    onChange={(e) => setPrefs({ ...prefs, [key]: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-orange-700"
                  />
                  <span><strong className="block text-ink">{label}</strong>{text}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn btn-primary !min-h-[44px]" onClick={() => save(prefs)}>
                Save Preferences
              </button>
              <button type="button" className="btn btn-secondary !min-h-[44px]" onClick={() => save({ ...DEFAULT_CATEGORIES })}>
                Reject Optional
              </button>
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("manima:open-consent"))}>
      Cookie settings
    </button>
  );
}
