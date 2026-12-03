import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { services, getService, categories } from "@/content/services";
import { PageHero, SectionHeading, CheckList, IllustrativeNote, JsonLd, CtaBand } from "@/components/ui";
import { FlowDiagram, aiLifecycle, chatbotFlow, twinFlow, twinControlFlow } from "@/components/Diagrams";
import { Icon } from "@/components/Icon";
import { RequirementForm, DigitalTwinForm } from "@/components/forms/Forms";
import { ChatbotDemo } from "@/components/ChatbotDemo";
import { ChatMockup } from "@/components/ChatMockup";
import { HubMockup, TwinMockup } from "@/components/Mockups";
import { supportChat, assistantChat, voiceCall } from "@/content/demos";
import { site, absoluteUrl } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const cat = categories.find((c) => c.id === s.category)!;
  const related = s.related.map(getService).filter(Boolean);
  const isTwin = s.slug === "digital-twin-development";
  const isAi = s.slug === "ai-ml-development";
  const isBot = s.slug === "ai-chatbot-development";
  const isAgents = s.slug === "ai-agents" || s.slug === "ai-voice-agents";

  return (
    <>
      <PageHero eyebrow={cat.label} title={s.h1} intro={s.intro} crumbs={[{ label: "Services", href: "/services" }, { label: s.name, href: `/services/${s.slug}` }]}>
        <a href="#enquiry" className="btn btn-primary">{s.cta}</a>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary"><Icon name="whatsapp" className="h-5 w-5" /> WhatsApp</a>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="The problem" title="Where businesses get stuck" />
            <ul className="mt-8 space-y-4">
              {s.problems.map((p) => (
                <li key={p} className="border-l-2 border-orange-600 pl-4 text-lg leading-7 text-ink">{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Our approach" title="How Manima solves it" />
            <p className="mt-8 text-lg leading-8 text-body">{s.approach}</p>
            <p className="eyebrow mt-10">Benefits</p>
            <div className="mt-4"><CheckList cols={1} items={s.benefits} /></div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-mist py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What we deliver" title={`${s.name} services`} />
          <div className="mt-10"><CheckList cols={3} items={s.offerings} /></div>
        </div>
      </section>

      <CloserLook slug={s.slug} />

      {isTwin && <TwinDetails />}
      {isAi && (
        <section className="py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="AI engineering lifecycle" title="From business question to monitored service" intro="Not every project needs a model trained from scratch. Many are best solved by integrating an existing model with careful data handling and software engineering." />
            <div className="mt-10"><FlowDiagram nodes={aiLifecycle} label="AI engineering lifecycle" /></div>
          </div>
        </section>
      )}
      {isBot && (
        <section className="py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Architecture" title="How a Manima chatbot handles a message" />
            <div className="mt-10"><FlowDiagram nodes={chatbotFlow} label="Chatbot message flow" /></div>
            <div className="mt-16 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-xl font-bold text-ink">Security built in</h3>
                <div className="mt-5"><CheckList cols={1} items={["Prompt injection protections", "Tool access restricted to approved actions", "Output validation", "Knowledge base access controls", "Rate limiting and usage monitoring", "Human escalation", "Privacy-aware conversation retention"]} /></div>
              </div>
              <ChatbotDemo />
            </div>
          </div>
        </section>
      )}
      {isAgents && (
        <section className="py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Know the difference" title="Chatbots, agents and voice agents" />
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[0.95rem]">
                <thead><tr className="border-b-2 border-ink"><th className="py-3 pr-6">Type</th><th className="py-3 pr-6">What it does</th><th className="py-3">Typical use</th></tr></thead>
                <tbody className="text-body">
                  {[
                    ["Traditional chatbot", "Follows scripted rules and menus", "FAQs, simple routing"],
                    ["Generative AI chatbot", "Understands free text and answers from approved knowledge", "Support, product questions"],
                    ["AI agent", "Plans steps and uses approved tools to complete tasks", "Lead qualification, CRM updates, reports"],
                    ["AI voice agent", "Conducts phone conversations using speech recognition and synthesis", "Reception, appointments, reminder calls"],
                    ["Business assistant", "Helps staff query and act on company data by text or voice", "Sales figures, stock checks, workflow help"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-b border-line"><th scope="row" className="py-4 pr-6 font-semibold text-ink">{a}</th><td className="py-4 pr-6">{b}</td><td className="py-4">{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-8 text-body">Looking for a ready product? <Link href="/products/kokila" className="link-arrow">See Kokila AI <Icon name="arrow" className="h-4 w-4" /></Link></p>
          </div>
        </section>
      )}

      {s.examples && (
        <section className={`py-16 lg:py-24 ${isAi || isBot || isAgents ? "border-t border-line" : ""}`}>
          <div className="container-x">
            <SectionHeading eyebrow="Example applications" title="Where this can be applied" />
            <IllustrativeNote />
            <ul data-stagger className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {s.examples.map((e) => <li key={e} className="bg-white p-6 font-semibold text-ink">{e}</li>)}
            </ul>
          </div>
        </section>
      )}

      {s.process && !isAi && (
        <section className="border-y border-line bg-mist py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Implementation" title="How the project runs" />
            <ol className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {s.process.map((p, i) => (
                <li key={p.title} className="bg-white p-6">
                  <span className="font-mono text-xs text-body">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 leading-7 text-body">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section id="enquiry" className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="Start a conversation" title={s.cta} intro="Share what you know today. Technical details are optional; we will ask the right questions in the first call." />
            {related.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow">Related services</p>
                <ul className="mt-4 border-t border-line">
                  {related.map((r) => (
                    <li key={r!.slug} className="border-b border-line">
                      <Link href={`/services/${r!.slug}`} className="group flex items-center justify-between py-3 font-semibold text-ink hover:text-orange-700">{r!.name}<Icon name="arrow" className="h-4 w-4 text-slate-400 group-hover:text-orange-700" /></Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="border border-line p-6 sm:p-8">
            {s.enquiry === "digital_twin" ? <DigitalTwinForm /> : <RequirementForm service={s.name === "Cloud and DevOps" ? "Cloud and DevOps" : s.name} formType={s.enquiry === "ai" ? "ai_project" : s.enquiry === "chatbot" ? "chatbot" : "requirements"} submitLabel={s.cta} />}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: absoluteUrl(`/services/${s.slug}`),
          provider: { "@id": `${site.url}/#organization` },
          areaServed: [{ "@type": "City", name: "Hyderabad" }, { "@type": "Country", name: "India" }],
        }}
      />
    </>
  );
}

/** A visual for the services where one helps explain the result. Scripted or sample data, labelled as such. */
function CloserLook({ slug }: { slug: string }) {
  const looks: Record<string, { title: string; intro: string; visual: React.ReactNode }> = {
    "ai-chatbot-development": {
      title: "Helpful answers, and a *clean handover* to your team",
      intro: "A chatbot should answer what it can from approved information, collect the details your team needs, and pass the conversation to a person when it should.",
      visual: <ChatMockup title="Website assistant" subtitle="Orders, delivery and returns" messages={supportChat} caption="A scripted example of a support conversation with human handover, not a live AI system." />,
    },
    "ai-voice-agents": {
      title: "Calls answered, *appointments booked*",
      intro: "Voice agents handle routine calls in natural conversation and leave a clear record for your team.",
      visual: <ChatMockup variant="voice" title="Kokila Voice · Outbound call" subtitle="Appointment assistance" messages={voiceCall} caption="A scripted example of an appointment call transcript, not a live AI system." />,
    },
    "ai-ml-development": {
      title: "AI that works *inside your business data*",
      intro: "Ask a question in plain language and get an answer from your own systems, with actions that wait for your approval.",
      visual: <ChatMockup title="Business assistant" subtitle="Connected to sales data" messages={assistantChat} caption="A scripted example of a business assistant, not a live AI system." />,
    },
    "generative-ai": {
      title: "Generative AI with *a person in control*",
      intro: "Drafts, summaries and answers grounded in your own information, reviewed before anything leaves the business.",
      visual: <ChatMockup title="Business assistant" subtitle="Connected to sales data" messages={assistantChat} caption="A scripted example of a business assistant, not a live AI system." />,
    },
    "ai-agents": {
      title: "Agents that act, *only where you allow*",
      intro: "An agent can look things up and prepare work across your systems. Anything that matters waits for a person to approve it.",
      visual: <ChatMockup title="Operations agent" subtitle="Approved actions only" messages={assistantChat} caption="A scripted example of an agent workflow, not a live AI system." />,
    },
    "erp-development": {
      title: "Sales, stock and reporting *on one screen*",
      intro: "ERP and CRM software built around how your team already works, so everyone reads from the same numbers.",
      visual: <HubMockup />,
    },
    "crm-development": {
      title: "Every lead, *every follow-up*, in one place",
      intro: "Track enquiries from first contact to quotation and sale, so nothing is lost in inboxes and spreadsheets.",
      visual: <HubMockup />,
    },
    "digital-twin-development": {
      title: "See the machine *without standing next to it*",
      intro: "Live readings, trends and alerts from your equipment in one view. Monitoring and analysis first; control stays behind your safety systems.",
      visual: <TwinMockup />,
    },
    "industry-4-0": {
      title: "Plant data *people can act on*",
      intro: "Connect machines, sensors and existing systems into dashboards and alerts that operations and maintenance teams use every day.",
      visual: <TwinMockup />,
    },
    "iot-industrial-integration": {
      title: "From sensor to *dashboard*, reliably",
      intro: "Industrial protocols, gateways and data pipelines engineered so readings arrive complete, validated and on time.",
      visual: <TwinMockup />,
    },
  };
  const look = looks[slug];
  if (!look) return null;
  return (
    <section className="border-t border-line py-16 lg:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <SectionHeading eyebrow="A closer look" title={look.title} intro={look.intro} />
        <div className="min-w-0">{look.visual}</div>
      </div>
    </section>
  );
}

function TwinDetails() {
  return (
    <>
      <section className="py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="In plain language" title="What a digital twin is, and what it is not" intro="A digital twin is a digital representation of a physical asset, machine, process or system that uses operational data to reflect its state and support monitoring, analysis, simulation or decision-making." />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[0.95rem]">
              <thead><tr className="border-b-2 border-ink"><th className="py-3 pr-6">Term</th><th className="py-3 pr-6">Data connection</th><th className="py-3">What it is</th></tr></thead>
              <tbody className="text-body">
                {[
                  ["Static 3D model", "None", "A visual model of the asset. Useful, but not a twin."],
                  ["Digital simulation", "Scenario inputs", "Models behaviour under assumed conditions."],
                  ["Digital shadow", "One-way, physical to digital", "Reflects live or recent state from real data."],
                  ["Connected digital twin", "Two-way, through approved interfaces", "Reflects state and can send validated requests back, within safety controls."],
                ].map(([a, b, c]) => (
                  <tr key={a} className="border-b border-line"><th scope="row" className="py-4 pr-6 font-semibold text-ink">{a}</th><td className="py-4 pr-6">{b}</td><td className="py-4">{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-mist py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Architecture" title="Monitoring data flow" />
          <div className="mt-10"><FlowDiagram nodes={twinFlow} label="Monitoring data flow from machine to digital twin" /></div>
          <h3 className="mt-16 text-xl font-bold text-ink">Approved bidirectional integration</h3>
          <p className="mt-2 max-w-3xl text-body">Only where the project scope and the equipment owner approve control requests. Physical machinery control always requires industrial safety systems, engineering validation and authorised integration. Website software or AI never operates machinery directly.</p>
          <div className="mt-8"><FlowDiagram nodes={twinControlFlow} label="Validated control request flow" /></div>
          <p className="mt-10 text-sm text-body">Protocols are chosen per project from REST, WebSocket, MQTT, OPC UA, Modbus TCP, vendor gateway APIs and event-driven messaging, based on the equipment, latency needs, network and vendor documentation.</p>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Scope" title="What Manima delivers" />
            <div className="mt-8"><CheckList cols={2} items={["Backend software", "Frontend dashboards", "Database architecture", "API development", "Device data integration", "Digital state management", "User management", "Reporting", "AI/ML integration", "Deployment and testing"]} /></div>
          </div>
          <div>
            <SectionHeading eyebrow="With specialist partners" title="What we coordinate with others" />
            <p className="mt-6 text-body">These need qualified specialists. We work alongside your engineering team or approved partners rather than offering them as Manima services.</p>
            <ul className="mt-6 grid gap-2 text-ink sm:grid-cols-2">
              {["Machinery manufacturing", "Electrical engineering", "PLC programming", "Hardware certification", "Mechanical engineering", "Safety-critical controls", "Advanced 3D asset creation", "VR, Unreal or Unity content production"].map((x) => (
                <li key={x} className="border-b border-line pb-2 text-[0.95rem]">{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-mist py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Predictive maintenance" title="Adding AI to industrial data" intro="With enough good historical data, machine learning can support equipment anomaly detection, sensor trend analysis, maintenance forecasting and failure-risk estimation. Results depend on data quality, model validation and review by domain engineers; we do not guarantee prediction accuracy or equipment safety." />
        </div>
      </section>
    </>
  );
}
