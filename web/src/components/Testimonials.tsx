import { publishedTestimonials } from "@/content/company";
import { SectionHeading } from "./ui";

/** Client testimonials. Renders nothing until at least one quote is approved for publication. */
export function Testimonials() {
  const items = publishedTestimonials();
  if (!items.length) return null;
  return (
    <section className="border-y border-line bg-mist py-20 lg:py-28" aria-labelledby="testimonials-heading">
      <div className="container-x">
        <div id="testimonials-heading">
          <SectionHeading eyebrow="Client voices" title="What our clients say" intro="In their own words, shared with their permission." />
        </div>
        <div data-stagger className={`mt-14 grid gap-px border border-line bg-line ${items.length > 1 ? "md:grid-cols-2" : ""} ${items.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {items.map((t) => (
            <figure key={`${t.company}-${t.name}`} className="card-hover group flex flex-col bg-white p-8 transition-colors hover:bg-orange-50/60">
              <span aria-hidden="true" className="font-serif text-6xl leading-none text-orange-600 transition-transform duration-300 group-hover:-translate-y-0.5">&ldquo;</span>
              <blockquote className="mt-2 flex-1">
                <p className="font-serif text-[1.25rem] leading-8 text-ink">{t.quote}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-5">
                <span aria-hidden="true" className="flex h-11 w-11 flex-none items-center justify-center rounded-[4px] bg-navy-900 text-sm font-bold text-white">
                  {t.company.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-sm text-body">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
