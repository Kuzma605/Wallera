import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHead } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { SITE } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/business")({
  head: () => seo({ title: "Декоративные панели оптом и для бизнеса в Казахстане — WALLERA", description: "Панели для коммерческих помещений: офисы, салоны, кафе, отели, клиники. Оптовые заказы и координация монтажа.", path: "/business" }),
  component: Business,
});

const TYPES = ["Офисы", "Салоны красоты", "Кафе и рестораны", "Отели", "Клиники", "Ритейл", "Девелоперы", "Подрядчики"];
const PROCESS = ["Бриф и задачи объекта", "Подбор материалов и образцы", "Расчёт объёма и КП", "Поставка партиями", "Координация монтажа"];

function Business() {
  return (
    <>
      <PageHero crumbs={[{ label: "Для бизнеса" }]} eyebrow="B2B" title="Интерьеры, которые работают на ваш бренд" image="commercial" text="Работаем с коммерческими объектами, подрядчиками и строительными компаниями.">
        <Button asChild size="lg"><a href="#brief">Обсудить проект</a></Button>
      </PageHero>
      <section className="container-x pb-20">
        <SectionHead title="Типы проектов" className="mb-8" />
        <div className="flex flex-wrap gap-2">{TYPES.map((t) => <span key={t} className="rounded-sm border border-border px-4 py-2">{t}</span>)}</div>
      </section>
      <section className="container-x pb-20">
        <SectionHead title="От брифа до сдачи" className="mb-10" />
        <ol className="grid gap-6 md:grid-cols-5">{PROCESS.map((p, i) => <li key={p} className="border-t border-foreground pt-5"><span className="display text-4xl text-wood">0{i + 1}</span><p className="mt-3">{p}</p></li>)}</ol>
      </section>
      <section className="container-x pb-20 grid gap-6 md:grid-cols-3 text-sm">
        <div className="rounded-sm bg-card border border-border p-6"><h3 className="display text-2xl">Документация</h3><p className="mt-2 text-muted-foreground">Технические документы предоставляются по запросу в объёме, подтверждённом поставщиком.</p></div>
        <div className="rounded-sm bg-card border border-border p-6"><h3 className="display text-2xl">Координация монтажа</h3><p className="mt-2 text-muted-foreground">Согласуем график с подрядчиками и режимом работы объекта.</p></div>
        <div className="rounded-sm bg-card border border-border p-6"><h3 className="display text-2xl">Контакт</h3><p className="mt-2 text-muted-foreground">{SITE.phoneDisplay}<br />WhatsApp и звонки</p></div>
      </section>
      <section id="brief" className="bg-sand/50 section-y scroll-mt-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Запрос" title="Коммерческий проект или оптовый заказ" text="Укажите тип объекта и площадь — подготовим предложение." />
          <LeadForm type="commercial" source="business" submitLabel="Обсудить коммерческий проект" extraFields={[{ name: "company", label: "Компания" }, { name: "object", label: "Тип объекта" }, { name: "area", label: "Площадь, м²", type: "number" }, { name: "deadline", label: "Сроки" }]} />
        </div>
      </section>
    </>
  );
}
