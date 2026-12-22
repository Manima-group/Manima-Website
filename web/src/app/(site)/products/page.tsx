import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/content/company";
import { PageHero, CtaBand } from "@/components/ui";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Products: Kokila AI, Manima Hub, Gymozo, Manima One, Aakshara",
  description: "Software products by Manima AI-Tech Solutions: Kokila AI voice and business assistant, Manima Hub client and project management, Gymozo gym management, Manima One CRM and ERP, and Aakshara school and college management.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Products" title="Manima products" intro="Software we design, build and operate ourselves, based on problems we see repeatedly in client work." crumbs={[{ label: "Products", href: "/products" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-x border-t border-line">
          {products.map((p) => (
            <article key={p.slug} className="grid gap-6 border-b border-line py-10 lg:grid-cols-[1fr_1.5fr_auto] lg:items-center lg:gap-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-body">{p.category}</p>
                <h2 className="display mt-2 text-[2.2rem] text-ink">{p.name}</h2>
                <p className="italic text-navy-900">{p.tagline}</p>
              </div>
              <p className="text-lg leading-8 text-body">{p.description}</p>
              <Link href={`/products/${p.slug}`} className="btn btn-secondary">{p.status === "Coming Soon" ? "Register interest" : `About ${p.name}`} <Icon name="arrow" className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Need something these products don't cover?" text="We also build custom software and SaaS products for clients." />
    </>
  );
}
