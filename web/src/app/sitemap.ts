import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { products, industries, training } from "@/content/company";
import { absoluteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "/", "/about", "/contact", "/services", "/products", "/industries", "/case-studies", "/training", "/blog", "/newsletter", "/careers",
    "/get-a-quote", "/submit-requirements", "/book-consultation", "/request-demo", "/privacy-policy", "/cookie-policy", "/terms-and-conditions",
    ...services.map((s) => `/services/${s.slug}`),
    ...products.filter((p) => p.status !== "Draft" && p.status !== "Archived").map((p) => `/products/${p.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...training.map((t) => `/training/${t.slug}`),
  ];
  return paths.map((p) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency: "monthly", priority: p === "/" ? 1 : p.startsWith("/services/") ? 0.8 : 0.6 }));
}
