import Link from "next/link";
import type { Metadata } from "next";
import { training } from "@/content/company";
import { PageHero, SectionHeading } from "@/components/ui";
import { TrainingForm } from "@/components/forms/Forms";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Corporate and College AI Training in Hyderabad",
  description: "Practical generative AI, prompt engineering, automation, Python and machine learning training for companies and colleges, by Manima AI-Tech Solutions.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return (
    <>
      <PageHero eyebrow="Training" title="Corporate and college technology training" intro="Hands-on programmes taught by practising engineers. Participants build and use real tools during the sessions." crumbs={[{ label: "Training", href: "/training" }]}>
        <a href="#enquiry" className="btn btn-primary">Send a Training Enquiry</a>
      </PageHero>
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-px border border-line bg-line lg:grid-cols-3">
          {training.map((t) => (
            <div key={t.slug} className="flex flex-col bg-white p-8">
              <h2 className="text-2xl font-bold text-ink">{t.name}</h2>
              <p className="mt-3 flex-1 leading-7 text-body">{t.intro}</p>
              <Link href={`/training/${t.slug}`} className="link-arrow mt-6">View topics <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          ))}
        </div>
        <p className="container-x mt-6 text-sm text-body">Programmes are practical skills training. Certificates of participation, if any, are agreed per programme; we do not promise employment or placement outcomes.</p>
      </section>
      <section id="enquiry" className="border-t border-line bg-mist py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Enquiry" title="Plan a programme" intro="Tell us about the participants and objectives. We will propose a format and outline." />
          <div className="border border-line bg-white p-6 sm:p-8"><TrainingForm /></div>
        </div>
      </section>
    </>
  );
}
