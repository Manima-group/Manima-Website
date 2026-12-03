// Lightweight, accessible technical diagrams built with HTML/CSS. Connector lines draw in once
// when the diagram scrolls into view (see .draw-line in globals.css); static without JS or with reduced motion.

type Node = { title: string; detail: string; highlight?: boolean };

export function FlowDiagram({ nodes, label, direction = "auto" }: { nodes: Node[]; label: string; direction?: "auto" | "vertical" }) {
  const horiz = direction === "auto";
  return (
    <figure aria-label={label} className="w-full" data-draw data-draw-axis={horiz ? "auto" : "y"}>
      <ol className={`grid gap-0 ${horiz ? "lg:grid-flow-col lg:auto-cols-fr" : ""}`}>
        {nodes.map((n, i) => (
          <li key={n.title} className="relative flex flex-col" style={{ ["--i" as string]: i }}>
            <div className={`flow-node flex-1 border p-4 ${n.highlight ? "border-orange-600 bg-white" : "border-line bg-white"} ${horiz ? "lg:min-h-[132px]" : ""}`}>
              <p className="font-mono text-[0.7rem] text-body">{String(i + 1).padStart(2, "0")}</p>
              <p className={`mt-1 font-semibold leading-snug ${n.highlight ? "text-orange-700" : "text-ink"}`}>{n.title}</p>
              <p className="mt-1 text-[0.82rem] leading-5 text-body">{n.detail}</p>
            </div>
            {i < nodes.length - 1 && (
              <span aria-hidden="true" className={`flow-link relative flex h-8 items-center justify-center ${horiz ? "lg:absolute lg:-right-[14px] lg:top-1/2 lg:z-10 lg:h-px lg:w-7 lg:-translate-y-1/2" : ""}`}>
                <span className={`draw-line block h-full w-px bg-orange-600 ${horiz ? "lg:h-px lg:w-full" : ""}`} />
                <span className={`draw-pop absolute bottom-0 h-0 w-0 border-x-[4px] border-t-[5px] border-x-transparent border-t-orange-600 ${horiz ? "lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:border-y-[4px] lg:border-l-[5px] lg:border-r-0 lg:border-y-transparent lg:border-l-orange-600 lg:border-t-transparent" : ""}`} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">{label}: {nodes.map((n) => n.title).join(", then ")}.</figcaption>
    </figure>
  );
}

export const twinFlow: Node[] = [
  { title: "Physical asset", detail: "Machine, sensor or production line" },
  { title: "Gateway / controller", detail: "Industrial gateway, PLC or SCADA through approved interfaces" },
  { title: "Data acquisition", detail: "MQTT, OPC UA, Modbus TCP or REST" },
  { title: "Manima software", detail: "Validation, processing, APIs and event layer", highlight: true },
  { title: "Data store", detail: "Time-series and operational database" },
  { title: "Digital twin view", detail: "Dashboard, 3D visualisation or VR application" },
];

export const twinControlFlow: Node[] = [
  { title: "Operator or simulation request", detail: "Initiated from dashboard or simulation" },
  { title: "Manima API", detail: "Authentication and authorisation", highlight: true },
  { title: "Command validation", detail: "Rules, limits and audit log", highlight: true },
  { title: "Approved gateway", detail: "Vendor-approved interface only" },
  { title: "Industrial controller", detail: "Safety systems remain in control" },
  { title: "Updated twin state", detail: "Machine response reflected digitally" },
];

export const chatbotFlow: Node[] = [
  { title: "Customer message", detail: "Website, WhatsApp or app" },
  { title: "Chat interface", detail: "Accessible web widget or channel" },
  { title: "AI orchestration", detail: "Guardrails, context and rate limits", highlight: true },
  { title: "Approved knowledge", detail: "Your documents, FAQs and data" },
  { title: "LLM or rules engine", detail: "Model chosen for the task" },
  { title: "Response or handoff", detail: "Answer, capture lead, or escalate to a person" },
];

export const aiLifecycle: Node[] = [
  { title: "Business problem", detail: "Decision and success measure" },
  { title: "Data", detail: "Collection and preparation" },
  { title: "Model", detail: "Select, train or integrate" },
  { title: "Evaluation", detail: "Against agreed measures" },
  { title: "Integration", detail: "API into your software", highlight: true },
  { title: "Monitoring", detail: "Quality, drift and improvement" },
];
