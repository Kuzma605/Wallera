import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero, FeaturedProducts, SectionHead, FaqList, FinalCta } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { getGuide, GUIDES, type Guide } from "@/data/guides";
import { findSolution } from "@/data/content";
import { IMG } from "@/data/images";
import { seo, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { ld, ORIGIN, ORG_ID } from "@/lib/schema";

const articleSchema = (g: Guide) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: g.title,
  description: g.seoDescription,
  image: [IMG[g.image].startsWith("http") ? IMG[g.image] : `${ORIGIN}${IMG[g.image]}`],
  datePublished: g.published,
  dateModified: g.updated,
  inLanguage: "ru",
  mainEntityOfPage: `${ORIGIN}/guides/${g.slug}`,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return { slug: guide.slug };
  },
  head: ({ params }) => {
    const g = getGuide(params.slug);
    if (!g) return { meta: [{ title: "Статья не найдена — WALLERA" }, { name: "robots", content: "noindex" }] };
    return {
      ...seo({ title: g.seoTitle, description: g.seoDescription, path: `/guides/${g.slug}`, type: "article", image: IMG[g.image] }),
      scripts: [
        ld(articleSchema(g)),
        ld(breadcrumbSchema([["Статьи", "/guides"], [g.title, `/guides/${g.slug}`]])),
        ...(g.faq?.length ? [ld(faqSchema(g.faq))] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="display text-5xl">Статья не найдена</h1>
      <Button asChild className="mt-8"><Link to="/guides">Все статьи</Link></Button>
    </div>
  ),
  component: GuidePage,
});

function GuidePage() {
  const { slug } = Route.useLoaderData();
  const g = getGuide(slug)!;
  const solutions = g.solutions.map(findSolution).filter((s) => s != null);
  const more = GUIDES.filter((x) => x.slug !== g.slug);
  return (
    <>
      <PageHero crumbs={[{ label: "Статьи", to: "/guides" }, { label: g.title }]} eyebrow="Статья" title={g.title} text={g.intro} />
      <section className="container-x pb-20">
        <div className="mx-auto max-w-3xl space-y-14">
          {g.sections.map((sec) => (
            <article key={sec.title}>
              <h2 className="display text-3xl md:text-4xl">{sec.title}</h2>
              {sec.text?.map((t, i) => <p key={i} className="mt-4 text-lg leading-relaxed text-muted-foreground">{t}</p>)}
              {sec.list && (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-lg text-muted-foreground">
                  {sec.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {sec.table && (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead>
                      <tr>{sec.table.head.map((h, i) => <th key={i} className="border-b border-foreground py-3 pr-4 font-semibold">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((c, i) => <td key={i} className={i === 0 ? "border-b border-border py-3 pr-4 font-medium" : "border-b border-border py-3 pr-4 text-muted-foreground"}>{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
      {solutions.length ? (
        <section className="container-x pb-20">
          <div className="mx-auto max-w-3xl">
            <div className="eyebrow mb-4">Решения по теме</div>
            <div className="flex flex-wrap gap-3">
              {solutions.map((s) => (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                <Button key={s.slug} asChild variant="outline" size="sm"><Link to={`/solutions/${s.slug}` as any}>{s.h1 ?? s.title}</Link></Button>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="container-x pb-20 md:pb-28">
        <SectionHead eyebrow="Материалы" title="Упомянутые в статье" className="mb-12" />
        <FeaturedProducts slugs={g.products} />
      </section>
      {g.faq?.length ? (
        <section className="container-x pb-20 md:pb-28">
          <SectionHead eyebrow="Вопросы" title="Частые вопросы" className="mb-10" />
          <FaqList items={g.faq} />
        </section>
      ) : null}
      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Расчёт" title="Посчитаем вашу стену" text="Оставьте контакты или пришлите размеры в WhatsApp — подготовим расчёт материала и монтажа." />
          <LeadForm type="estimate" source={`guide:${g.slug}`} />
        </div>
      </section>
      {more.length ? (
        <section className="container-x py-16">
          <div className="eyebrow mb-4">Ещё статьи</div>
          <div className="flex flex-wrap gap-3">
            {more.map((x) => <Button key={x.slug} asChild variant="outline" size="sm"><Link to="/guides/$slug" params={{ slug: x.slug }}>{x.title}</Link></Button>)}
          </div>
        </section>
      ) : null}
      <FinalCta image={g.image} />
    </>
  );
}
