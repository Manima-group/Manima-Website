"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { api, FORM_LABELS, fmtDate, STAGES, type LeadRow } from "@/lib/adminApi";
import { useMe } from "@/components/admin/AdminShell";

function LeadsInner() {
  const me = useMe()!;
  const params = useSearchParams();
  const router = useRouter();
  const view = params.get("view") === "pipeline" ? "pipeline" : "table";
  const [items, setItems] = useState<LeadRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [f, setF] = useState({ q: "", stage: "", form_type: "", assigned: "" });
  const [err, setErr] = useState("");
  const pageSize = view === "pipeline" ? 200 : 25;

  const qs = useCallback(() => {
    const p = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => v && p.set(k, v));
    return p;
  }, [f]);

  const load = useCallback(() => {
    const p = qs();
    p.set("page", String(page));
    p.set("page_size", String(pageSize));
    api<{ items: LeadRow[]; total: number }>(`/leads?${p}`).then((r) => { setItems(r.items); setTotal(r.total); setErr(""); }).catch((e) => setErr(e.message));
  }, [qs, page, pageSize]);

  useEffect(() => { load(); }, [load]);

  const move = async (id: number, stage: string) => {
    await api(`/leads/${id}`, { method: "PATCH", body: JSON.stringify({ stage }) }).catch((e) => setErr(e.message));
    load();
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-ink">{view === "pipeline" ? "Sales pipeline" : "Leads"} <span className="text-base font-normal text-body">({total})</span></h1>
        <div className="flex gap-2 text-sm">
          <button className={`rounded border px-3 py-2 ${view === "table" ? "border-ink bg-white" : "border-line"}`} onClick={() => router.push("/admin/leads")}>Table</button>
          <button className={`rounded border px-3 py-2 ${view === "pipeline" ? "border-ink bg-white" : "border-line"}`} onClick={() => router.push("/admin/leads?view=pipeline")}>Pipeline</button>
          {me.permissions.includes("leads.export") && (
            <>
              <a className="rounded border border-line bg-white px-3 py-2 hover:border-ink" href={`/api/v1/admin/leads/export?format=csv&${qs()}`}>Export CSV</a>
              <a className="rounded border border-line bg-white px-3 py-2 hover:border-ink" href={`/api/v1/admin/leads/export?format=xlsx&${qs()}`}>Export Excel</a>
            </>
          )}
        </div>
      </div>

      <form className="grid gap-3 border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-5" onSubmit={(e) => { e.preventDefault(); setPage(1); load(); }}>
        <label className="lg:col-span-2"><span className="sr-only">Search</span><input className="field-input" placeholder="Search name, email, phone, company, reference…" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} /></label>
        <label><span className="sr-only">Stage</span><select className="field-input" value={f.stage} onChange={(e) => { setF({ ...f, stage: e.target.value }); setPage(1); }}><option value="">All stages</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label><span className="sr-only">Enquiry type</span><select className="field-input" value={f.form_type} onChange={(e) => { setF({ ...f, form_type: e.target.value }); setPage(1); }}><option value="">All enquiry types</option>{Object.entries(FORM_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label><span className="sr-only">Assignment</span><select className="field-input" value={f.assigned} onChange={(e) => { setF({ ...f, assigned: e.target.value }); setPage(1); }}><option value="">Anyone</option><option value="me">Assigned to me</option><option value="none">Unassigned</option></select></label>
      </form>
      {err && <p role="alert" className="text-red-700">{err}</p>}

      {view === "table" ? (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="border-b border-line bg-mist text-xs uppercase tracking-wide text-body">
              <tr><th className="p-3">Lead</th><th className="p-3">Type</th><th className="p-3">Interest</th><th className="p-3">Stage</th><th className="p-3">Score</th><th className="p-3">Source</th><th className="p-3">Owner</th><th className="p-3">Received</th></tr>
            </thead>
            <tbody>
              {items.map((l) => (
                <tr key={l.id} className="border-b border-line hover:bg-orange-50">
                  <td className="p-3"><Link href={`/admin/leads/${l.id}`} className="font-semibold text-ink hover:text-orange-700">{l.name}</Link><div className="text-xs text-body">{l.company || l.email || l.phone} · {l.reference}</div></td>
                  <td className="p-3">{FORM_LABELS[l.form_type] || l.form_type}</td>
                  <td className="p-3">{l.service_interest || l.product_interest || "—"}</td>
                  <td className="p-3"><span className="rounded-[3px] border border-line px-2 py-0.5">{l.stage}</span></td>
                  <td className="p-3 tabular-nums">{l.lead_score}</td>
                  <td className="p-3">{l.source_channel}</td>
                  <td className="p-3">{l.assigned_to?.name || <span className="text-body">Unassigned</span>}</td>
                  <td className="p-3 whitespace-nowrap">{fmtDate(l.created_at)}</td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={8} className="p-8 text-center text-body">No leads match these filters.</td></tr>}
            </tbody>
          </table>
          <div className="flex items-center justify-between p-3 text-sm">
            <span className="text-body">Page {page} of {Math.max(1, Math.ceil(total / pageSize))}</span>
            <div className="flex gap-2">
              <button className="rounded border border-line px-3 py-1.5 disabled:opacity-40" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
              <button className="rounded border border-line px-3 py-1.5 disabled:opacity-40" disabled={page * pageSize >= total} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const col = items.filter((l) => l.stage === stage);
            return (
              <section
                key={stage}
                aria-label={stage}
                className="w-64 flex-none border border-line bg-white"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { const id = Number(e.dataTransfer.getData("text/plain")); if (id) move(id, stage); }}
              >
                <h2 className="flex justify-between border-b border-line bg-mist px-3 py-2 text-sm font-bold text-ink">{stage}<span className="font-normal text-body">{col.length}</span></h2>
                <ul className="min-h-[120px] space-y-2 p-2">
                  {col.map((l) => (
                    <li key={l.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", String(l.id))} className="cursor-grab border border-line p-3 text-sm hover:border-orange-600">
                      <Link href={`/admin/leads/${l.id}`} className="font-semibold text-ink hover:text-orange-700">{l.name}</Link>
                      <p className="text-xs text-body">{l.service_interest || l.product_interest || FORM_LABELS[l.form_type]}</p>
                      <label className="mt-2 block"><span className="sr-only">Move {l.name} to stage</span>
                        <select className="w-full rounded border border-line p-1 text-xs" value={l.stage} onChange={(e) => move(l.id, e.target.value)}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function LeadsPage() {
  return <Suspense fallback={<p className="text-body">Loading…</p>}><LeadsInner /></Suspense>;
}
