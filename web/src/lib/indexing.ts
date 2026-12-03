/**
 * Whether this build asks search engines to stay away (robots.txt "Disallow: /" and a noindex meta tag).
 *
 * The live site is built from `main` on Cloudflare Pages, and it must always be indexable, so a
 * `NEXT_PUBLIC_NOINDEX=true` left over from before launch can no longer hide it from Google.
 * Other builds (branch previews, local) are blocked only with an explicit `NEXT_PUBLIC_NOINDEX=true`.
 * Every *.pages.dev address also gets an `X-Robots-Tag: noindex` header from `public/_headers`,
 * so previews stay out of search results either way.
 */
export const isProductionBuild = process.env.CF_PAGES_BRANCH === "main";
export const blockIndexing = !isProductionBuild && process.env.NEXT_PUBLIC_NOINDEX === "true";
