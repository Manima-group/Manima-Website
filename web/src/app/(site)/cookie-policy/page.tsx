import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy", description: "Cookies used on the Manima AI-Tech Solutions website and how to control them.", alternates: { canonical: "/cookie-policy" } };

export default function CookiePolicy() {
  return (
    <LegalPage title="Cookie Policy" slug="cookie-policy" updated="1 December 2026">
      <p>Optional cookies are off until you choose to allow them. You can change your choice at any time on the <Link href="/cookie-preferences">cookie preferences</Link> page.</p>
      <h2>Categories</h2>
      <ul>
        <li><strong>Essential:</strong> remember your consent choice (<code>manima_consent</code>) and keep the admin area secure. Always on.</li>
        <li><strong>Functional:</strong> remember preferences. Off by default.</li>
        <li><strong>Analytics:</strong> Google Analytics 4 or Google Tag Manager, only when configured and only with your consent. Off by default.</li>
        <li><strong>Marketing:</strong> advertising measurement tags, only when configured and only with your consent. Off by default.</li>
      </ul>
      <h2>What we record about consent</h2>
      <p>A random consent ID, the categories you chose, the time, and the policy version. No name, email or phone number is stored in cookies.</p>
    </LegalPage>
  );
}
