import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHero, SolutionCards, FinalCta, SectionHead } from "@/components/site/Blocks";
import { GUIDES } from "@/data/guides";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/solutions/")({
  head: () => seo({ title: "Стеновые панели для любых помещений: решения — WALLERA", description: "Готовые решения со стеновыми панелями: ТВ-зона, гостиная, спальня, ванная вместо плитки, панели под мрамор и дерево, реечные стены, офисы, кафе, салоны и клиники в Алматы.", path: "/solutions" }),
  component: () => (
    <>
      <PageHero crumbs={[{ label: "Решения" }]} eyebrow="Решения" title="Интерьер, а не квадратные метры" text="Мы думаем о результате: композиции стены, свете, мебели и атмосфере. Выберите пространство — покажем подходящие коллекции." />
      <section className="container-x pb-20">
        <SectionHead title="По помещению" className="mb-8" />
        <SolutionCards group="space" />
      </section>
      <section className="container-x pb-20">
        <SectionHead title="По материалу и стилю" className="mb-8" />
        <SolutionCards group="material" />
      </section>
      <section className="container-x pb-20">
        <SectionHead title="Для бизнеса" className="mb-8" />
        <SolutionCards group="business" />
      </section>
      <section className="container-x pb-24">
        <div className="eyebrow mb-4">Статьи</div>
        <ul className="grid gap-4 md:grid-cols-2">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link to="/guides/$slug" params={{ slug: g.slug }} className="block border-t border-foreground pt-4 hover:opacity-70">
                <span className="display text-2xl">{g.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{g.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  ),
});
