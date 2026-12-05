import { IMG } from "@/data/images";

export const SITE_ORIGIN = "https://wallera.company";

const absolute = (u: string) =>
  /^https?:\/\//.test(u) ? u : `${SITE_ORIGIN}${u.startsWith("/") ? "" : "/"}${u}`;

/**
 * Per-page SEO tags. Canonical, og:url and og:image are always absolute URLs on wallera.company
 * so search engines and social networks never see relative paths or a third-party image host.
 */
export function seo({
  title,
  description,
  path,
  type = "website",
  image = IMG.hero,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
  image?: string;
  noindex?: boolean;
}) {
  const url = absolute(path);
  const img = absolute(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: img },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** FAQPage JSON-LD for pages that render a FAQ list. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** BreadcrumbList JSON-LD. `trail` = [[name, path], …] starting after «Главная». */
export function breadcrumbSchema(trail: [string, string][]) {
  const items: [string, string][] = [["Главная", "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(path),
    })),
  };
}
