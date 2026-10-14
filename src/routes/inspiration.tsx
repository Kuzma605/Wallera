import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ProjectGrid, BeforeAfter, FinalCta } from "@/components/site/Blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/inspiration")({
  head: () => seo({ title: "Наши работы и идеи интерьеров с панелями — WALLERA", description: "Галерея интерьеров с декоративными стеновыми панелями: гостиные, спальни, ТВ-зоны и коммерческие пространства.", path: "/inspiration" }),
  component: () => (
    <>
      <PageHero crumbs={[{ label: "Наши работы" }]} eyebrow="Вдохновение" title="Галерея интерьеров" text="Сейчас здесь представлены концепт-проекты, показывающие возможности коллекции. Реальные проекты клиентов будут опубликованы после первых установок." />
      <section className="container-x pb-24"><ProjectGrid /></section>
      <section className="container-x pb-24"><BeforeAfter /></section>
      <FinalCta />
    </>
  ),
});
