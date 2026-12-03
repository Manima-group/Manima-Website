import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Manima AI-Tech Solutions collects, uses and protects personal data.", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" slug="privacy-policy" updated="3 December 2026">
      <p>{site.name} (&ldquo;Manima&rdquo;, &ldquo;we&rdquo;) respects your privacy. This notice explains what personal data we collect through this website, why, and the choices you have. It is written with India&apos;s Digital Personal Data Protection Act, 2023 in mind.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you submit in our forms: name, company, designation, email, phone, and the requirement you describe. Documents you choose to email us are handled the same way.</li>
        <li>Your cookie consent choice, stored only in a cookie in your browser.</li>
        <li>Marketing attribution for an enquiry (for example the campaign or website that referred you), without personal identifiers.</li>
        <li>With your consent only: anonymous usage statistics through analytics tools.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To respond to your enquiry, prepare proposals and provide services you request.</li>
        <li>To send the newsletter or updates, only if you opt in.</li>
        <li>To keep the website secure and prevent abuse.</li>
      </ul>
      <h2>Storage and security</h2>
      <p>When you submit a form, your details are sent over an encrypted connection to our form-delivery provider, Web3Forms, which forwards them by email to our business mailbox. Only authorised Manima staff can access that mailbox. The website itself does not keep a database of enquiries. We do not store your contact details in cookies, and we do not sell personal data.</p>
      <h2>Retention</h2>
      <p>We keep enquiry records for as long as needed to respond and for a reasonable follow-up period, after which they are deleted or anonymised unless a business relationship requires us to keep them.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct or delete your data, withdraw consent, or unsubscribe from marketing at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. You can change cookie choices on the <Link href="/cookie-preferences">cookie preferences</Link> page.</p>
      <h2>Contact</h2>
      <p>{site.name}, Hyderabad, Telangana, India. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
