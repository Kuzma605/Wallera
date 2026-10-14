import { createFileRoute } from "@tanstack/react-router";
import { PageHero, FinalCta } from "@/components/site/Blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo({ title: "О компании WALLERA — подход и стандарты", description: "WALLERA — новый бренд интерьерных решений из Алматы: декоративные панели, подбор и монтаж под ключ.", path: "/about" }),
  component: () => (
    <>
      <PageHero crumbs={[{ label: "О компании" }]} eyebrow="О WALLERA" title="Мы продаём результат, а не квадратные метры" image="bedroom" text="WALLERA — новый бренд из Алматы. Мы помогаем преобразить интерьер с помощью декоративных стеновых панелей — без масштабного ремонта." />
      <section className="container-x pb-24 grid gap-10 md:grid-cols-3">
        {[
          { t: "Кураторская коллекция", d: "Небольшой, тщательно отобранный выбор фактур вместо бесконечного каталога." },
          { t: "Честные данные", d: "Публикуем только подтверждённые характеристики. Что не подтверждено — помечаем." },
          { t: "Прозрачный расчёт", d: "Понятная логика расчёта площади и стоимости до начала работ." },
        ].map((b) => (
          <div key={b.t} className="border-t border-foreground pt-6"><h2 className="display text-3xl">{b.t}</h2><p className="mt-3 text-muted-foreground">{b.d}</p></div>
        ))}
      </section>
      <section className="container-x pb-24">
        <p className="display max-w-4xl text-3xl md:text-5xl">Сейчас мы работаем в Алматы. Далее — Астана, другие города Казахстана и Центральная Азия.</p>
      </section>
      <FinalCta />
    </>
  ),
});
