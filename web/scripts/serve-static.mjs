// Minimal static server for the exported site (out/), mimicking Cloudflare Pages:
// /about -> about.html, static entries from _redirects, 404.html for unknown paths.
// Used for local preview and end-to-end tests only. Usage: node scripts/serve-static.mjs [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "out");
const port = Number(process.argv[2] || process.env.PORT || 3000);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2", ".webp": "image/webp", ".avif": "image/avif" };

const redirects = new Map();
try {
  for (const line of (await readFile(join(root, "_redirects"), "utf8")).split("\n")) {
    const [from, to, code] = line.trim().split(/\s+/);
    if (from && !from.startsWith("#") && to && !from.includes("*")) redirects.set(from, [to, Number(code || 301)]);
  }
} catch {}

async function file(p) {
  try { return (await stat(p)).isFile() ? p : null; } catch { return null; }
}

createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  const path = decodeURIComponent(url.pathname);
  const r = redirects.get(path);
  if (r) { res.writeHead(r[1], { Location: r[0] }); return res.end(); }
  const safe = normalize(path).replace(/^(\.\.[/\\])+/, "");
  const base = join(root, safe);
  const found = (await file(base)) || (await file(base + ".html")) || (await file(join(base, "index.html")));
  if (found) {
    res.writeHead(200, { "Content-Type": types[extname(found)] || "application/octet-stream" });
    return res.end(await readFile(found));
  }
  res.writeHead(404, { "Content-Type": types[".html"] });
  res.end(await readFile(join(root, "404.html")).catch(() => "Not found"));
}).listen(port, () => console.log(`Serving out/ on http://localhost:${port}`));
