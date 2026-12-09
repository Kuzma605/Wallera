import { createFileRoute } from "@tanstack/react-router";
import { PRODUCTS } from "@/data/products";
import { SOLUTIONS } from "@/data/content";
import { GUIDES } from "@/data/guides";

const STATIC = ["/", "/catalog", "/bamboo-panels", "/media-walls", "/solutions", "/installation", "/calculator", "/ai-advisor", "/inspiration", "/designers", "/business", "/about", "/contacts", "/guides", "/works", "/privacy"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const origin = "https://wallera.company";
        const paths = [...STATIC, ...SOLUTIONS.map((s) => `/solutions/${s.slug}`), ...GUIDES.map((g) => `/guides/${g.slug}`), ...PRODUCTS.map((p) => `/catalog/${p.slug}`)];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${origin}${p}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
