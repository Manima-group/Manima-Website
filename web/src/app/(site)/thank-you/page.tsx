import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Thank You", robots: { index: false, follow: false } };

export default async function ThankYou({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  const safeRef = ref && /^MAN-[0-9A-Z-]{6,20}$/.test(ref) ? ref : null;
  return (
    <section className="py-24">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">Enquiry received</p>
        <h1 className="display mt-3 text-[2.6rem] text-ink sm:text-5xl">Thank you. We have your details.</h1>
        {safeRef && <p className="mt-6 text-lg text-ink">Your reference: <strong className="font-mono">{safeRef}</strong></p>}
        <p className="mt-4 text-lg leading-8 text-body">A member of the team will reply within one business day. If it is urgent, call <a href={site.phoneHref} className="text-ink underline">{site.phone}</a> or <a href={site.whatsapp} className="text-ink underline" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> and quote the reference.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-secondary">Explore services</Link>
          <Link href="/" className="btn btn-secondary">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
