import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export const metadata: Metadata = {
  title: "Manima Weekly AI Newsletter",
  description: "Subscribe to the Manima weekly AI newsletter: practical AI tools and automation for business teams.",
  alternates: { canonical: "/newsletter" },
};

export default function Newsletter() {
  return (
    <>
      <PageHero eyebrow="Newsletter" title="The Manima weekly AI newsletter" intro="Short, practical notes on AI tools and automation for business teams. We send a confirmation email first, and every issue has an unsubscribe link." crumbs={[{ label: "Newsletter", href: "/newsletter" }]} />
      <section className="py-16"><div className="container-x"><NewsletterForm /></div></section>
    </>
  );
}
