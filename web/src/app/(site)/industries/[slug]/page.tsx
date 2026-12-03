import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { industries, getIndustry, getProduct } from "@/content/company";
import { getService } from "@/content/services";
import { PageHero, SectionHeading, IllustrativeNote, CtaBand } from "@/components/ui";
import { Icon } from "@/components/Icon";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  const title = `Software and AI Solutions for ${i.name}`;
  return { title, description: `${i.intro} Services, products and example applications from Manima AI-Tech Solutions, Hyderabad.`, alternates: { canonical: `/industries/${i.slug}` } };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = getIndustry((await params).slug);
  if (!i) notFound();
  const svc = i.services.map(getService).filter(Boolean);
  const prods = i.products.map(getProduct).filter(Boolean);
  return (
    <>
      <PageHero eyebrow="Industries" title={`Software and AI for ${i.name}`} intro={i.intro} crumbs={[{ label: "Industries", href: "/industries" }, { label: i.name, href: `/industries/${i.slug}` }]}>
        <Link href={`/submit-requirements?industry=${encodeURIComponent(i.name)}`} className="btn btn-primary">Discuss Your {i.name} Project</Link>
      </PageHero>
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-3">
          <div>
            <SectionHeading eyebrow="Common challenges" title="What we hear" />
            <ul className="mt-6 space-y-3">{i.challenges.map((c) => <li key={c} className="border-l-2 border-orange-600 pl-4 text-ink">{c}</li>)}</ul>
          </div>
          <div>
            <SectionHeading eyebrow="Services" title="How we help" />
            <ul className="mt-6 border-t border-line">
              {svc.map((s) => (
                <li key={s!.slug} className="border-b border-line"><Link href={`/services/${s!.slug}`} className="group flex items-center justify-between py-3 font-semibold text-ink hover:text-orange-700">{s!.name}<Icon name="arrow" className="h-4 w-4 text-slate-400 group-hover:text-orange-700" /></Link></li>
              ))}
              {prods.map((p) => (
                <li key={p!.slug} className="border-b border-line"><Link href={`/products/${p!.slug}`} className="group flex items-center justify-between py-3 font-semibold text-ink hover:text-orange-700">{p!.name} <span className="text-xs font-normal text-body">Product</span></Link></li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Example applications" title="Use cases" />
            <ul className="mt-6 space-y-3">{i.useCases.map((u) => <li key={u} className="flex gap-2 text-ink"><Icon name="check" className="mt-0.5 h-5 w-5 flex-none text-orange-700" />{u}</li>)}</ul>
            <IllustrativeNote />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
