import Image from "next/image";
import { founders } from "@/content/company";
import { JsonLd } from "./ui";
import { site } from "@/content/site";

export function Founders({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel === "h2" ? "h3" : "h4";
  return (
    <div className="border-t border-line">
      {founders.map((f) => (
        <article key={f.slug} className="grid gap-8 border-b border-line py-10 sm:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr] lg:gap-16 lg:py-14" aria-labelledby={`founder-${f.slug}`}>
          <div className="img-zoom relative aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-[4px] bg-mist">
            <Image src={f.photo} alt={`${f.name}, ${f.role} of Manima AI-Tech Solutions`} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 240px, 300px" className="object-cover" />
          </div>
          <div className="max-w-3xl">
            <p className="eyebrow">{f.role}</p>
            <H id={`founder-${f.slug}`} className="display mt-2 text-[2.2rem] text-ink sm:text-[2.6rem]">{f.name}</H>
            <p className="mt-2 font-semibold text-navy-900">{f.experience}</p>
            <p className="mt-4 text-lg leading-8 text-body">{f.bio}</p>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-ink">Areas of expertise</p>
            <ul className="mt-3 grid gap-x-8 gap-y-2 text-[0.95rem] text-ink sm:grid-cols-2 lg:grid-cols-3" aria-label={`${f.name}'s areas of expertise`}>
              {f.expertise.map((e) => (
                <li key={e} className="flex gap-2"><span aria-hidden="true" className="mt-[0.6rem] h-1 w-3 flex-none bg-orange-600" />{e}</li>
              ))}
            </ul>
            {f.linkedin && (
              <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="link-arrow mt-5">LinkedIn profile</a>
            )}
          </div>
        </article>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": founders.map((f) => ({
            "@type": "Person",
            name: f.name,
            jobTitle: f.role,
            image: `${site.url}${f.photo}`,
            worksFor: { "@type": "Organization", name: site.name, url: site.url },
            knowsAbout: f.expertise,
            ...(f.linkedin ? { sameAs: [f.linkedin] } : {}),
          })),
        }}
      />
    </div>
  );
}
