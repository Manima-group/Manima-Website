// Illustrative product screens built in HTML and SVG (no stock images, light and sharp at any size).
// Every figure uses sample data and says so in its caption. Bars, lines and numbers animate once
// when the screen scrolls into view (see .mock-* and [data-draw] in globals.css); they are
// complete without JavaScript or with reduced motion.

type Tile = { label: string; value: number; suffix?: string };

function Frame({ app, section, nav, caption, children, label }: { app: string; section: string; nav: string[]; caption: string; label: string; children: React.ReactNode }) {
  return (
    <figure className="mock border border-line bg-white" aria-label={label} data-draw>
      <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </span>
        <span className="ml-2 truncate text-xs font-semibold text-ink">{app}</span>
        <span className="truncate text-xs text-body">/ {section}</span>
      </div>
      <div className="grid sm:grid-cols-[150px_1fr]">
        <ul aria-hidden="true" className="hidden border-r border-line bg-navy-900 py-3 text-[0.8rem] text-navy-50 sm:block">
          {nav.map((n, i) => (
            <li key={n} className={`px-4 py-2 ${i === 0 ? "border-l-2 border-orange-500 bg-white/10 font-semibold text-white" : "border-l-2 border-transparent"}`}>{n}</li>
          ))}
        </ul>
        <div className="min-w-0 p-4 sm:p-5">{children}</div>
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-xs text-body">{caption}</figcaption>
    </figure>
  );
}

