import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/ui";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export const metadata: Metadata = {
  title: "Insights on AI, Digital Twin and Business Software",
  description: "Practical articles on artificial intelligence, Digital Twin technology, Industry 4.0, ERP, CRM and business automation from Manima AI-Tech Solutions.",
  alternates: { canonical: "/blog" },
};

const upcoming = [
  "What Is a Digital Twin and How Does It Work?",
  "Digital Twin vs 3D Simulation",
  "How Industrial Machines Connect to Software Systems",
  "AI Chatbots vs Traditional Chatbots",
  "What Is RAG in Enterprise Artificial Intelligence?",
  "Excel vs ERP: When Should Your Business Upgrade?",
];

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Insights" intro="Practical, reviewed articles on AI, Digital Twin, Industry 4.0 and business software. The first articles are in technical review." crumbs={[{ label: "Insights", href: "/blog" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="In review" title="Coming soon" />
            <ul className="mt-8 border-t border-line">{upcoming.map((u) => <li key={u} className="border-b border-line py-4 font-semibold text-ink">{u}</li>)}</ul>
          </div>
          <div id="newsletter">
            <SectionHeading eyebrow="Newsletter" title="The Manima weekly AI newsletter" intro="Short, practical notes on AI tools and automation for business teams. Confirm by email; unsubscribe any time." />
            <div className="mt-8"><NewsletterForm /></div>
            <p className="mt-10 text-body">Have a question you would like us to write about? <Link href="/contact" className="link-arrow">Tell us</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
