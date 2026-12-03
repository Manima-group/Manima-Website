import { PageHero } from "./ui";

export function LegalPage({ title, slug, updated, children }: { title: string; slug: string; updated: string; children: React.ReactNode }) {
  const reviewed = process.env.NEXT_PUBLIC_LEGAL_REVIEWED === "true";
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={`Last updated ${updated}.`} crumbs={[{ label: title, href: `/${slug}` }]} />
      <section className="py-16">
        <div className="container-x max-w-3xl">
          {!reviewed && (
            <p className="mb-8 border-l-2 border-orange-600 bg-orange-50 p-4 text-sm text-ink">Draft pending legal review. This text will be finalised before the website goes live.</p>
          )}
          <div className="prose-manima">{children}</div>
        </div>
      </section>
    </>
  );
}
