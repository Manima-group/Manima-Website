"use client";

import { Icon } from "./Icon";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";

const actions = [
  { key: "whatsapp", label: "WhatsApp", long: "Chat on WhatsApp", href: site.whatsapp, icon: "whatsapp", event: "whatsapp_click", external: true },
  { key: "call", label: "Call", long: `Call ${site.phone}`, href: site.phoneHref, icon: "phone", event: "phone_click", external: false },
  { key: "email", label: "Email", long: `Email ${site.email}`, href: `mailto:${site.email}`, icon: "mail", event: "email_click", external: false },
] as const;

/**
 * Quick WhatsApp / Call / Email access on every page.
 * Desktop: a slim stack on the right edge, labels slide out on hover/focus.
 * Mobile: a bottom bar. Both step aside while the cookie banner is open.
 */
export function QuickContact() {
  return (
    <>
      <nav aria-label="Quick contact" className="quick-contact-desktop fixed bottom-8 right-0 z-40 hidden flex-col border border-r-0 border-line bg-white shadow-[0_8px_24px_-12px_rgba(17,24,39,0.25)] lg:flex">
        {actions.map((a, i) => (
          <a
            key={a.key}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => track(a.event, { location: "quick_contact" })}
            className={`quick-contact-item group relative flex h-12 w-12 items-center justify-center text-ink hover:bg-orange-700 hover:text-white focus-visible:bg-orange-700 focus-visible:text-white ${i > 0 ? "border-t border-line" : ""}`}
          >
            <Icon name={a.icon} className="h-5 w-5" />
            <span className="sr-only">{a.long}</span>
            <span aria-hidden="true" className="quick-contact-label pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-[4px] bg-navy-900 px-3 py-1.5 text-sm font-semibold text-white">
              {a.long}
            </span>
          </a>
        ))}
      </nav>

      <nav aria-label="Quick contact" className="quick-contact-mobile fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white/97 pb-[env(safe-area-inset-bottom)] backdrop-blur-[2px] lg:hidden">
        {actions.map((a, i) => (
          <a
            key={a.key}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => track(a.event, { location: "quick_contact_mobile" })}
            className={`flex h-14 flex-col items-center justify-center gap-0.5 text-[0.75rem] font-semibold text-ink active:bg-orange-50 ${i > 0 ? "border-l border-line" : ""}`}
          >
            <Icon name={a.icon} className="h-5 w-5 text-orange-700" />
            <span>{a.label}</span>
            <span className="sr-only"> — {a.long}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
