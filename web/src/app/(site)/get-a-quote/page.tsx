import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { RequirementForm } from "@/components/forms/Forms";
import { RequirementsAside } from "@/components/RequirementsAside";

export const metadata: Metadata = {
  title: "Get a Quote for Software or AI Development",
  description: "Request a quotation from Manima AI-Tech Solutions for custom software, ERP, CRM, AI/ML, chatbot or Digital Twin development.",
  alternates: { canonical: "/get-a-quote" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Quotation" title="Get a quote" intro="We prepare a written scope and phased estimate after understanding the requirement. Start here; we will follow up with any questions." crumbs={[{ label: "Get a Quote", href: "/get-a-quote" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="border border-line p-6 sm:p-10"><RequirementForm formType="quote" submitLabel="Request Quotation" /></div>
          <RequirementsAside />
        </div>
      </section>
    </>
  );
}
