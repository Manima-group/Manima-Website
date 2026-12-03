"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, FORM_LABELS } from "@/lib/adminApi";

type Summary = {
  total_leads: number; qualified: number; proposals: number; won: number; won_value: number; conversion_rate: number; follow_ups_due: number;
  by_stage: Record<string, number>; by_form_type: Record<string, number>; by_source: Record<string, number>; by_service: Record<string, number>;
  revenue_by_source: Record<string, number>; integrations: Record<string, string>; pending_integration_events: Record<string, number>;
};

function Breakdown({ title, data, labels }: { title: string; data: Record<string, number>; labels?: Record<string, string> }) {
  const rows = Object.entries(data).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <section className="border border-line bg-white p-6">
      <h2 className="font-bold text-ink">{title}</h2>
      {rows.length === 0 ? <p className="mt-4 text-sm text-body">No data yet.</p> : (
        <ul className="mt-4 space-y-2 text-sm">
          {rows.map(([k, v]) => (
            <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <div>
                <div className="flex justify-between"><span className="truncate text-ink">{labels?.[k] || k || "Unknown"}</span></div>
                <div className="mt-1 h-1.5 bg-mist"><div className="h-1.5 bg-orange-600" style={{ width: `${(v / max) * 100}%` }} /></div>
              </div>
              <span className="tabular-nums text-ink">{v}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function Overview() {
  const [s, setS] = useState<Summary | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api<Summary>("/reports/summary").then(setS).catch((e) => setErr(e.message)); }, []);
  if (err) return <p className="text-red-700">{err}</p>;
  if (!s) return <p className="text-body">Loading…</p>;
  const tiles = [
    ["Total leads", s.total_leads], ["Qualified", s.qualified], ["Proposals", s.proposals], ["Won", s.won],
    ["Conversion rate", `${s.conversion_rate}%`], ["Won value", `₹${s.won_value.toLocaleString("en-IN")}`], ["Follow-ups due", s.follow_ups_due],
  ];
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-ink">Overview</h1>
        <Link href="/admin/leads" className="btn btn-primary !min-h-[40px]">Open leads</Link>
      </div>
      <dl className="grid gap-px border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
        {tiles.map(([k, v]) => (
          <div key={k} className="bg-white p-5"><dt className="text-xs text-body">{k}</dt><dd className="mt-1 text-2xl font-bold tabular-nums text-ink">{v}</dd></div>
        ))}
      </dl>
      <div className="grid gap-6 lg:grid-cols-3">
        <Breakdown title="Leads by stage" data={s.by_stage} />
        <Breakdown title="Leads by enquiry type" data={s.by_form_type} labels={FORM_LABELS} />
        <Breakdown title="Leads by source (last touch)" data={s.by_source} />
        <Breakdown title="Leads by service" data={s.by_service} />
        <Breakdown title="Won value by source (₹)" data={s.revenue_by_source} />
        <section className="border border-line bg-white p-6">
          <h2 className="font-bold text-ink">Integrations</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {Object.entries(s.integrations).map(([k, v]) => (
              <li key={k} className="flex justify-between gap-4"><span className="text-ink">{k.replace(/_/g, " ")}</span><span className={v === "configured" ? "text-green-700" : "text-orange-700"}>{v.replace(/_/g, " ")}</span></li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-body">Website traffic (visitors, sessions, landing pages) is reported in Google Analytics once a GA4 ID is configured. This dashboard shows only data stored in the Manima database.</p>
        </section>
      </div>
    </div>
  );
}
