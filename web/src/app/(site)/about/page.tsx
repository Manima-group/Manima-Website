import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading, CtaBand } from "@/components/ui";
import { Founders } from "@/components/Founders";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Manima AI-Tech Solutions",
  description: "Manima AI-Tech Solutions is a Hyderabad software engineering, AI and digital transformation company founded by Sai Naveen and Srikanth.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["Problem first", "We start with the business problem and choose technology to fit it, not the other way round."],
  ["Honest scope", "We say what we deliver ourselves, what needs partners, and what is not yet possible."],
  ["Working software", "Progress is measured in software you can use and review, from the first iteration."],
  ["Ownership", "Clients own the custom code and data we build for them, as agreed in the contract."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="We provide solutions for your business problems." intro={site.description} crumbs={[{ label: "About Us", href: "/about" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading eyebrow="Who we are" title="An engineering company based in Hyderabad." />
          <div className="space-y-5 text-lg leading-8 text-body">
            <p>Manima AI-Tech Solutions is a software engineering, artificial intelligence and digital transformation company. We build custom applications, AI/ML systems, intelligent automation, enterprise integrations and Digital Twin software, and we train teams and students to use these technologies well.</p>
            <p>We work with small and medium enterprises, startups, manufacturers, industrial and engineering companies, educational institutions and corporate organisations across Telangana, Andhra Pradesh, the rest of India and internationally.</p>
            <p>{site.name} is an {site.registration.replace("Udyam-registered MSME", "Udyam-registered micro, small and medium enterprise")}.</p>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-mist py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="Principles" />
          <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(([t, d]) => (
              <div key={t} className="bg-white p-7"><dt className="text-lg font-bold text-ink">{t}</dt><dd className="mt-2 leading-7 text-body">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="py-16 lg:py-24" aria-labelledby="founders-heading">
        <div className="container-x">
          <p className="eyebrow">Leadership</p>
          <h2 id="founders-heading" className="display mt-3 text-[2rem] text-ink sm:text-[2.5rem]">Meet the Founders</h2>
          <div className="mt-12"><Founders /></div>
          <p className="mt-10"><Link href="/careers" className="link-arrow">Work with us</Link></p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
