import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { training } from "@/content/company";
import { PageHero, SectionHeading, CheckList } from "@/components/ui";
import { TrainingForm } from "@/components/forms/Forms";

export function generateStaticParams() {
  return training.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = training.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: `/training/${t.slug}` } };
}

export default async function TrainingDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = training.find((x) => x.slug === slug);
  if (!t) notFound();
  const type = t.slug === "corporate" ? "Corporate" : t.slug === "college" ? "College" : "Workshop";
  return (
    <>
      <PageHero eyebrow="Training" title={t.h1} intro={t.intro} crumbs={[{ label: "Training", href: "/training" }, { label: t.name, href: `/training/${t.slug}` }]}>
        <a href="#enquiry" className="btn btn-primary">Send a Training Enquiry</a>
      </PageHero>
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <SectionHeading eyebrow="Topics" title="What participants learn" />
            <div className="mt-8"><CheckList items={t.topics} /></div>
          </div>
          <div>
            <SectionHeading eyebrow="Formats" title="How it runs" />
            <ul className="mt-8 space-y-3">{t.formats.map((f) => <li key={f} className="border-l-2 border-orange-600 pl-4 text-ink">{f}</li>)}</ul>
          </div>
        </div>
      </section>
      <section id="enquiry" className="border-t border-line bg-mist py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Enquiry" title={`Plan your ${t.name.toLowerCase()}`} />
          <div className="border border-line bg-white p-6 sm:p-8"><TrainingForm type={type} /></div>
        </div>
      </section>
    </>
  );
}
