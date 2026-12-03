import type { Metadata } from "next";
import { PageHero, SectionHeading, JsonLd } from "@/components/ui";
import { QuickEnquiry } from "@/components/forms/QuickEnquiry";
import { Icon } from "@/components/Icon";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Manima AI-Tech Solutions, Hyderabad",
  description: "Contact Manima AI-Tech Solutions in Hyderabad by email, phone or WhatsApp, or send a quick enquiry about your software, AI or Digital Twin project.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "phone", label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: "whatsapp", label: "WhatsApp", value: "Message us on WhatsApp", href: site.whatsapp },
    { icon: "pin", label: "Location", value: "Hyderabad, Telangana, India" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to Manima" intro="We reply to enquiries within one business day." crumbs={[{ label: "Contact", href: "/contact" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading title="Reach us directly" />
            <ul className="mt-8 border-t border-line">
              {channels.map((c) => (
                <li key={c.label} className="flex gap-4 border-b border-line py-5">
                  <Icon name={c.icon} className="mt-0.5 h-6 w-6 text-orange-700" />
                  <div>
                    <p className="text-sm text-body">{c.label}</p>
                    {c.href ? <a href={c.href} className="font-semibold text-ink hover:text-orange-700" {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.value}</a> : <p className="font-semibold text-ink">{c.value}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-body">Meetings in Hyderabad are by appointment.</p>
          </div>
          <div className="border border-line p-6 sm:p-8">
            <h2 className="text-xl font-bold text-ink">Quick enquiry</h2>
            <div className="mt-6"><QuickEnquiry source="contact_page" /></div>
          </div>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${site.url}/contact`, about: { "@id": `${site.url}/#organization` } }} />
    </>
  );
}
