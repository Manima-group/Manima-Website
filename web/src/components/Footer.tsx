import Link from "next/link";
import { Logo } from "./Logo";
import { CookieSettingsButton } from "./CookieConsent";
import { site } from "@/content/site";
import { products } from "@/content/company";

const cols = [
  {
    title: "Services",
    links: [
      ["Custom Software", "/services/custom-software-development"],
      ["ERP and CRM", "/services/erp-development"],
      ["AI/ML Development", "/services/ai-ml-development"],
      ["AI Chatbots", "/services/ai-chatbot-development"],
      ["AI Agents", "/services/ai-agents"],
      ["Digital Twin", "/services/digital-twin-development"],
      ["Industry 4.0", "/services/industry-4-0"],
      ["Business Automation", "/services/business-automation"],
    ],
  },
  { title: "Products", links: products.map((p) => [p.name, `/products/${p.slug}`]) },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Industries", "/industries"],
      ["Our Work", "/case-studies"],
      ["Training", "/training"],
      ["Insights", "/blog"],
      ["Careers", "/careers"],
      ["Contact", "/contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white/80">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo inverse />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-7">{site.tagline} Software engineering, artificial intelligence and digital transformation from Hyderabad.</p>
          <address className="mt-6 space-y-2 text-[0.95rem] not-italic">
            <p>{site.location.city}, {site.location.region}, {site.location.country}</p>
            <p><a className="hover:text-orange-200" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><a className="hover:text-orange-200" href={site.phoneHref}>{site.phone}</a></p>
            <p><a className="hover:text-orange-200" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
          </address>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-white">{c.title}</p>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                {c.links.map(([label, href]) => (
                  <li key={href + label}>
                    <Link href={href} className="hover:text-orange-200">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. {site.registration}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-white">Terms</Link></li>
            <li><CookieSettingsButton className="hover:text-white" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
