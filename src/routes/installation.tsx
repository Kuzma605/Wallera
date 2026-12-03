import { createFileRoute } from "@tanstack/react-router";
import { PageHero, HowItWorks, FaqList, SectionHead } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { FAQ } from "@/data/content";
import { seo, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";

const INSTALL_FAQ = FAQ.filter((f) => /монтаж|самостоятельно|неровные/i.test(f.q));

export const Route = createFileRoute("/installation")({
  head: () => ({
    ...seo({ title: "Монтаж стеновых панелей под ключ в Алматы — WALLERA", description: "Стеновые панели с монтажом: замер, расчёт, поставка и установка декоративных панелей в Алматы.", path: "/installation" }),
    scripts: [ld(faqSchema(INSTALL_FAQ)), ld(breadcrumbSchema([["Монтаж", "/installation"]]))],
  }),
  component: Installation,
});

const STEPS = [
  { t: "Заявка и консультация", d: "Обсуждаем задачу, фото стены и пожелания по стилю." },
  { t: "Замер", d: "Оцениваем основание, проёмы, розетки и сложность." },
  { t: "Смета", d: "Готовим расчёт материалов и монтажа." },
  { t: "Поставка", d: "Комплектуем панели и монтажные элементы." },
  { t: "Монтаж", d: "Устанавливаем и сдаём готовую стену." },
];

function Installation() {
  return (
    <>
      <PageHero crumbs={[{ label: "Монтаж" }]} eyebrow="Монтаж под ключ" title="Новая стена — за 1 день" image="after" text="Цель для подходящих проектов. Фактический срок зависит от площади, состояния основания, модели панели и сложности." />
      <section className="container-x pb-20">
        <ol className="grid gap-6 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border-t border-foreground pt-5">
              <span className="display text-4xl text-wood">0{i + 1}</span>
              <h2 className="mt-3 font-semibold">{s.t}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="container-x pb-20"><SectionHead title="Или самостоятельно" text="Для части моделей доступна установка своими силами — мы подберём комплект и проконсультируем." className="mb-10" /><HowItWorks /></section>
      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Заявка на монтаж" title="Записаться на замер" />
          <LeadForm type="installation" source="installation" context={{ installation_requested: true }} extraFields={[{ name: "area", label: "Примерная площадь, м²", type: "number" }]} />
        </div>
      </section>
      <section className="container-x section-y"><FaqList items={INSTALL_FAQ} /></section>
    </>
  );
}
