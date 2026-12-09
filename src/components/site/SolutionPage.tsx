import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getSolution, SOLUTIONS, type Solution } from "@/data/content";
import { getGuide } from "@/data/guides";
import { getWork } from "@/data/works";
import { PageHero, FeaturedProducts, HowItWorks, FinalCta, SectionHead, FaqList } from "./Blocks";
import { LeadForm } from "./LeadForm";
import { seo, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";
import { IMG } from "@/data/images";

export const solutionHead = (slug: Solution["slug"]) => () => solutionHeadFor(getSolution(slug));

export function solutionHeadFor(s: Solution) {
  return {
    ...seo({ title: s.seoTitle, description: s.seoDescription, path: `/solutions/${s.slug}`, image: IMG[s.image] }),
    scripts: [
      ld(breadcrumbSchema([["Решения", "/solutions"], [s.h1 ?? s.title, `/solutions/${s.slug}`]])),
      ...(s.faq?.length ? [ld(faqSchema(s.faq))] : []),
    ],
  };
}

export function SolutionPage({ slug }: { slug: Solution["slug"] }) {
  const s = getSolution(slug);
  const isCommercial = s.group === "business";
  const guides = (s.guides ?? []).map(getGuide).filter((g) => g != null);
  const work = s.work ? getWork(s.work) : undefined;
  const related = SOLUTIONS.filter((x) => x.slug !== slug && x.group === s.group);
  const others = SOLUTIONS.filter((x) => x.slug !== slug && x.group !== s.group);
  return (
    <>
      <PageHero crumbs={[{ label: "Решения", to: "/solutions" }, { label: s.title }]} eyebrow="Решение" title={s.h1 ?? s.title} text={s.intro} image={s.image}>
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
      {s.sections?.length ? (
        <section className="container-x pb-20 md:pb-28">
          <div className="mx-auto max-w-3xl space-y-12">
            {s.sections.map((sec) => (
              <article key={sec.title}>
                <h2 className="display text-3xl md:text-4xl">{sec.title}</h2>
                {sec.text.map((t, i) => (
                  <p key={i} className="mt-4 text-lg leading-relaxed text-muted-foreground">{t}</p>
                ))}
              </article>
            ))}
          </div>
        </section>
      ) : null}
      {work ? (
        <section className="container-x pb-20 md:pb-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Наш объект" title={work.title} text={work.summary} />
            <Link to="/works" hash={work.slug} className="text-sm underline underline-offset-4">Все фото объекта</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {work.photos.slice(0, 3).map((ph, i) => (
              <img key={ph.image} src={IMG[ph.image]} alt={ph.alt} loading="lazy" width={960} height={1280} className={i === 2 ? "hidden aspect-[3/4] w-full rounded-sm object-cover md:block" : "aspect-[3/4] w-full rounded-sm object-cover"} />
            ))}
          </div>
        </section>
      ) : null}
      <section className="container-x pb-20 md:pb-28">
        <SectionHead eyebrow="Подходящие материалы" title="Рекомендуем для этого решения" className="mb-12" />
        <FeaturedProducts slugs={s.products} />
      </section>
      <section className="container-x pb-20 md:pb-28"><HowItWorks /></section>
      {s.faq?.length ? (
        <section className="container-x pb-20 md:pb-28">
          <SectionHead eyebrow="Вопросы" title="Частые вопросы" className="mb-10" />
          <FaqList items={s.faq} />
        </section>
      ) : null}
      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Заявка" title={isCommercial ? "Обсудить коммерческий проект" : "Обсудить мою стену"} text="Оставьте контакты — уточним задачу и подготовим расчёт." />
          <LeadForm type={isCommercial ? "commercial" : "estimate"} source={`solution:${slug}`} />
        </div>
      </section>
      {guides.length ? (
        <section className="container-x pt-16">
          <div className="eyebrow mb-4">Полезно прочитать</div>
          <ul className="grid gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link to="/guides/$slug" params={{ slug: g.slug }} className="block border-t border-foreground pt-4 hover:opacity-70">
                  <span className="display text-2xl">{g.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{g.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="container-x py-16 flex flex-wrap gap-3">
        <span className="text-sm text-muted-foreground mr-2 self-center">Другие решения:</span>
        {[...related, ...others].map((x) => (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <Button key={x.slug} asChild variant="outline" size="sm"><Link to={`/solutions/${x.slug}` as any}>{x.title}</Link></Button>
        ))}
      </section>
      <FinalCta image={s.image} />
    </>
  );
}
