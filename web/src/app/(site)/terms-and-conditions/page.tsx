import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Terms and Conditions", description: "Terms of use for the Manima AI-Tech Solutions website.", alternates: { canonical: "/terms-and-conditions" } };

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions" slug="terms-and-conditions" updated="1 December 2026">
      <p>These terms govern your use of this website, operated by {site.name}, Hyderabad, India.</p>
      <h2>Website content</h2>
      <p>Content is provided for general information about our services and products. Examples labelled as illustrative are not descriptions of completed client projects. Nothing on this website is a binding offer; project scope, pricing and commitments are set out only in a signed proposal or contract.</p>
      <h2>Demonstrations</h2>
      <p>Scripted demonstrations show how a solution could behave. They are not connected to live AI systems unless clearly stated.</p>
      <h2>Intellectual property</h2>
      <p>The Manima name, logo and website content belong to {site.name}. Do not reuse them without written permission.</p>
      <h2>Liability</h2>
      <p>We take care to keep information accurate but do not guarantee it is complete or current. To the extent permitted by law, we are not liable for losses arising from use of this website.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, with courts in Hyderabad, Telangana having jurisdiction.</p>
    </LegalPage>
  );
}
