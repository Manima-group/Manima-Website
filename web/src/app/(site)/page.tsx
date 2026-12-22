import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { SectionHeading, CheckList, IllustrativeNote, JsonLd, DropText } from "@/components/ui";
import { ChatMockup } from "@/components/ChatMockup";
import { HubMockup, GymMockup } from "@/components/Mockups";
import { leadChat } from "@/content/demos";
import { Founders } from "@/components/Founders";
import { Testimonials } from "@/components/Testimonials";
import { FlowDiagram, twinFlow } from "@/components/Diagrams";
import { QuickEnquiry } from "@/components/forms/QuickEnquiry";
import { products, industries, faqs, publishedCaseStudies, clientLogos, training } from "@/content/company";
import { site } from "@/content/site";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: { absolute: "Manima AI-Tech Solutions | Software, AI and Digital Twin Engineering, Hyderabad" },
  description:
    "Custom software, AI/ML applications, AI chatbots and agents, Digital Twin and Industry 4.0 integration, ERP and CRM, and corporate AI training from Hyderabad, India.",
  alternates: { canonical: "/" },
};

const divisions = [
  { n: "01", title: "Software Engineering", text: "Custom business applications, websites, e-commerce, mobile apps, ERP and CRM.", href: "/services/custom-software-development", icon: "code" },
  { n: "02", title: "Artificial Intelligence and Machine Learning", text: "Predictive analytics, NLP, document processing, generative AI and model deployment.", href: "/services/ai-ml-development", icon: "brain" },
  { n: "03", title: "Digital Twin and Industry 4.0", text: "Industrial data integration, monitoring dashboards and connected 3D or VR environments.", href: "/services/digital-twin-development", icon: "twin" },
  { n: "04", title: "Business Automation", text: "Workflow, reporting, document and n8n automation, and API integration between systems.", href: "/services/business-automation", icon: "flow" },
  { n: "05", title: "SaaS Product Development", text: "Our own products, Kokila AI, Manima Hub, Manima One, Aakshara and Gymozo, and SaaS builds for clients.", href: "/products", icon: "box" },
  { n: "06", title: "Corporate and College Training", text: "Practical AI, automation and software training for employees, students and faculty.", href: "/training", icon: "teach" },
];

const challenges = [
  ["Operations run on spreadsheets and WhatsApp", "A role-based application or ERP that holds one version of the truth."],
  ["Enquiries get lost before anyone follows up", "A CRM pipeline fed directly by your website, phone and chat channels."],
  ["Staff answer the same questions every day", "A chatbot or voice agent that answers from approved information and hands over when needed."],
  ["Machine data never leaves the shop floor", "Industrial data integration with dashboards and a digital view of your equipment."],
  ["Reports take hours to prepare", "Automated data collection and reporting, with AI where it genuinely helps."],
  ["An AI idea never moved past the pilot", "Python engineering that turns a model into a tested, monitored service."],
];

const aiItems = [
  ["AI/ML software", "Prediction, classification and anomaly detection inside your applications.", "/services/ai-ml-development"],
  ["AI chatbots", "Support and lead capture from approved knowledge, with human handoff.", "/services/ai-chatbot-development"],
  ["AI agents", "Assistants that complete approved tasks across your CRM and ERP.", "/services/ai-agents"],
  ["Generative AI", "RAG, knowledge assistants and structured document extraction.", "/services/generative-ai"],
  ["Predictive analytics", "Demand, inventory and maintenance forecasting from your history.", "/services/ai-ml-development"],
  ["Business automation", "Reports, documents and workflows that run without manual effort.", "/services/business-automation"],
];

const glance = [
  { value: services.length, suffix: "", label: "Services across software, AI and Digital Twin" },
  { value: products.length, suffix: "", label: "Software products of our own" },
  { value: industries.length, suffix: "", label: "Industries we build for" },
  { value: 2, suffix: "", label: "Founders you work with directly" },
];

