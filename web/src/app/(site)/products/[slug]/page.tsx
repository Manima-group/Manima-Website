import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/content/company";
import { PageHero, SectionHeading, CheckList, JsonLd } from "@/components/ui";
import { DemoForm } from "@/components/forms/Forms";
import { site, absoluteUrl } from "@/content/site";
import { ChatMockup } from "@/components/ChatMockup";
import { HubMockup, GymMockup } from "@/components/Mockups";
import { voiceCall, assistantChat } from "@/content/demos";

const screenshots: Record<string, string> = {
  "manima-one": "/images/product-manima-one.webp",
  aakshara: "/images/product-aakshara.webp",
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: `/products/${p.slug}` }, openGraph: { title: p.metaTitle, description: p.metaDescription } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const soon = p.status === "Coming Soon";
  return (
    <>
      <PageHero eyebrow={p.category} title={p.name} intro={`${p.tagline} ${p.description}`} crumbs={[{ label: "Products", href: "/products" }, { label: p.name, href: `/products/${p.slug}` }]}>
        <a href="#demo" className="btn btn-primary">{p.cta}</a>
        {soon && <span className="inline-flex items-center rounded-[3px] border border-orange-200 bg-white px-3 text-sm font-semibold text-orange-700">Coming soon</span>}
      </PageHero>

      {!soon && (
        <section className="border-b border-line py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="A closer look" title={`Inside *${p.name}*`} intro={screenshots[p.slug] ? "A screen from the product. In the demo, Team Manima walks you through it with your own use case." : "An illustrative look at the product. The demo walks you through the real screens with your own use case."} />
            <div className={`mt-10 grid gap-8 ${p.slug === "kokila" ? "lg:grid-cols-2" : "lg:max-w-4xl"}`}>
              {p.slug === "kokila" && (
                <>
                  <ChatMockup variant="voice" title="Kokila Voice · Outbound call" subtitle="Appointment assistance" messages={voiceCall} caption="A scripted example of a call transcript, not a live AI system." />
                  <ChatMockup title="Kokila Business Assistant" subtitle="Connected to sales data" messages={assistantChat} caption="A scripted example of the business assistant, not a live AI system." />
                </>
              )}
              {p.slug === "manima-hub" && <HubMockup />}
              {p.slug === "gymozo" && <GymMockup />}
              {screenshots[p.slug] && (
                <figure>
                  <Image src={screenshots[p.slug]} alt={`${p.name} dashboard with sample data`} width={1440} height={900} className="h-auto w-full border border-line" />
                  <figcaption className="mt-3 text-sm text-body">{p.name} dashboard, shown with sample data.</figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>
      )}

      {p.groups.length > 0 && (
        <section className="py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Capabilities" title={`What ${p.name} does`} />
            <div className={`mt-10 grid gap-12 ${p.groups.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {p.groups.map((g) => (
                <div key={g.title}>
                  {p.groups.length > 1 && <h3 className="mb-5 text-xl font-bold text-ink">{g.title}</h3>}
                  <CheckList cols={p.groups.length > 1 ? 1 : 2} items={g.items} />
                </div>
              ))}
            </div>
            {p.audience && (
              <p className="mt-10 text-body"><span className="font-semibold text-ink">Built for: </span>{p.audience.join(", ")}.</p>
            )}
          </div>
        </section>
      )}

      <section id="demo" className="border-t border-line bg-mist py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow={soon ? "Register interest" : "Demo"} title={soon ? `Be the first to hear about ${p.name}` : p.cta} intro={soon ? "Leave your details and we will contact you when details are announced." : "Tell us about your business and we will arrange a walkthrough with the team."} />
          <div className="border border-line bg-white p-6 sm:p-8"><DemoForm product={p.name} /></div>
        </div>
      </section>
      {!soon && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: p.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: p.metaDescription, url: absoluteUrl(`/products/${p.slug}`), publisher: { "@id": `${site.url}/#organization` } }} />
      )}
    </>
  );
}
