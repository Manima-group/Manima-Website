import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { CookieSettingsButton } from "@/components/CookieConsent";

export const metadata: Metadata = { title: "Cookie Preferences", alternates: { canonical: "/cookie-preferences" }, robots: { index: false } };

export default function CookiePrefs() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Cookie preferences" intro="Change or withdraw your consent for optional cookies at any time. Essential cookies cannot be switched off because the site needs them to work." crumbs={[{ label: "Cookie Preferences", href: "/cookie-preferences" }]} />
      <section className="py-16"><div className="container-x"><CookieSettingsButton className="btn btn-primary" /></div></section>
    </>
  );
}
