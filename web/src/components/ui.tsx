import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "./Icon";
import { absoluteUrl } from "@/content/site";

export function SectionHeading({ eyebrow, title, intro, as: H = "h2", align = "left" }: { eyebrow?: string; title: string; intro?: string; as?: "h1" | "h2"; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className={`display mt-4 text-ink ${H === "h1" ? "text-[2.5rem] sm:text-[3.25rem] lg:text-[4rem]" : "text-[2.1rem] sm:text-[2.6rem] lg:text-[3rem]"}`}><DropText text={title} /></H>
      {intro && <p className="lede mt-6 max-w-2xl">{intro}</p>}
    </div>
  );
}

/**
 * Heading text that drops in word by word (CSS only; see .drop-word in globals.css).
 * Wrap key words in *asterisks* to make them bold with an orange marker sweep.
 * The full text is in the HTML, so search engines, screen readers and visitors
 * without JavaScript or with reduced motion get the plain, finished heading.
 */
export function DropText({ text, start = 0 }: { text: string; start?: number }) {
  let n = start;
  const words = (chunk: string) =>
    chunk.split(/(\s+)/).map((w, i) =>
      !w ? null : /^\s+$/.test(w) ? " " : (
        <span key={i} className="drop-word">
          <span style={{ ["--w" as string]: n++ }}>{w}</span>
        </span>
      ),
    );
  return (
    <>
      {text.split(/(\*[^*]+\*)/).filter(Boolean).map((part, i) => {
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
          const first = n;
          const inner = words(part.slice(1, -1));
          return <strong key={i} className="hl" style={{ ["--hl" as string]: first }}>{inner}</strong>;
        }
        return <Fragment key={i}>{words(part)}</Fragment>;
      })}
    </>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-body">
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((it, i) => (
            <li key={it.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-slate-400">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink">{it.label}</span>
              ) : (
                <Link href={it.href} className="hover:text-orange-700">{it.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: absoluteUrl(it.href) })),
        }}
      />
    </>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs, children }: { eyebrow?: string; title: string; intro?: string; crumbs: { label: string; href: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-mist">
      <div aria-hidden="true" className="blueprint" />
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-orange-600" />
      <div className="container-x relative py-14 sm:py-20 lg:py-24">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        </div>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function CheckList({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 | 3 }) {
  const c = cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : cols === 2 ? "sm:grid-cols-2" : "";
  return (
    <ul className={`grid gap-x-10 gap-y-3 ${c}`}>
      {items.map((it) => (
        <li key={it} className="flex gap-3 border-b border-line pb-3 text-[0.98rem] text-ink">
          <Icon name="check" className="mt-0.5 h-5 w-5 flex-none text-orange-700" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function IllustrativeNote({ children = "Illustrative scenarios showing how this type of solution can be applied. They are not descriptions of completed client projects." }: { children?: React.ReactNode }) {
  return <p className="mt-4 border-l-2 border-orange-500 pl-3 text-sm text-body">{children}</p>;
}

export function CtaBand({ title = "Your Business Challenge. Our Technology Solution.", text = "Tell us what is slowing your business down. We will reply within one business day with questions or a suggested next step.", primary = { label: "Submit Your Requirements", href: "/submit-requirements" } }: { title?: string; text?: string; primary?: { label: string; href: string } }) {
  return (
    <section className="bg-orange-50">
      <div className="container-x grid gap-8 py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-20">
        <div>
          <h2 className="display text-[2rem] text-ink sm:text-[2.6rem]">{title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-body">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch xl:flex-row xl:justify-end">
          <Link href={primary.href} className="btn btn-primary">{primary.label}</Link>
          <Link href="/book-consultation" className="btn btn-secondary">Book a Consultation</Link>
        </div>
      </div>
    </section>
  );
}
