import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHead, FinalCta } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { WORKS, FEATURED_COVER, FEATURED_SECOND } from "@/data/works";
import { IMG } from "@/data/images";
import { seo, breadcrumbSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";

export const Route = createFileRoute("/works")({
  head: () => ({
    ...seo({
      title: "Наши работы — реальные объекты со стеновыми панелями в Алматы | WALLERA",
      description: "Фото реальных объектов WALLERA: стены из декоративных панелей, световые профили, отделка до потолка. Алматы.",
      path: "/works",
      image: IMG[FEATURED_COVER],
    }),
    scripts: [ld(breadcrumbSchema([["Наши работы", "/works"]]))],
  }),
  component: WorksPage,
});

function WorksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Наши работы" }]}
        eyebrow="Наши работы"
        title="Реальные объекты"
        text="Фото с объектов без обработки и визуализаций — так панели выглядят у клиентов."
        image={FEATURED_COVER}
      />
      {WORKS.map((w) => (
        <section key={w.slug} id={w.slug} className="container-x pb-20 md:pb-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <div className="eyebrow">{w.city}</div>
              <h2 className="display mt-3 text-4xl">{w.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{w.summary}</p>
              <ul className="mt-6 space-y-2 border-t border-foreground pt-6 text-muted-foreground">
                {w.facts.map((f) => (
                  <li key={f}>— {f}</li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {w.photos.map((ph) => (
                <figure key={ph.image} className="overflow-hidden rounded-sm">
                  <img src={IMG[ph.image]} alt={ph.alt} loading="lazy" width={960} height={1280} className="aspect-[3/4] w-full object-cover img-zoom" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Заявка" title="Хотите так же?" text="Пришлите фото своей стены — подберём панели и посчитаем материал и монтаж." />
          <LeadForm type="estimate" source="works" />
        </div>
      </section>
      <FinalCta image={FEATURED_SECOND} />
    </>
  );
}
