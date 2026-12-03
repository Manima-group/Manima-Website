import Link from "next/link";
import type { Metadata } from "next";
import { industries } from "@/content/company";
import { PageHero, CtaBand } from "@/components/ui";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Software, AI and automation for manufacturing, industrial engineering, education, retail, healthcare, fitness, furniture, real estate, public sector and SMEs.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Industries we serve" intro="Every sector has its own bottlenecks. These pages describe the common ones and how software, AI and automation can help." crumbs={[{ label: "Industries", href: "/industries" }]} />
      <section className="py-16 lg:py-24">
        <ul className="container-x grid gap-px border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <li key={i.slug} className="bg-white">
              <Link href={`/industries/${i.slug}`} className="group flex h-full flex-col p-7 hover:bg-orange-50">
                <h2 className="text-xl font-bold text-ink group-hover:text-orange-700">{i.name}</h2>
                <p className="mt-2 flex-1 leading-7 text-body">{i.intro}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-orange-700">Explore <Icon name="arrow" className="h-4 w-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
