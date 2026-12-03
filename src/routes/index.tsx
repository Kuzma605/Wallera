import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMG } from "@/data/images";
import { FAQ } from "@/data/content";
import { PANEL_MODELS, formatPrice } from "@/config/site";
import { seo, faqSchema } from "@/lib/seo";
import { ld, organizationSchema, websiteSchema } from "@/lib/schema";
import { Calculator } from "@/components/site/Calculator";
import { LeadForm } from "@/components/site/LeadForm";
import {
  SectionHead, BeforeAfter, SolutionCards, FeaturedProducts, HowItWorks, CostComparison,
  Visualizer, ProjectGrid, FaqList, FinalCta,
} from "@/components/site/Blocks";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "WALLERA — декоративные стеновые панели в Алматы",
      description: "WALLERA: стеновые панели Alfix по 7 500 ₸ за лист 1 200 × 2 900 мм в Алматы. Подбор фактуры и расчёт панелей. Монтаж и доставка рассчитываются отдельно.",
      path: "/",
    }),
    scripts: [ld(organizationSchema()), ld(websiteSchema()), ld(faqSchema(FAQ))],
  }),
  component: Home,
});

const BENEFITS = [
  { t: "Выразительный интерьер", d: "Фактура и ритм, которые меняют восприятие всего пространства." },
  { t: "Подбор под ваш стиль", d: "Поможем выбрать коллекцию под интерьер, свет и мебель." },
  { t: "Комплектация под проект", d: "Рассчитаем панели и монтажные элементы для вашей стены." },
  { t: "Монтаж под ключ", d: "Замер, поставка и установка — одной командой." },
];

