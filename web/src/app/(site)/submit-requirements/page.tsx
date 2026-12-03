import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { RequirementForm } from "@/components/forms/Forms";
import { RequirementsAside } from "@/components/RequirementsAside";

export const metadata: Metadata = {
  title: "Submit Your Project Requirements",
  description: "Describe your software, AI, chatbot or Digital Twin requirement. Manima AI-Tech Solutions replies within one business day.",
  alternates: { canonical: "/submit-requirements" },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Requirements" title="Submit your requirements" intro="The more you share, the more useful our first reply. Only the marked fields are required; extra questions appear for AI, chatbot and Digital Twin projects." crumbs={[{ label: "Submit Requirements", href: "/submit-requirements" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="border border-line p-6 sm:p-10"><RequirementForm service={service} /></div>
          <RequirementsAside />
        </div>
      </section>
    </>
  );
}
