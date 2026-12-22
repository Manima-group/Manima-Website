import Link from "next/link";
import type { Metadata } from "next";
import { publishedCaseStudies } from "@/content/company";
import { PageHero, SectionHeading, CtaBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Work and Case Studies",
  description: "Projects and products delivered by Manima AI-Tech Solutions across inventory, ERP, AI training and business software.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudies() {
  const cases = publishedCaseStudies();
  return (
    <>
      <PageHero eyebrow="Our work" title="Our work" intro="We publish client case studies only with the client's written permission, and we label each one as delivered, ongoing or proposed." crumbs={[{ label: "Our Work", href: "/case-studies" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-x">
          {cases.length === 0 ? (
            <div className="grid gap-10 lg:grid-cols-2">
              <SectionHeading title="Case studies are being prepared." intro="We are confirming publication permissions with our clients. In the meantime, we are happy to walk you through relevant work on a call, and to share references where clients have agreed." />
              <div className="border border-line p-8">
                <p className="font-semibold text-ink">See our own products</p>
                <p className="mt-2 text-body">Kokila AI, Manima Hub, Manima One, Aakshara and Gymozo show how we design and run software.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/products" className="btn btn-secondary">View products</Link>
                  <Link href="/book-consultation" className="btn btn-primary">Book a Consultation</Link>
                </div>
              </div>
            </div>
          ) : (
            <ul data-stagger className="grid gap-px border border-line bg-line md:grid-cols-3">
              {cases.map((c) => (
                <li key={c.slug} className="bg-white p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-body">{c.category}</p>
                  <h2 className="mt-3 text-xl font-bold text-ink">{c.client}</h2>
                  <p className="mt-1 text-sm text-orange-700">{c.status}</p>
                  <ul className="mt-4 space-y-1 text-sm text-body">{c.scope.map((s) => <li key={s}>{s}</li>)}</ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