const COMMERCIAL = ["Офисы", "Салоны красоты", "Кафе и рестораны", "Отели", "Клиники", "Ритейл"];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] overflow-hidden">
        <img src={IMG.hero} alt="Гостиная с акцентной стеной из декоративных панелей светлого дерева" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1088} fetchPriority="high" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="container-x relative flex min-h-[inherit] flex-col justify-end pb-16 pt-32 text-ink-foreground md:pb-24">
          <p className="eyebrow !text-ink-foreground/80 fade-up">Декоративные стеновые панели · Алматы</p>
          <h1 className="display mt-5 text-6xl sm:text-7xl md:text-[8.5rem] fade-up">
            Новая стена.<br />Новый интерьер.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/85 fade-up">
            Панели Alfix для вашего интерьера. Подберём фактуру, рассчитаем количество листов и поможем с монтажом.
          </p>
          <p className="mt-5 text-2xl font-semibold text-ink-foreground">
            {PANEL_MODELS[0]?.sheetPrice != null ? formatPrice(PANEL_MODELS[0].sheetPrice) : "Цена уточняется"} за лист
            <span className="mt-1 block text-sm font-normal text-ink-foreground/80">1 200 × 2 900 мм · монтаж и доставка отдельно</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3 fade-up">
            <Button asChild variant="hero" size="lg"><Link to="/calculator">Рассчитать стоимость</Link></Button>
            <Button asChild variant="heroOutline" size="lg"><Link to="/catalog">Смотреть коллекцию</Link></Button>
          </div>
          <p className="mt-8 text-sm text-ink-foreground/70">Для квартир, домов и коммерческих пространств в Алматы</p>
        </div>
      </section>

      {/* VALUE */}
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <div key={b.t} className="border-t border-foreground pt-6">
              <span className="text-xs text-muted-foreground">0{i + 1}</span>
              <h2 className="display mt-3 text-3xl">{b.t}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BEFORE AFTER */}
      <section className="bg-sand/50 section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead eyebrow="До и после" title="Одна стена меняет всё пространство" text="Потяните разделитель, чтобы увидеть, как простая окрашенная стена становится архитектурным акцентом." />
            <Button asChild size="lg" className="mt-8"><Link to="/calculator">Преобразить мою стену</Link></Button>
          </div>
          <BeforeAfter />
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="container-x section-y">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Решения" title="Выберите пространство" />
          <Link to="/solutions" className="text-sm underline underline-offset-4">Все решения</Link>
        </div>
        <SolutionCards />
      </section>

      {/* COLLECTIONS */}
      <section className="container-x pb-20 md:pb-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Коллекция" title="Панели Alfix и идеи для интерьера" text="Предложение Alfix — 7 500 ₸ за лист. Остальные карточки — концепты для подбора стиля; соответствие фактурам поставщика уточним при заказе." />
          <Link to="/catalog" className="text-sm underline underline-offset-4">Весь каталог</Link>
        </div>
        <FeaturedProducts />
      </section>

      {/* HOW */}
      <section className="container-x pb-20 md:pb-32">
        <SectionHead eyebrow="Как мы работаем" title="Четыре понятных шага" text="Вы всегда знаете, что происходит и какой следующий шаг." className="mb-12" />
        <HowItWorks />
      </section>

      {/* COMPARISON */}
      <section className="bg-card section-y border-y border-border">
        <div className="container-x">
          <SectionHead eyebrow="Сравнение" title="Сравните варианты до начала ремонта" className="mb-12" />
          <CostComparison />
          <Button asChild size="lg" className="mt-10"><Link to="/calculator">Рассчитать мой проект</Link></Button>
        </div>
      </section>

      {/* CALC */}
      <section className="container-x section-y">
        <SectionHead eyebrow="Калькулятор" title="Сколько панелей нужно для вашей стены" className="mb-12" />
        <Calculator compact />
      </section>

      {/* VISUALIZER */}
      <section className="bg-sand/50 section-y">
        <div className="container-x">
          <SectionHead eyebrow="Визуализация" title="Посмотрите, как панели изменят ваш интерьер" className="mb-12" />
          <Visualizer />
        </div>
      </section>

      {/* PROJECTS */}
      <section className="container-x section-y">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Вдохновение" title="Интерьеры с панелями" text="Концепт-проекты, демонстрирующие возможности коллекции. Реальные проекты появятся здесь после первых установок." />
          <Link to="/inspiration" className="text-sm underline underline-offset-4">Вся галерея</Link>
        </div>
        <ProjectGrid limit={3} />
      </section>

      {/* DESIGNERS */}
      <section className="bg-ink text-ink-foreground section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <div className="eyebrow !text-ink-foreground/60 mb-4">Дизайнерам и архитекторам</div>
            <h2 className="display text-4xl md:text-6xl">Материалы, с которыми удобно работать</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 text-ink-foreground/85">
              {["Коллекция образцов", "Технические характеристики", "Консультация по подбору", "Расчёты по проекту", "Персональный менеджер", "Условия партнёрства"].map((b) => (
                <li key={b} className="border-t border-ink-foreground/15 pt-3">{b}</li>
              ))}
            </ul>
            <Button asChild variant="hero" size="lg" className="mt-10"><Link to="/designers">Стать партнёром</Link></Button>
          </div>
          <img src={IMG.samples} alt="Образцы фактур панелей WALLERA" loading="lazy" width={1600} height={1000} className="aspect-[4/3] w-full rounded-sm object-cover" />
        </div>
      </section>

      {/* COMMERCIAL */}
      <section className="container-x section-y grid gap-12 lg:grid-cols-[1.2fr_1fr] items-center">
        <img src={IMG.commercial} alt="Ресепшн салона красоты с панелями светлого дерева" loading="lazy" width={1200} height={1500} className="aspect-[4/5] w-full rounded-sm object-cover lg:aspect-[5/4]" />
        <div>
          <SectionHead eyebrow="Для бизнеса" title="Интерьеры, которые работают на ваш бренд" />
          <div className="mt-8 flex flex-wrap gap-2">
            {COMMERCIAL.map((c) => <span key={c} className="rounded-sm border border-border px-3 py-1.5 text-sm">{c}</span>)}
          </div>
          <p className="mt-8 text-muted-foreground">От брифа до монтажа: обсуждаем задачу, подбираем материалы, готовим коммерческое предложение и координируем установку с графиком объекта.</p>
          <Button asChild size="lg" className="mt-8"><Link to="/business">Обсудить коммерческий проект</Link></Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-20 md:pb-32 grid gap-12 lg:grid-cols-[1fr_2fr]">
        <SectionHead eyebrow="Вопросы" title="Частые вопросы" />
        <FaqList items={FAQ} />
      </section>

      {/* LEAD */}
      <section className="bg-sand/50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead eyebrow="Заявка" title="Получите расчёт для вашего пространства" text="Оставьте контакты — уточним размеры, предложим коллекции и подготовим смету." />
          <LeadForm type="estimate" source="home_form" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
