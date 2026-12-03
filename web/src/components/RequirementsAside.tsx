import { site } from "@/content/site";

export function RequirementsAside() {
  return (
    <aside className="space-y-10 lg:pt-2">
      <div>
        <p className="eyebrow">What happens next</p>
        <ol className="mt-5 space-y-5">
          {[
            ["We review your enquiry", "An engineer reads it, not an auto-responder."],
            ["We reply within one business day", "With questions, or a time for a call."],
            ["Consultation", "A 30 to 45 minute discussion of the problem and options."],
            ["Proposal", "Written scope, phases and estimate."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="font-mono text-xs text-orange-700 pt-1">{String(i + 1).padStart(2, "0")}</span>
              <div><p className="font-semibold text-ink">{t}</p><p className="text-sm text-body">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div className="border-t border-line pt-8 text-sm text-body">
        <p className="font-semibold text-ink">Prefer to talk?</p>
        <p className="mt-2">Call <a className="text-ink underline" href={site.phoneHref}>{site.phone}</a>, email <a className="text-ink underline" href={`mailto:${site.email}`}>{site.email}</a> or <a className="text-ink underline" href={site.whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</p>
        <p className="mt-4">Your details are used only to respond to this enquiry and are sent securely to our business inbox. Do not include passwords or confidential credentials.</p>
      </div>
    </aside>
  );
}
