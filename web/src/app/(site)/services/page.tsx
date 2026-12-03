import Link from "next/link";
import type { Metadata } from "next";
import { categories, servicesIn } from "@/content/services";
import { PageHero, CtaBand } from "@/components/ui";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Software, AI and Digital Transformation Services",
  description: "Custom software, ERP and CRM, AI/ML, generative AI, chatbots, AI agents, Digital Twin, Industry 4.0, automation and cloud services from Manima, Hyderabad.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Services" intro="One engineering team across software, artificial intelligence and digital transformation. Choose a service, or describe the problem and we will recommend the approach." crumbs={[{ label: "Services", href: "/services" }]}>
        <Link href="/submit-requirements" className="btn btn-primary">Submit Your Requirements</Link>
      </PageHero>
      {categories.map((c, i) => (
        <section key={c.id} className={`py-16 lg:py-20 ${i % 2 ? "border-y border-line bg-mist" : ""}`}>
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="font-mono text-xs text-body">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display mt-2 text-[2rem] text-ink">{c.label}</h2>
              <p className="mt-3 text-body">{c.blurb}</p>
            </div>
            <ul className="border-t border-line">
              {servicesIn(c.id).map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link href={`/services/${s.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_1.4fr_auto] sm:items-center sm:gap-6">
                    <span className="text-lg font-bold text-ink group-hover:text-orange-700">{s.name}</span>
                    <span className="text-body">{s.summary}</span>
                    <Icon name="arrow" className="hidden h-4 w-4 text-slate-400 group-hover:text-orange-700 sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
