import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHead, FaqList } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { seo, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";

const DESIGNER_FAQ = [
          { q: "Есть ли агентское вознаграждение?", a: "Условия сотрудничества находятся в разработке и будут обсуждаться индивидуально." },
          { q: "Можно ли получить спецификации для проекта?", a: "Да, по запросу — в объёме, подтверждённом поставщиком для конкретной модели." },
          { q: "Помогаете ли с расчётом по чертежам?", a: "Да, пришлите развёртки стен — подготовим расчёт количества." },
        ];

export const Route = createFileRoute("/designers")({
  head: () => ({
    ...seo({ title: "Панели для дизайнеров интерьера и архитекторов — WALLERA", description: "Партнёрская программа для дизайнеров: образцы, спецификации, расчёты по проекту и персональный менеджер.", path: "/designers" }),
    scripts: [ld(faqSchema(DESIGNER_FAQ)), ld(breadcrumbSchema([["Дизайнерам", "/designers"]]))],
  }),
  component: Designers,
});

const BENEFITS = [
  { t: "Набор образцов", d: "Физические образцы фактур для презентации клиенту." },
  { t: "Технические данные", d: "Спецификации предоставляются по мере подтверждения поставщиком." },
  { t: "Поддержка проекта", d: "Расчёт объёмов и раскроя по вашим чертежам." },
  { t: "Подбор материала", d: "Консультация по сочетаниям фактур и света." },
  { t: "Объёмные заказы", d: "Запрос условий для крупных проектов." },
  { t: "Персональный менеджер", d: "Один контакт на весь проект." },
];

function Designers() {
  return (
    <>
      <PageHero crumbs={[{ label: "Дизайнерам" }]} eyebrow="Для дизайнеров и архитекторов" title="Материалы, с которыми удобно работать" image="samples" text="Компактная коллекция, понятные расчёты и поддержка на каждом этапе проекта.">
        <Button asChild size="lg"><a href="#partner">Стать партнёром</a></Button>
        <Button asChild size="lg" variant="outline"><a href="#samples">Запросить образцы</a></Button>
      </PageHero>
      <section className="container-x pb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((b) => (
          <div key={b.t} className="border-t border-foreground pt-6"><h2 className="display text-3xl">{b.t}</h2><p className="mt-3 text-muted-foreground">{b.d}</p></div>
        ))}
      </section>
      <section className="container-x pb-20"><p className="max-w-2xl text-sm text-muted-foreground border-l-2 border-wood pl-4">Условия партнёрства обсуждаются индивидуально и будут опубликованы после утверждения.</p></section>
      <section id="partner" className="bg-sand/50 section-y scroll-mt-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Регистрация" title="Заявка на партнёрство" />
          <LeadForm type="designer" source="designers" submitLabel="Стать партнёром" extraFields={[{ name: "studio", label: "Студия / компания" }, { name: "portfolio", label: "Сайт или Instagram" }]} />
        </div>
      </section>
      <section id="samples" className="container-x section-y grid gap-12 lg:grid-cols-2 scroll-mt-20">
        <SectionHead eyebrow="Образцы" title="Запросить набор образцов" text="Укажите интересующие коллекции в комментарии." />
        <LeadForm type="sample" source="designers_samples" submitLabel="Запросить образцы" />
      </section>
      <section className="container-x pb-24">
        <FaqList items={DESIGNER_FAQ} />
      </section>
    </>
  );
}
