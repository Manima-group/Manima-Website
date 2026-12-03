import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { DemoForm } from "@/components/forms/Forms";
import { RequirementsAside } from "@/components/RequirementsAside";

export const metadata: Metadata = {
  title: "Request a Product Demo",
  description: "Request a demo of Kokila AI, Manima Hub or GYM OS from Manima AI-Tech Solutions.",
  alternates: { canonical: "/request-demo" },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Demo" title="Request a product demo" crumbs={[{ label: "Request a Demo", href: "/request-demo" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="border border-line p-6 sm:p-10"><DemoForm product={product} /></div>
          <RequirementsAside />
        </div>
      </section>
    </>
  );
}
