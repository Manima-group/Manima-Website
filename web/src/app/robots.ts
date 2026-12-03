import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
import { blockIndexing } from "@/lib/indexing";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (blockIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/thank-you"] }], sitemap: absoluteUrl("/sitemap.xml") };
}
