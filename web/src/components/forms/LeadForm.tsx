"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { submitLead } from "@/lib/submit";
import { track } from "@/lib/analytics";
import { EMAIL_RE, PHONE_RE } from "@/lib/forms";
import { site } from "@/content/site";

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "number" | "date" | "radio";
  options?: string[];
  required?: boolean;
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
  half?: boolean;
  showIf?: (v: Record<string, string>) => boolean;
};
export type Section = { title?: string; description?: string; fields: Field[]; showIf?: (v: Record<string, string>) => boolean };

type Props = {
  formType: string;
  sections: Section[];
  submitLabel: string;
  initial?: Record<string, string>;
  /** Query-string parameters that pre-fill a field, e.g. { service: "service_interest" }. */
  prefillFromQuery?: Record<string, string>;
  requireContact?: "email_or_phone" | "email_and_phone";
};

export function LeadForm({ formType, sections, submitLabel, initial = {}, prefillFromQuery, requireContact = "email_or_phone" }: Props) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!prefillFromQuery) return;
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const [param, field] of Object.entries(prefillFromQuery)) {
      const v = params.get(param);
      if (v) found[field] = v.slice(0, 200);
    }
    if (Object.keys(found).length) setValues((prev) => ({ ...prev, ...found }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleFields = useMemo(
    () => sections.filter((s) => !s.showIf || s.showIf(values)).flatMap((s) => s.fields.filter((f) => !f.showIf || f.showIf(values))),
    [sections, values],
  );

  const set = (name: string, v: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start", { form_type: formType });
    }
    setValues((prev) => ({ ...prev, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of visibleFields) {
      const v = (values[f.name] || "").trim();
      if (f.required && !v) e[f.name] = `${f.label} is required.`;
      else if (v && f.type === "email" && !EMAIL_RE.test(v)) e[f.name] = "Enter a valid email address.";
      else if (v && f.type === "tel" && !PHONE_RE.test(v)) e[f.name] = "Enter a valid phone number.";
      else if (v.length > 5000) e[f.name] = "This field is too long.";
    }
    const email = (values.email || "").trim();
    const phone = (values.phone || "").trim();
    if (requireContact === "email_or_phone" && !email && !phone) {
      e.email = "Provide an email address or a phone number.";
      e.phone = e.phone || "Provide an email address or a phone number.";
    }
    if (requireContact === "email_and_phone") {
      if (!email) e.email = "Email is required.";
      if (!phone) e.phone = "Phone is required.";
    }
    if (!consent) e.consent = "Please confirm we may contact you about this enquiry.";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === "sending") return;
    const e = validate();
    setErrors(e);
    if (Object.values(e).some(Boolean)) {
      track("form_error", { form_type: formType, fields: Object.keys(e).join(",") });
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setStatus("sending");
    setMessage("");
    const fields: Record<string, string> = {};
    for (const f of visibleFields) if (values[f.name]?.trim()) fields[f.label] = values[f.name].trim();
    if (values.form_source) fields["Enquiry location"] = values.form_source;
    fields["Agreed to be contacted"] = consent ? "Yes" : "No";
    fields["Wants newsletter"] = marketing ? "Yes" : "No";
    const res = await submitLead(formType, fields, {
      email: (values.email || "").trim() || undefined,
      name: (values.name || "").trim() || undefined,
      botcheck: values.website || "", // honeypot
    });
    if (res.ok) {
      router.push("/thank-you");
      return;
    }
    setStatus("error");
    setMessage(res.error);
    track("form_error", { form_type: formType, server: true });
  };

  const renderField = (f: Field) => {
    const id = `${formType}-${f.name}`;
    const err = errors[f.name];
    const common = {
      id,
      name: f.name,
      value: values[f.name] || "",
      "aria-invalid": err ? ("true" as const) : undefined,
      "aria-describedby": [f.hint ? `${id}-hint` : "", err ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined,
      required: f.required,
      className: "field-input",
      autoComplete: f.autoComplete,
      placeholder: f.placeholder,
    };
    return (
      <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
        {f.type === "radio" ? (
          <fieldset>
            <legend className="field-label">{f.label}{f.required && <span className="text-orange-700"> *</span>}</legend>
            <div className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
              {f.options!.map((o) => (
                <label key={o} className="flex items-center gap-2 text-[0.95rem]">
                  <input type="radio" name={f.name} value={o} checked={values[f.name] === o} onChange={(e) => set(f.name, e.target.value)} className="h-4 w-4 accent-orange-700" />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>
        ) : (
          <>
            <label htmlFor={id} className="field-label">
              {f.label}{f.required ? <span className="text-orange-700"> *</span> : <span className="font-normal text-body"> (optional)</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} maxLength={5000} onChange={(e) => set(f.name, e.target.value)} className="field-input min-h-[120px]" />
            ) : f.type === "select" ? (
              <select {...common} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">Select…</option>
                {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input {...common} type={f.type} maxLength={f.type === "number" ? undefined : 300} min={f.type === "number" ? 0 : undefined} onChange={(e) => set(f.name, e.target.value)} />
            )}
          </>
        )}
        {f.hint && <p id={`${id}-hint`} className="field-hint">{f.hint}</p>}
        {err && <p id={`${id}-err`} className="field-error">{err}</p>}
      </div>
    );
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-10" aria-describedby={message ? `${formType}-status` : undefined}>
      {sections
        .filter((s) => !s.showIf || s.showIf(values))
        .map((s, i) => (
          <fieldset key={i} className={i > 0 && s.title ? "border-t border-line pt-8" : ""}>
            {s.title && <legend className="text-lg font-bold text-ink">{s.title}</legend>}
            {s.description && <p className="mt-1 text-sm text-body">{s.description}</p>}
            <div className={`grid gap-5 sm:grid-cols-2 ${s.title ? "mt-5" : ""}`}>{s.fields.filter((f) => !f.showIf || f.showIf(values)).map(renderField)}</div>
          </fieldset>
        ))}

      <p className="border-t border-line pt-8 text-sm text-body">
        Have documents to share (requirements, drawings, spreadsheets)? Email them to{" "}
        <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-2 hover:text-orange-700">{site.email}</a> after sending this form.
      </p>

      {/* Honeypot: hidden from people, visible to naive bots */}
      <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${formType}-website`}>Website</label>
        <input id={`${formType}-website`} tabIndex={-1} autoComplete="off" value={values.website || ""} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="space-y-3 border-t border-line pt-8">
        <label className="flex items-start gap-3 text-[0.95rem] text-ink">
          <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErrors((x) => ({ ...x, consent: "" })); }} className="mt-1 h-4 w-4 flex-none accent-orange-700" aria-invalid={errors.consent ? "true" : undefined} aria-describedby={errors.consent ? `${formType}-consent-err` : undefined} />
          <span>I agree that Manima AI-Tech Solutions may contact me about this enquiry and store these details as described in the <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-orange-700">privacy policy</Link>. <span className="text-orange-700">*</span></span>
        </label>
        {errors.consent && <p id={`${formType}-consent-err`} className="field-error">{errors.consent}</p>}
        <label className="flex items-start gap-3 text-[0.95rem] text-body">
          <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-1 h-4 w-4 flex-none accent-orange-700" />
          <span>Send me occasional updates and the Manima AI newsletter. I can unsubscribe at any time.</span>
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary disabled:opacity-60" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
        <p id={`${formType}-status`} role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-red-700" : "text-body"}`}>
          {message}
        </p>
      </div>
    </form>
  );
}
