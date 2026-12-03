import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers at Manima",
  description: "Work with Manima AI-Tech Solutions in Hyderabad on software engineering, AI/ML and Digital Twin projects.",
  alternates: { canonical: "/careers" },
};

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Work with us" intro="We are a small engineering team in Hyderabad. There are no open positions listed right now." crumbs={[{ label: "Careers", href: "/careers" }]} />
      <section className="py-16">
        <div className="container-x max-w-3xl text-lg leading-8 text-body">
          <p>If you are a Python, AI/ML or full-stack engineer interested in practical business problems, you are welcome to send a short introduction and links to your work to <a className="text-ink underline" href={`mailto:${site.email}?subject=Careers`}>{site.email}</a>. We will keep it on file and contact you if a suitable role opens.</p>
          <p className="mt-4">Manima never asks candidates for payment at any stage of hiring.</p>
        </div>
      </section>
    </>
  );
}
