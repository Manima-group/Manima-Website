"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { megaMenu } from "@/content/services";
import { products } from "@/content/company";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";

const primary = [
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/case-studies" },
  { label: "Training", href: "/training" },
  { label: "Resources", href: "/blog" },
  { label: "About Us", href: "/about" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<null | "services" | "products">(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => { document.documentElement.dataset.scrolled = String(window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    document.documentElement.dataset.menuOpen = String(mobile);
  }, [mobile]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-white">
      <div className="hidden border-b border-line bg-mist lg:block">
        <div className="container-x flex h-9 items-center justify-between text-[0.8rem] text-body">
          <p>Software, AI and Digital Twin engineering from Hyderabad, India</p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} onClick={() => track("email_click", { location: "topbar" })} className="hover:text-orange-700">
              {site.email}
            </a>
            <a href={site.phoneHref} onClick={() => track("phone_click", { location: "topbar" })} className="hover:text-orange-700">
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <div ref={navRef} className="container-x relative flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[0.92rem] font-medium">
            <li>
              <button
                type="button"
                aria-expanded={open === "services"}
                aria-controls="menu-services"
                onClick={() => setOpen(open === "services" ? null : "services")}
                className={`nav-underline flex items-center gap-1 rounded px-3 py-2 transition-colors hover:text-orange-700 ${isActive("/services") ? "text-orange-700" : ""}`}
              >
                Services <Icon name="chevron" className={`h-4 w-4 transition-transform ${open === "services" ? "rotate-180" : ""}`} />
              </button>
            </li>
            <li>
              <button
                type="button"
                aria-expanded={open === "products"}
                aria-controls="menu-products"
                onClick={() => setOpen(open === "products" ? null : "products")}
                className={`nav-underline flex items-center gap-1 rounded px-3 py-2 transition-colors hover:text-orange-700 ${isActive("/products") ? "text-orange-700" : ""}`}
              >
                Products <Icon name="chevron" className={`h-4 w-4 transition-transform ${open === "products" ? "rotate-180" : ""}`} />
              </button>
            </li>
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`nav-underline rounded px-3 py-2 transition-colors hover:text-orange-700 ${isActive(item.href) ? "text-orange-700" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Link href="/get-a-quote" className="btn btn-primary !min-h-[44px]" onClick={() => track("cta_click", { cta: "header_get_quote" })}>
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile(!mobile)}
        >
          <Icon name={mobile ? "close" : "menu"} className="h-6 w-6" />
        </button>

        {open === "services" && (
          <div id="menu-services" className="menu-panel absolute inset-x-0 top-full hidden border-b border-t border-line bg-white shadow-[0_12px_24px_-12px_rgba(17,24,39,0.15)] lg:block">
            <div className="container-x grid grid-cols-4 gap-10 py-10">
              {megaMenu.map((group) => (
                <div key={group.label}>
                  <p className="eyebrow mb-4">{group.label}</p>
                  <ul className="space-y-2.5">
                    {group.items.map((it) => (
                      <li key={it.label}>
                        <Link href={it.href} className="inline-block text-[0.95rem] text-ink transition-[color,transform] duration-200 hover:translate-x-1 hover:text-orange-700">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-t border-line bg-mist">
              <div className="container-x flex items-center justify-between py-4 text-sm">
                <span className="text-body">Not sure which service fits? Describe the problem and we will suggest an approach.</span>
                <Link href="/services" className="link-arrow">
                  All services <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {open === "products" && (
          <div id="menu-products" className="menu-panel absolute inset-x-0 top-full hidden border-b border-t border-line bg-white shadow-[0_12px_24px_-12px_rgba(17,24,39,0.15)] lg:block">
            <div className="container-x grid grid-cols-4 gap-8 py-10">
              {products.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="group border-l-2 border-line pl-4 hover:border-orange-600">
                  <span className="font-serif text-xl text-ink group-hover:text-orange-700">{p.name}</span>
                  <span className="mt-1 block text-sm text-body">{p.summary}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {mobile && (
        <div id="mobile-menu" className="menu-panel fixed inset-x-0 bottom-0 top-[73px] overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-x py-6">
            <details className="border-b border-line py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-lg font-semibold">
                Services <Icon name="chevron" className="h-5 w-5" />
              </summary>
              {megaMenu.map((g) => (
                <div key={g.label} className="mt-4">
                  <p className="eyebrow mb-2">{g.label}</p>
                  <ul>
                    {g.items
                      .filter((it, i, arr) => arr.findIndex((x) => x.href === it.href) === i)
                      .map((it) => (
                        <li key={it.label}>
                          <Link href={it.href} className="block py-2 text-ink">
                            {it.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </details>
            <details className="border-b border-line py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-lg font-semibold">
                Products <Icon name="chevron" className="h-5 w-5" />
              </summary>
              <ul className="mt-2">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`} className="block py-2 text-ink">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            {primary.map((item) => (
              <Link key={item.href} href={item.href} className="block border-b border-line py-4 text-lg font-semibold">
                {item.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3">
              <Link href="/get-a-quote" className="btn btn-primary w-full">
                Get a Quote
              </Link>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full" onClick={() => track("whatsapp_click", { location: "mobile_menu" })}>
                Talk to Us on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
