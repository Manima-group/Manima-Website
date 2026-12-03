import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { Analytics } from "@/components/Analytics";
import { QuickContact } from "@/components/QuickContact";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { JsonLd } from "@/components/ui";
import { site } from "@/content/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:shadow">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <QuickContact />
      <RevealOnScroll />
      <CookieConsent />
      <Analytics />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${site.url}/#organization`,
              name: site.name,
              alternateName: site.brand,
              url: site.url,
              logo: `${site.url}/images/manima-logo.png`,
              email: site.email,
              telephone: "+91-9391267369",
              slogan: site.tagline,
              address: { "@type": "PostalAddress", addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: site.location.countryCode },
              founder: [{ "@type": "Person", name: "Sai Naveen", jobTitle: "Founder" }],
              employee: [{ "@type": "Person", name: "Srikanth", jobTitle: "Co-founder" }],
            },
            { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#organization` }, inLanguage: "en-IN" },
          ],
        }}
      />
    </>
  );
}
