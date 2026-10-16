import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero } from "@/components/site/Blocks";
import { Calculator } from "@/components/site/Calculator";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculator")({
  validateSearch: (s) => z.object({ product: z.string().optional() }).parse(s),
  head: () => seo({ title: "Калькулятор панелей Alfix по 7 500 ₸ за лист | WALLERA", description: "Расчёт панелей Alfix: лист 1 200 × 2 900 мм по 7 500 ₸. Количество целых листов с учётом проёмов и запаса. Монтаж и доставка отдельно.", path: "/calculator" }),
  component: CalcPage,
});

function CalcPage() {
  const { product } = Route.useSearch();
  return (
    <>
      <PageHero crumbs={[{ label: "Калькулятор" }]} eyebrow="Калькулятор Alfix" title="Рассчитайте вашу стену" text="Панели Alfix: 7 500 ₸ за лист 1 200 × 2 900 мм. Укажите размеры стен и проёмов — рассчитаем целые листы с запасом на подрезку. Монтаж, клей и доставка отдельно." />
      <section className="container-x pb-24">
        <Calculator initialProduct={product ?? ""} />
      </section>
    </>
  );
}
