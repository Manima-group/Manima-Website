"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api, FORM_LABELS, fmtDate, STAGES, type LeadRow } from "@/lib/adminApi";
import { useMe } from "@/components/admin/AdminShell";

type Detail = LeadRow & {
  designation: string | null; requirement: string; details: Record<string, string>; attribution: Record<string, unknown>;
  landing_page: string | null; first_touch_channel: string | null; campaign: string | null;
  consent_contact: boolean; consent_marketing: boolean; consent_at: string | null;
  notes: { id: number; body: string; author: string | null; created_at: string }[];
  history: { from: string | null; to: string; by: string; at: string }[];
  attachments: { id: number; name: string; size: number }[];
};

const label = (k: string) => k.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export default function LeadDetail() {
  const { id } = useParams<{ id: string }>();
  const me = useMe()!;
  const [l, setL] = useState<Detail | null>(null);
  const [users, setUsers] = useState<{ id: number; name: string; is_active: boolean }[]>([]);
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const load = useCallback(() => api<Detail>(`/leads/${id}`).then(setL).catch((e) => setMsg(e.message)), [id]);
  useEffect(() => {
    load();
    if (me.permissions.includes("leads.assign")) api<typeof users>("/users").then(setUsers).catch(() => {});
  }, [load, me.permissions]);

  const patch = async (body: Record<string, unknown>) => {
    try {
      await api(`/leads/${id}`, { method: "PATCH", body: JSON.stringify(body) });
      setMsg("Saved.");
      load();
    } catch (e) {
      setMsg((e as Error).message);
    }
  };

  if (!l) return <p className="text-body">{msg || "Loading…"}</p>;
  const facts: [string, string | null][] = [
    ["Reference", l.reference], ["Enquiry type", FORM_LABELS[l.form_type] || l.form_type], ["Email", l.email], ["Phone", l.phone], ["Company", l.company],
    ["Designation", l.designation], ["Industry", l.industry], ["Service", l.service_interest], ["Product", l.product_interest], ["Budget", l.budget], ["Timeline", l.timeline],
    ["Source (last touch)", l.source_channel], ["First touch", l.first_touch_channel], ["Campaign", l.campaign], ["Landing page", l.landing_page],
    ["Consent to contact", l.consent_contact ? `Yes, ${fmtDate(l.consent_at)}` : "No"], ["Marketing consent", l.consent_marketing ? "Yes" : "No"], ["CRM sync", l.crm_sync_status],
  ];
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link href="/admin/leads" className="text-sm text-body hover:text-orange-700">← All leads</Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-ink">{l.name}</h1><p className="text-sm text-body">Received {fmtDate(l.created_at)} · Score {l.lead_score}</p></div>
        <div className="flex flex-wrap gap-2 text-sm">
          {l.email && <a className="rounded border border-line bg-white px-3 py-2" href={`mailto:${l.email}?subject=Your enquiry ${l.reference}`}>Email</a>}
          {l.phone && <a className="rounded border border-line bg-white px-3 py-2" href={`tel:${l.phone.replace(/\s/g, "")}`}>Call</a>}
          {l.phone && <a className="rounded border border-line bg-white px-3 py-2" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${l.phone.replace(/\D/g, "").replace(/^(?!91)(\d{10})$/, "91$1")}`}>WhatsApp</a>}
        </div>
      </div>
      {msg && <p role="status" className="text-sm text-body">{msg}</p>}

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <section className="border border-line bg-white p-6">
            <h2 className="font-bold text-ink">Requirement</h2>
            <p className="mt-3 whitespace-pre-wrap leading-7 text-ink">{l.requirement}</p>
            {Object.keys(l.details || {}).length > 0 && (
              <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
                {Object.entries(l.details).map(([k, v]) => <div key={k}><dt className="text-body">{label(k)}</dt><dd className="text-ink">{v}</dd></div>)}
              </dl>
            )}
            {l.attachments.length > 0 && (
              <ul className="mt-6 border-t border-line pt-4 text-sm">
                {l.attachments.map((a) => <li key={a.id}><a className="text-orange-700 underline" href={`/api/v1/admin/leads/${l.id}/attachments/${a.id}`}>{a.name}</a> <span className="text-body">({Math.round(a.size / 1024)} KB)</span></li>)}
              </ul>
            )}
          </section>
          <section className="border border-line bg-white p-6">
            <h2 className="font-bold text-ink">Notes</h2>
            {me.permissions.includes("leads.write") && (
              <form className="mt-3 space-y-2" onSubmit={async (e) => { e.preventDefault(); if (!note.trim()) return; await api(`/leads/${id}/notes`, { method: "POST", body: JSON.stringify({ body: note }) }); setNote(""); load(); }}>
                <label htmlFor="note" className="sr-only">Add a note</label>
                <textarea id="note" className="field-input" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Call summary, next steps…" />
                <button className="btn btn-primary !min-h-[40px]">Add note</button>
              </form>
            )}
            <ul className="mt-4 space-y-4">
              {l.notes.map((n) => <li key={n.id} className="border-l-2 border-line pl-3 text-sm"><p className="whitespace-pre-wrap text-ink">{n.body}</p><p className="mt-1 text-xs text-body">{n.author} · {fmtDate(n.created_at)}</p></li>)}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="space-y-4 border border-line bg-white p-6 text-sm">
            <h2 className="font-bold text-ink">Sales</h2>
            <label className="block"><span className="field-label">Stage</span>
              <select className="field-input" value={l.stage} disabled={!me.permissions.includes("leads.write")} onChange={(e) => patch({ stage: e.target.value })}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            {me.permissions.includes("leads.assign") && (
              <label className="block"><span className="field-label">Assigned to</span>
                <select className="field-input" value={l.assigned_to?.id || ""} onChange={(e) => patch(e.target.value ? { assigned_to_id: Number(e.target.value) } : { unassign: true })}>
                  <option value="">Unassigned</option>
                  {users.filter((u) => u.is_active).map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </label>
            )}
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const body: Record<string, unknown> = {};
              const fu = fd.get("follow_up_at") as string; if (fu) body.follow_up_at = new Date(fu).toISOString();
              for (const k of ["expected_value", "won_value"]) { const v = fd.get(k) as string; if (v) body[k] = Number(v); }
              patch(body);
            }}>
              <label className="block"><span className="field-label">Follow-up</span><input name="follow_up_at" type="datetime-local" className="field-input" defaultValue={l.follow_up_at ? l.follow_up_at.slice(0, 16) : ""} /></label>
              <label className="block"><span className="field-label">Expected value (₹)</span><input name="expected_value" type="number" min={0} className="field-input" defaultValue={l.expected_value ?? ""} /></label>
              <label className="block"><span className="field-label">Won value (₹)</span><input name="won_value" type="number" min={0} className="field-input" defaultValue={l.won_value ?? ""} /></label>
              {me.permissions.includes("leads.write") && <button className="btn btn-secondary !min-h-[40px] w-full">Save</button>}
            </form>
          </section>
          <section className="border border-line bg-white p-6 text-sm">
            <h2 className="font-bold text-ink">Details</h2>
            <dl className="mt-3 space-y-2">{facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-xs text-body">{k}</dt><dd className="break-words text-ink">{v}</dd></div>)}</dl>
          </section>
          <section className="border border-line bg-white p-6 text-sm">
            <h2 className="font-bold text-ink">Status history</h2>
            <ol className="mt-3 space-y-2">{l.history.map((h, i) => <li key={i}><span className="text-ink">{h.from ? `${h.from} → ` : ""}{h.to}</span><span className="block text-xs text-body">{h.by} · {fmtDate(h.at)}</span></li>)}</ol>
          </section>
        </div>
      </div>
    </div>
  );
}