const processSteps = [
  ["Understand", "A conversation about the problem, users and current tools."],
  ["Define", "Written scope, modules, integrations and a phased estimate."],
  ["Build", "Short iterations with working software you can review."],
  ["Test", "Functional, integration and acceptance testing."],
  ["Deploy", "Release, documentation and handover."],
  ["Support", "Maintenance and improvement as you grow."],
];

export default function HomePage() {
  const cases = publishedCaseStudies();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="blueprint" />
        <div className="container-x relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-28">
          <div className="hero-rise">
            <p className="inline-flex items-center gap-2 border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange-600" />
              Hyderabad, India · Software, AI and Digital Transformation
            </p>
            <h1 className="display mt-7 text-[2.75rem] text-ink sm:text-[3.9rem] lg:text-[4.75rem]">
              <DropText text="Engineering Technology." /> <span className="text-orange-700"><DropText text="*Solving Business Problems.*" start={2} /></span>
            </h1>
            <p className="lede mt-7 max-w-2xl">
              Manima AI-Tech Solutions helps businesses <strong className="em-strong">build intelligent software</strong>, <strong className="em-strong">automate operations</strong> and <strong className="em-strong">connect physical and digital environments</strong> through custom applications, AI/ML, Digital Twin technologies and enterprise integrations.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/submit-requirements" className="btn btn-primary">
                Discuss Your Project <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn btn-secondary">Explore Our Solutions</Link>
            </div>
            <dl className="mt-12 grid max-w-2xl grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-sm text-body">Based in</dt>
                <dd className="mt-1 font-semibold text-ink">Hyderabad, Telangana</dd>
              </div>
              <div>
                <dt className="text-sm text-body">Working with</dt>
                <dd className="mt-1 font-semibold text-ink">Clients across India and abroad</dd>
              </div>
              <div>
                <dt className="text-sm text-body">Engineering core</dt>
                <dd className="mt-1 font-semibold text-ink">Python, AI/ML and full-stack</dd>
              </div>
            </dl>
          </div>

          <aside aria-label="What we build" className="hero-aside on-dark self-start bg-navy-900 text-white mock">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <p className="text-sm font-semibold text-white">What we build</p>
              <span className="font-mono text-xs text-orange-200">06 practices</span>
            </div>
            <ul>
              {divisions.map((d) => (
                <li key={d.n} className="border-b border-white/10 last:border-b-0">
                  <Link href={d.href} className="group flex items-start gap-4 px-6 py-4 hover:bg-white/5">
                    <span className="card-index !text-orange-500 pt-0.5">{d.n}</span>
                    <span className="flex-1">
                      <span className="block font-semibold text-white group-hover:text-orange-200">{d.title}</span>
                    </span>
                    <Icon name="arrow" className="mt-1 h-4 w-4 text-white/40 group-hover:text-orange-500" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/10 bg-white/5 px-6 py-5 text-sm text-white/75">
              Prefer to talk first? Call <a href={site.phoneHref} className="font-semibold text-white hover:text-orange-200">{site.phone}</a> or message us on{" "}
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-orange-200">WhatsApp</a>.
            </div>
          </aside>
        </div>
      </section>

      {/* At a glance: true figures only, counted from the site content */}
      <section aria-label="Manima at a glance" className="border-b border-line">
        <div className="container-x">
          <ul className="grid grid-cols-2 lg:grid-cols-4" data-draw>
            {glance.map((g, i) => (
              <li key={g.label} className={`group py-8 pr-4 sm:py-10 ${i % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`} style={{ ["--i" as string]: i }}>
                <p className="display text-[2.6rem] leading-none text-ink sm:text-[3.2rem]">
                  <span className="stat-num" data-count={g.value}>{g.value}</span>
                  {g.suffix && <span className="text-orange-700">{g.suffix}</span>}
                </p>
                <span aria-hidden="true" className="stat-line mt-4 block h-0.5 w-10 bg-orange-600 transition-[width] duration-300 group-hover:w-16" />
                <p className="mt-3 text-[0.92rem] leading-6 text-body">{g.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approved client logos (hidden until approved) */}
      {clientLogos.length > 0 && (
        <section aria-label="Clients" className="border-b border-line py-10">
          <div className="container-x flex flex-wrap items-center justify-center gap-10">
            {clientLogos.map((l) => (
              <Image key={l.name} src={l.src} alt={l.name} width={140} height={48} className="h-10 w-auto grayscale" />
            ))}
          </div>
        </section>
      )}

      {/* Business challenges */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Business problems we solve" title="Most technology problems are *business problems* first." intro="We start with what is slowing the business down, then choose the technology. Here are the situations we are asked to fix most often." />
          <div className="mt-14 grid border-t border-line lg:grid-cols-2">
            {challenges.map(([problem, solution], i) => (
              <div key={problem} className={`group grid grid-cols-[auto_1fr] gap-x-5 border-b border-line py-8 transition-colors duration-300 hover:bg-orange-50/60 ${i % 2 === 0 ? "lg:pr-10" : "lg:border-l lg:pl-10"}`}>
                <span className="card-index pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                <div className="grid gap-2 sm:grid-cols-[1fr_1fr] sm:gap-8">
                  <p className="font-semibold text-ink">{problem}</p>
                  <p className="flex gap-2 text-body"><Icon name="arrow" className="mt-1.5 h-4 w-4 flex-none text-orange-700 transition-transform duration-300 group-hover:translate-x-1" /><span><span className="sr-only">Solution: </span>{solution}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="border-y border-line bg-mist py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our divisions" title="Six practices, *one engineering team.*" />
            <Link href="/services" className="link-arrow">View all services <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div data-stagger className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d) => (
              <Link key={d.n} href={d.href} className="group card-hover flex flex-col bg-white p-8 lg:p-10">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center border border-orange-200 bg-orange-50 text-orange-700 transition-colors duration-300 group-hover:border-orange-700 group-hover:bg-orange-700 group-hover:text-white"><Icon name={d.icon} className="h-6 w-6" /></span>
                  <span className="card-index">{d.n}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-ink group-hover:text-orange-700">{d.title}</h3>
                <p className="mt-3 flex-1 leading-7 text-body">{d.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-orange-700">Learn more <Icon name="arrow" className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Twin */}
      <section className="on-dark relative overflow-hidden bg-navy-900 py-24 text-white lg:py-32">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <SectionHeading eyebrow="Digital Twin and Industry 4.0" title="Bridging the *Physical and Digital* Worlds" />
            <div className="lede">
              <p>
                A digital twin is a <strong className="font-semibold text-white">digital representation of a physical asset</strong>, machine or process that uses operational data to reflect its state, so teams can <strong className="font-semibold text-white">monitor, analyse and simulate</strong> without standing next to the equipment.
              </p>
              <p className="mt-4">
                Manima builds the software layer: data integration, backend services, APIs, dashboards and the connection to 3D or VR environments.
              </p>
            </div>
          </div>
          <div className="mt-16 border border-white/10 bg-white/[0.04] p-4 sm:p-8">
            <div className="text-ink"><FlowDiagram nodes={twinFlow} label="How data flows from a physical asset to its digital twin" /></div>
            <p className="mt-6 text-sm leading-6 text-white/70">
              Control of physical machinery always remains behind industrial safety systems, engineering validation and vendor-approved interfaces. Hardware, PLC programming and safety controls are delivered with qualified specialist partners.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/services/digital-twin-development" className="btn btn-primary">Discuss Your Digital Twin Project</Link>
            <Link href="/services/industry-4-0" className="btn btn-ghost-light">Industry 4.0 software</Link>
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="border-y border-line bg-mist py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Artificial intelligence" title="Intelligence *Built Into* Your Business" intro="AI is most valuable when it sits inside the software people already use. We engineer AI features as reliable, tested services, not experiments." />
          <div data-stagger className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {aiItems.map(([t, d, href]) => (
              <Link key={t} href={href} className="group card-hover bg-white p-7 hover:bg-orange-50">
                <h3 className="text-lg font-bold text-ink group-hover:text-orange-700">{t}</h3>
                <p className="mt-2 leading-7 text-body">{d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbots and automation */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading eyebrow="AI chatbots and automation" title="Answer customers faster. *Capture every enquiry.*" intro="Chatbots and voice agents that respond from your approved information, collect the details your team needs and hand over to a person when the conversation calls for it." />
            <div className="mt-8"><CheckList cols={1} items={["Website, WhatsApp and internal assistants", "Lead qualification straight into your CRM", "Human handoff and conversation logs", "Workflow automation with n8n and APIs"]} /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/ai-chatbot-development" className="btn btn-primary">Build an AI Chatbot</Link>
              <Link href="/services/business-automation" className="btn btn-secondary">Business automation</Link>
            </div>
          </div>
          <ChatMockup title="Kokila · Website assistant" subtitle="Replies from approved information" messages={leadChat} caption="A scripted example of a lead-qualification conversation, not a live AI system." />
        </div>
      </section>

      {/* Products */}
      <section className="border-y border-line bg-mist py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Manima products" title="Software we *build and run* ourselves." />
            <Link href="/products" className="link-arrow">All products <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold text-ink">Manima Hub <span className="font-normal text-body">· Clients and projects</span></p>
              <HubMockup />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-ink">Gymozo <span className="font-normal text-body">· Gym management</span></p>
              <GymMockup />
            </div>
          </div>
          <div data-stagger className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group card-hover flex flex-col bg-white p-7 hover:bg-orange-50 md:last:col-span-2 lg:last:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-body">{p.category}</p>
                <h3 className="display mt-4 text-[1.8rem] text-ink group-hover:text-orange-700">{p.name}</h3>
                <p className="mt-1 text-sm italic text-navy-900">{p.tagline}</p>
                <p className="mt-4 flex-1 leading-7 text-body">{p.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-orange-700">
                  {p.status === "Coming Soon" ? "Coming soon" : p.cta} <Icon name="arrow" className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="Industries" title="Built for the way *your sector* works." intro="Common challenges, the services that address them, and the products that fit." />
          <ul className="grid border-t border-line sm:grid-cols-2">
            {industries.map((ind) => (
              <li key={ind.slug} className="border-b border-line sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                <Link href={`/industries/${ind.slug}`} className="group flex items-center justify-between py-4 font-semibold text-ink hover:text-orange-700">
                  {ind.name} <Icon name="arrow" className="h-4 w-4 text-slate-400 group-hover:text-orange-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Case studies (approved only) */}
      {cases.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="container-x">
            <SectionHeading eyebrow="Our work" title="Selected projects" />
            <ul data-stagger className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
              {cases.map((c) => (
                <li key={c.slug} className="bg-white p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-body">{c.category}</p>
                  <h3 className="mt-3 text-xl font-bold text-ink">{c.client}</h3>
                  <p className="mt-2 text-sm text-body">Status: {c.status}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="border-y border-line bg-navy-900 py-20 text-white lg:py-28">
        <div className="container-x">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-200">How we deliver</p>
          <h2 className="display mt-3 max-w-3xl text-[2rem] sm:text-[2.5rem]"><DropText text="A clear process from first conversation to *support.*" /></h2>
          <ol className="timeline relative mt-14 grid gap-8 pl-10 lg:grid-cols-6 lg:gap-6 lg:pl-0 lg:pt-12" data-draw>
            <span aria-hidden="true" className="draw-line absolute bottom-3 left-[11px] top-3 w-px bg-orange-200/60 lg:bottom-auto lg:left-3 lg:right-3 lg:top-[11px] lg:h-px lg:w-auto" />
            {processSteps.map(([t, d], i) => (
              <li key={t} className="group relative" style={{ ["--i" as string]: i }}>
                <span aria-hidden="true" className="timeline-dot absolute -left-10 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-orange-200 bg-navy-900 lg:-top-12 lg:left-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-200" />
                </span>
                <span className="font-mono text-xs text-orange-200">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold transition-colors group-hover:text-orange-200">{t}</h3>
                <p className="mt-2 text-[0.95rem] leading-6 text-white/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Founders */}
      <section className="py-24 lg:py-32" aria-labelledby="founders-heading">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow">Leadership</p>
            <h2 id="founders-heading" className="display mt-3 text-[2rem] text-ink sm:text-[2.5rem]"><DropText text="Meet the *Founders*" /></h2>
            <p className="mt-5 text-lg leading-8 text-body">Manima is led by engineers who still design and build. You speak directly with the people responsible for your project.</p>
          </div>
          <div className="mt-12"><Founders /></div>
        </div>
      </section>

      {/* Training */}
      <section className="border-y border-line bg-mist py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Training" title="Practical AI and *software training.*" intro="Hands-on programmes for companies and colleges, taught by practising engineers." />
          <div data-stagger className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-2">
            {training.filter((t) => t.slug !== "ai-workshops").map((t) => (
              <div key={t.slug} className="bg-white p-8">
                <h3 className="text-2xl font-bold text-ink">{t.name}</h3>
                <p className="mt-3 leading-7 text-body">{t.intro}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-2 text-[0.95rem] text-ink sm:grid-cols-2">
                  {t.topics.slice(0, 6).map((x) => (
                    <li key={x} className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 flex-none text-orange-700" />{x}</li>
                  ))}
                </ul>
                <Link href={`/training/${t.slug}`} className="link-arrow mt-7">{t.name} programmes <Icon name="arrow" className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (approved only) */}
      <Testimonials />

      {/* FAQ */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
          <div className="border-t border-line">
            {faqs.map((f) => (
              <details key={f.q} className="faq group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink hover:text-orange-700">
                  {f.q}
                  <Icon name="chevron" className="h-5 w-5 flex-none transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-6 leading-7 text-body">{f.a}</p>
              </details>
            ))}
          </div>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-orange-50" aria-labelledby="final-cta">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:py-24">
          <div>
            <h2 id="final-cta" className="display text-[2.2rem] text-ink sm:text-[2.8rem]"><DropText text="Your Business Challenge. *Our Technology Solution.*" /></h2>
            <p className="mt-5 text-lg leading-8 text-body">Tell us what you want to improve. We reply within one business day with questions or a suggested next step. No obligation.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/submit-requirements" className="btn btn-primary">Submit Your Requirements</Link>
              <Link href="/book-consultation" className="btn btn-secondary">Book a Consultation</Link>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" data-track="whatsapp_click">
                <Icon name="whatsapp" className="h-5 w-5" /> Talk to Us on WhatsApp
              </a>
            </div>
            <dl className="mt-10 space-y-3 text-[0.95rem]">
              <div className="flex gap-3"><Icon name="mail" className="h-5 w-5 text-orange-700" /><dt className="sr-only">Email</dt><dd><a href={`mailto:${site.email}`} className="hover:text-orange-700">{site.email}</a></dd></div>
              <div className="flex gap-3"><Icon name="phone" className="h-5 w-5 text-orange-700" /><dt className="sr-only">Phone</dt><dd><a href={site.phoneHref} className="hover:text-orange-700">{site.phone}</a></dd></div>
              <div className="flex gap-3"><Icon name="pin" className="h-5 w-5 text-orange-700" /><dt className="sr-only">Location</dt><dd>Hyderabad, Telangana, India</dd></div>
            </dl>
          </div>
          <div className="border border-line bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold text-ink">Quick enquiry</h3>
            <p className="mt-1 text-sm text-body">Takes under a minute.</p>
            <div className="mt-6"><QuickEnquiry source="home_final_cta" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
