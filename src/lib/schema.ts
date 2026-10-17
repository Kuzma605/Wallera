import { SITE } from "@/config/site";
import logo from "@/assets/wallera-logo.png.asset.json";
import { IMG } from "@/data/images";
import type { Product } from "@/data/products";

export const ORIGIN = "https://wallera.company";
const abs = (u: string) => (u.startsWith("http") ? u : `${ORIGIN}${u}`);
export const ORG_ID = `${ORIGIN}/#organization`;

export const ld = (data: object) => ({ type: "application/ld+json", children: JSON.stringify(data) });

export function organizationSchema() {
  const sameAs = SITE.instagram.replace(/\/$/, "").endsWith("instagram.com") ? [] : [SITE.instagram];
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": ORG_ID,
    name: SITE.name,
    url: ORIGIN,
    logo: abs(logo.url),
    image: abs(logo.url),
    description: "Декоративные стеновые панели и монтаж под ключ в Алматы.",
    telephone: "+77473170880",
    email: SITE.email,
    address: { "@type": "PostalAddress", streetAddress: "проспект Аль-Фараби, 15, БЦ «Нурлы Тау», блок 4В, офис 1602", addressLocality: "Алматы", addressCountry: "KZ" },
    taxID: SITE.legal.bin,
    areaServed: { "@type": "City", name: "Алматы" },
    contactPoint: [{ "@type": "ContactPoint", telephone: "+77473170880", contactType: "customer service", areaServed: "KZ", availableLanguage: ["ru"] }],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: ORIGIN, inLanguage: "ru", publisher: { "@id": ORG_ID } };
}

/**
 * Product JSON-LD. Returns null for concept cards without a confirmed price:
 * Google flags Product markup without offers/review/aggregateRating as an error,
 * and we never fabricate reviews or prices.
 */
export function productSchema(p: Product) {
  if (p.placeholder || p.price == null) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    url: `${ORIGIN}/catalog/${p.slug}`,
    image: p.images.map((k) => abs(IMG[k as keyof typeof IMG] ?? IMG.samples)),
    brand: { "@type": "Brand", name: SITE.name },
    category: `Декоративные стеновые панели — ${p.collection}`,
    color: p.colour,
    offers: {
      "@type": "Offer",
      url: `${ORIGIN}/catalog/${p.slug}`,
      priceCurrency: "KZT",
      price: p.price,
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
    },
  };
}

export function catalogListSchema(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Каталог стеновых панелей WALLERA",
    itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${ORIGIN}/catalog/${p.slug}`, name: p.name })),
  };
}
