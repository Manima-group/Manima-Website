import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ConsultationForm } from "@/components/forms/Forms";
import { RequirementsAside } from "@/components/RequirementsAside";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Book a consultation with Manima AI-Tech Solutions about software, AI, automation or Digital Twin projects. Video, phone or in person in Hyderabad.",
  alternates: { canonical: "/book-consultation" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Consultation" title="Book a consultation" intro="Pick a preferred date and time. We will confirm the slot by email or phone." crumbs={[{ label: "Book a Consultation", href: "/book-consultation" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="border border-line p-6 sm:p-10"><ConsultationForm /></div>
          <RequirementsAside />
        </div>
      </section>
    </>
  );
}
