import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero } from "@/components/site/Blocks";
import { Calculator } from "@/components/site/Calculator";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculator")({
  validateSearch: (s) => z.object({ product: z.string().optional() }).parse(s),
  head: () => seo({ title: "Калькулятор стеновых панелей — расчёт площади | WALLERA", description: "Рассчитайте площадь стены и количество декоративных панелей с учётом проёмов и запаса. Получите точный расчёт стоимости в Алматы.", path: "/calculator" }),
  component: CalcPage,
});

function CalcPage() {
  const { product } = Route.useSearch();
  return (
    <>
      <PageHero crumbs={[{ label: "Калькулятор" }]} eyebrow="Калькулятор" title="Рассчитайте вашу стену" text="Укажите размеры стен и проёмов. Расчёт: площадь стен − проёмы, плюс запас на подрезку." />
      <section className="container-x pb-24">
        <Calculator initialProduct={product ?? ""} />
      </section>
    </>
  );
}
