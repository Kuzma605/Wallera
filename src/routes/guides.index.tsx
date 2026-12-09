import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, FinalCta } from "@/components/site/Blocks";
import { GUIDES } from "@/data/guides";
import { IMG } from "@/data/images";
import { seo, breadcrumbSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    ...seo({
      title: "Статьи о стеновых панелях: выбор, расчёт, монтаж — WALLERA",
      description: "Как выбрать стеновые панели, чем отличаются WPC, SPC и МДФ, сколько стоит отделать стену. Практические советы от WALLERA, Алматы.",
      path: "/guides",
    }),
    scripts: [ld(breadcrumbSchema([["Статьи", "/guides"]]))],
  }),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <>
      <PageHero crumbs={[{ label: "Статьи" }]} eyebrow="Статьи" title="Как выбрать и посчитать панели" text="Короткие разборы без лишних слов: материалы, цены, монтаж." />
      <section className="container-x pb-24">
        <div className="grid gap-8 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Link key={g.slug} to="/guides/$slug" params={{ slug: g.slug }} className="group block">
              <div className="overflow-hidden rounded-sm">
                <img src={IMG[g.image]} alt={g.title} loading="lazy" width={1200} height={750} className="aspect-[16/10] w-full object-cover img-zoom" />
              </div>
              <h2 className="display mt-5 text-3xl">{g.title}</h2>
              <p className="mt-2 text-muted-foreground">{g.short}</p>
            </Link>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
