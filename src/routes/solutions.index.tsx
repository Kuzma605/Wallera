import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SolutionCards, FinalCta } from "@/components/site/Blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/solutions/")({
  head: () => seo({ title: "Интерьерные решения с панелями — WALLERA", description: "Готовые решения для ТВ-зоны, спальни, гостиной и коммерческих интерьеров с декоративными стеновыми панелями.", path: "/solutions" }),
  component: () => (
    <>
      <PageHero crumbs={[{ label: "Решения" }]} eyebrow="Решения" title="Интерьер, а не квадратные метры" text="Мы думаем о результате: композиции стены, свете, мебели и атмосфере. Выберите пространство — покажем подходящие коллекции." />
      <section className="container-x pb-24"><SolutionCards /></section>
      <FinalCta />
    </>
  ),
});
