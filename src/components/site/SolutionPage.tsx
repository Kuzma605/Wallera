import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getSolution, SOLUTIONS, type Solution } from "@/data/content";
import { PageHero, FeaturedProducts, HowItWorks, FinalCta, SectionHead } from "./Blocks";
import { LeadForm } from "./LeadForm";
import { seo, breadcrumbSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";
import { IMG } from "@/data/images";

export const solutionHead = (slug: Solution["slug"]) => () => {
  const s = getSolution(slug);
  return {
    ...seo({ title: s.seoTitle, description: s.seoDescription, path: `/solutions/${slug}`, image: IMG[s.image] }),
    scripts: [ld(breadcrumbSchema([["Решения", "/solutions"], [s.title, `/solutions/${slug}`]]))],
  };
};

export function SolutionPage({ slug }: { slug: Solution["slug"] }) {
  const s = getSolution(slug);
  const isCommercial = slug === "commercial";
  return (
    <>
      <PageHero crumbs={[{ label: "Решения", to: "/solutions" }, { label: s.title }]} eyebrow="Решение" title={s.title} text={s.intro} image={s.image}>
        <Button asChild size="lg"><Link to="/calculator">Рассчитать стоимость</Link></Button>
        <Button asChild size="lg" variant="outline"><Link to="/catalog">Смотреть коллекцию</Link></Button>
      </PageHero>
      <section className="container-x pb-20">
        <div className="grid gap-10 md:grid-cols-3">
          {s.points.map((p) => (
            <div key={p.title} className="border-t border-foreground pt-6">
              <h2 className="display text-3xl">{p.title}</h2>
              <p className="mt-3 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-x pb-20 md:pb-28">
        <SectionHead eyebrow="Подходящие коллекции" title="Рекомендуем для этого решения" className="mb-12" />
        <FeaturedProducts slugs={s.products} />
      </section>
      <section className="container-x pb-20 md:pb-28"><HowItWorks /></section>
      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Заявка" title={isCommercial ? "Обсудить коммерческий проект" : "Обсудить мою стену"} text="Оставьте контакты — уточним задачу и подготовим расчёт." />
          <LeadForm type={isCommercial ? "commercial" : "estimate"} source={`solution:${slug}`} />
        </div>
      </section>
      <section className="container-x py-16 flex flex-wrap gap-3">
        <span className="text-sm text-muted-foreground mr-2 self-center">Другие решения:</span>
        {SOLUTIONS.filter((x) => x.slug !== slug).map((x) => (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <Button key={x.slug} asChild variant="outline" size="sm"><Link to={`/solutions/${x.slug}` as any}>{x.title}</Link></Button>
        ))}
      </section>
      <FinalCta image={s.image} />
    </>
  );
}