function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:gap-3">
      {tiles.map((t, i) => (
        <li key={t.label} className="mock-tile mock-fade border border-line p-2.5 sm:p-3" style={{ ["--i" as string]: i }}>
          <p className="text-[0.68rem] leading-4 text-body sm:text-xs">{t.label}</p>
          <p className="mt-1 font-serif text-xl text-ink sm:text-2xl">
            <span className="stat-num" data-count={t.value}>{t.value}</span>
            {t.suffix && <span className="text-orange-700">{t.suffix}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Bars({ title, values, labels }: { title: string; values: number[]; labels: string[] }) {
  const max = Math.max(...values);
  return (
    <div className="mt-4 border border-line p-3 sm:p-4">
      <p className="text-xs font-semibold text-ink">{title}</p>
      <div aria-hidden="true" className="mt-3 flex h-28 items-end gap-2 sm:gap-3">
        {values.map((v, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className={`mock-bar block w-full max-w-8 rounded-t-[2px] ${i === values.length - 1 ? "bg-orange-600" : "bg-navy-900/80"}`} style={{ height: `${Math.round((v / max) * 100)}%`, ["--i" as string]: i }} />
            <span className="text-[0.65rem] text-body">{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pill({ tone, children }: { tone: "orange" | "navy" | "green" | "grey"; children: React.ReactNode }) {
  const c = { orange: "bg-orange-50 text-orange-800 ring-orange-200", navy: "bg-navy-50 text-navy-900 ring-navy-50", green: "bg-emerald-50 text-emerald-800 ring-emerald-200", grey: "bg-mist text-body ring-line" }[tone];
  return <span className={`inline-block whitespace-nowrap rounded-[3px] px-1.5 py-0.5 text-[0.68rem] font-semibold ring-1 ${c}`}>{children}</span>;
}

export function HubMockup() {
  const rows: [string, string, "orange" | "navy" | "green" | "grey", string][] = [
    ["Retail store, Kukatpally", "Quotation sent", "orange", "₹1.8L"],
    ["Clinic, Gachibowli", "Contacted", "navy", "₹95K"],
    ["Coaching centre, Vijayawada", "Won", "green", "₹2.4L"],
    ["Distributor, Secunderabad", "New", "grey", "—"],
  ];
  return (
    <Frame
      app="Manima Hub"
      section="Sales overview"
      nav={["Dashboard", "Leads", "Customers", "Sales", "Inventory", "Quotations", "Reports"]}
      label="Illustrative Manima Hub dashboard with leads, quotations, stock alerts and monthly sales"
      caption="Illustrative screen with sample data. Final screens are shown in the product demo."
    >
      <Tiles tiles={[{ label: "New leads this week", value: 24 }, { label: "Open quotations", value: 9 }, { label: "Low-stock items", value: 3 }]} />
      <Bars title="Sales by month" values={[42, 55, 48, 63, 71, 86]} labels={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]} />
      <div className="mt-4 border border-line">
        <p className="border-b border-line px-3 py-2 text-xs font-semibold text-ink">Lead pipeline</p>
        <ul>
          {rows.map(([who, stage, tone, val], i) => (
            <li key={who} className="mock-row mock-fade flex items-center justify-between gap-3 border-b border-line px-3 py-2 text-[0.8rem] last:border-b-0" style={{ ["--i" as string]: i + 3 }}>
              <span className="min-w-0 truncate text-ink">{who}</span>
              <span className="flex flex-none items-center gap-3"><Pill tone={tone}>{stage}</Pill><span className="hidden w-12 text-right font-mono text-body sm:inline">{val}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

export function GymMockup() {
  const rows: [string, string, "orange" | "green" | "grey"][] = [
    ["Member 1042 · Quarterly", "Renews in 3 days", "orange"],
    ["Member 0987 · Monthly", "Paid", "green"],
    ["Member 1101 · Annual", "Payment pending", "grey"],
  ];
  return (
    <Frame
      app="GYM OS"
      section="Today"
      nav={["Today", "Members", "Attendance", "Plans", "Payments", "Trainers", "Reports"]}
      label="Illustrative GYM OS screen with members, check-ins by hour and upcoming renewals"
      caption="Illustrative screen with sample data. Final screens are shown in the product demo."
    >
      <Tiles tiles={[{ label: "Active members", value: 312 }, { label: "Check-ins today", value: 86 }, { label: "Renewals this week", value: 14 }]} />
      <Bars title="Check-ins by hour" values={[18, 26, 14, 6, 9, 21, 31]} labels={["6a", "8a", "10a", "12p", "4p", "6p", "8p"]} />
      <div className="mt-4 border border-line">
        <p className="border-b border-line px-3 py-2 text-xs font-semibold text-ink">Renewals and payments</p>
        <ul>
          {rows.map(([who, status, tone], i) => (
            <li key={who} className="mock-row mock-fade flex items-center justify-between gap-3 border-b border-line px-3 py-2 text-[0.8rem] last:border-b-0" style={{ ["--i" as string]: i + 3 }}>
              <span className="min-w-0 truncate text-ink">{who}</span>
              <Pill tone={tone}>{status}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/** Monitoring view of a pump set. Read-only by design: it shows data and raises alerts, it does not control the machine. */
export function TwinMockup() {
  const readings: [string, number, string, string][] = [
    ["Bearing temperature", 62, "°C", "Normal"],
    ["Vibration", 2, ".1 mm/s", "Watch"],
    ["Motor speed", 1480, " rpm", "Normal"],
  ];
  return (
    <figure className="mock border border-line bg-white" aria-label="Illustrative digital twin monitoring view of a pump set with live readings and a temperature trend" data-draw>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-mist px-4 py-2.5">
        <span className="text-xs font-semibold text-ink">Pump set P-02 · Digital twin</span>
        <span className="flex items-center gap-2">
          <Pill tone="navy">Read-only monitoring</Pill>
          <Pill tone="grey">OPC UA gateway</Pill>
        </span>
      </div>
      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[1.1fr_1fr]">
        <svg viewBox="0 0 320 190" className="h-auto w-full" role="img" aria-label="Schematic of a motor driving a pump, with sensor points marked">
          <rect x="0.5" y="0.5" width="319" height="189" fill="#f8fafc" stroke="#e5e7eb" />
          <g stroke="#e5e7eb" strokeWidth="1">
            {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={32 * (i + 1)} y1="0" x2={32 * (i + 1)} y2="190" />)}
            {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1="0" y1={32 * (i + 1)} x2="320" y2={32 * (i + 1)} />)}
          </g>
          {/* base */}
          <rect x="30" y="140" width="260" height="10" fill="#1f2d4d" />
          {/* motor */}
          <rect x="45" y="80" width="95" height="60" rx="3" fill="#fff" stroke="#1f2d4d" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={60 + i * 16} y1="86" x2={60 + i * 16} y2="134" stroke="#cbd5e1" strokeWidth="2" />)}
          <text x="92" y="76" textAnchor="middle" fontSize="10" fill="#4b5563">Motor</text>
          {/* shaft and coupling */}
          <rect x="140" y="105" width="40" height="10" fill="#94a3b8" />
          <rect x="155" y="98" width="10" height="24" fill="#1f2d4d" />
          {/* pump */}
          <circle cx="225" cy="110" r="32" fill="#fff" stroke="#1f2d4d" strokeWidth="2" />
          <circle cx="225" cy="110" r="10" fill="#fff" stroke="#c2410c" strokeWidth="2" />
          <rect x="217" y="40" width="16" height="40" fill="#fff" stroke="#1f2d4d" strokeWidth="2" />
          <rect x="257" y="102" width="40" height="16" fill="#fff" stroke="#1f2d4d" strokeWidth="2" />
          <text x="225" y="160" textAnchor="middle" fontSize="10" fill="#4b5563" dy="22">Pump</text>
          {/* sensor points */}
          {[[120, 92, "T"], [200, 132, "V"], [70, 128, "S"]].map(([x, y, l], i) => (
            <g key={String(l)} className="draw-pop" style={{ ["--i" as string]: i + 1 }}>
              <circle cx={Number(x)} cy={Number(y)} r="9" fill="#c2410c" />
              <text x={Number(x)} y={Number(y) + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">{l}</text>
            </g>
          ))}
        </svg>
        <div className="min-w-0">
          <ul className="grid gap-2">
            {readings.map(([name, v, unit, state], i) => (
              <li key={name} className="mock-tile mock-fade flex items-center justify-between gap-3 border border-line px-3 py-2" style={{ ["--i" as string]: i }}>
                <span className="min-w-0">
                  <span className="block text-[0.7rem] text-body"><span className="font-semibold text-orange-700">{["T", "V", "S"][i]}</span> · {name}</span>
                  <span className="font-serif text-lg text-ink"><span className="stat-num" data-count={v}>{v}</span>{unit}</span>
                </span>
                <Pill tone={state === "Watch" ? "orange" : "green"}>{state}</Pill>
              </li>
            ))}
          </ul>
          <div className="mt-3 border border-line p-3">
            <p className="text-[0.7rem] font-semibold text-ink">Bearing temperature, last 8 hours</p>
            <svg viewBox="0 0 200 60" className="mt-2 h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" y1="12" x2="200" y2="12" stroke="#fed7aa" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
              <path className="mock-line" pathLength={1} d="M0 52 L20 48 L40 50 L60 42 L80 40 L100 44 L120 33 L140 30 L160 23 L180 26 L200 19" fill="none" stroke="#c2410c" strokeWidth="2" />
            </svg>
            <p className="mt-1 text-[0.68rem] text-body">Dashed line: alert threshold set by the maintenance team.</p>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-xs text-body">
        Illustrative screen with sample data. The twin monitors and alerts; any control of machinery stays behind the plant&apos;s industrial safety systems and approved interfaces.
      </figcaption>
    </figure>
  );
}
