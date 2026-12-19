import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHead, ProductCard, FaqList } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { PRODUCTS, getProduct } from "@/data/products";
import { IMG, type ImageKey } from "@/data/images";
import { seo, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ld } from "@/lib/schema";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";

const POSTER = getProduct("transparent-led-poster")!;
const MATERIALS = [
  "wpc-bamboo-8",
  "hd-print",
  "fireproof-a1",
  "flexible-spc",
  "wpc-rails",
  "aluminium-light-profiles",
]
  .map((s) => PRODUCTS.find((p) => p.slug === s))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

const WHY = [
  {
    t: "Стена остаётся видна",
    d: "У прозрачного экрана нет сплошной задней панели: декор за ним не теряется, а изображение будто висит в воздухе.",
  },
  {
    t: "Контент с телефона",
    d: "Фото, видео и акции загружаются по Wi-Fi, USB или HDMI за минуту — без дизайнера и монтажника.",
  },
  {
    t: "Переезжает куда нужно",
    d: "Экран стоит на колёсной базе и перевозится в кейсе: ресепшн сегодня, выставка завтра.",
  },
];

const PACKAGES: { t: string; for: string; img: ImageKey; items: string[]; mode: string }[] = [
  {
    t: "Медиа-стена для бизнеса",
    for: "Кафе, рестораны, отели, шоурумы",
    img: "mediaBusiness",
    items: [
      "Фирменная стена из панелей с логотипом",
      "Рейки и световые профили",
      "Прозрачный LED-постер перед стеной",
      "Скрытая подсветка",
    ],
    mode: "Покупка",
  },
  {
    t: "Витрина и ресепшн",
    for: "Магазины, салоны, клиники, офисы продаж",
    img: "commercial",
    items: [
      "Акцентная стена: камень, мрамор или рейки",
      "1–2 прозрачных LED-постера",
      "Контент: акции, новинки, прайс",
    ],
    mode: "Покупка",
  },
  {
    t: "Выставки и мероприятия",
    for: "Презентации, выставки, открытия, фотозоны",
    img: "living",
    items: [
      "Брендированная стена-фотозона",
      "LED-постеры на колёсах",
      "Доставка, установка и вывоз",
    ],
    mode: "Аренда",
  },
  {
    t: "Премиум ТВ-зона",
    for: "Квартиры и дома",
    img: "mediaTvZone",
    items: [
      "Панель WPC 8 мм под мрамор или камень",
      "Рейки по бокам",
      "Золотые световые профили",
      "Подсветка потолка и тумбы",
    ],
    mode: "Покупка",
  },
];

const STEPS = [
  { t: "Заявка", d: "Фото помещения, размеры стены и задача: реклама, имидж, мероприятие." },
  { t: "Визуализация", d: "Показываем, как будет выглядеть стена с экраном в вашем интерьере." },
  { t: "Смета и договор", d: "Материалы, экран, монтаж — одна смета." },
  { t: "Поставка", d: "Панели и экран под заказ, сроки называем при расчёте." },
  { t: "Монтаж и запуск", d: "Монтируем стену, настраиваем экран и загружаем первый контент." },
];

const FAQ_MEDIA = [
  {
    q: "Что такое прозрачный LED-постер?",
    a: "Отдельностоящий светодиодный экран высотой 2 м с открытой решётчатой конструкцией. Между линейками светодиодов видно то, что за экраном, поэтому он не закрывает интерьер, а изображение кажется парящим.",
  },
  {
    q: "Можно ли поставить экран перед любой стеной?",
    a: "Да, экран отдельностоящий и не крепится к стене. Лучше всего он смотрится перед выразительным декором — поэтому мы предлагаем стену и экран как единое решение.",
  },
  {
    q: "Как загружать контент?",
    a: "Со смартфона или компьютера по Wi-Fi, через USB или HDMI. Подходят фото и видео; при передаче экрана покажем, как это делать.",
  },
  {
    q: "Можно ли взять экран в аренду на день?",
    a: "Да, для мероприятий и выставок предлагаем аренду с доставкой и установкой. Стоимость зависит от срока и количества экранов.",
  },
  {
    q: "Какие панели подходят для ресторанов и ТЦ по пожарной безопасности?",
    a: "Предлагаем трудногорючие панели класса B1 на негорючей стекломагниевой основе (по данным производителя). Если проект требует негорючую отделку, подбираем материал под требования объекта.",
  },
  {
    q: "Сколько стоит медиа-стена?",
    a: "Зависит от площади стены, материалов и количества экранов. Пришлите фото и размеры — подготовим визуализацию и смету.",
  },
];

export const Route = createFileRoute("/media-walls")({
  head: () => ({
    ...seo({
      title: "Медиа-стены и прозрачные LED-экраны в Алматы — WALLERA",
      description:
        "Декоративные стеновые панели и прозрачные LED-постеры P3.91: фирменные стены, ресепшн, витрины, ТВ-зоны. Покупка и аренда экранов, дизайн, поставка и монтаж под ключ в Алматы.",
      path: "/media-walls",
      image: IMG.mediaBusiness,
    }),
    scripts: [ld(faqSchema(FAQ_MEDIA)), ld(breadcrumbSchema([["Медиа-стены", "/media-walls"]]))],
  }),
  component: MediaWalls,
});

function MediaWalls() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Медиа-стены" }]}
        eyebrow="Медиа-стены · Алматы"
        title="Стена, которая работает на ваш бренд"
        text="Декоративные панели и прозрачные LED-экраны в одном решении: дизайн, поставка и монтаж под ключ. Экран не закрывает стену — между светодиодными линейками виден декор."
        image="mediaBusiness"
      >
        <Button asChild size="lg">
          <a href="#quote">Рассчитать проект</a>
        </Button>
        <Button asChild size="lg" variant="whatsapp">
          <a
            href={whatsappUrl("Здравствуйте! Интересует медиа-стена с LED-экраном. Объект: ")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsappClick("media_hero")}
          >
            Написать в WhatsApp
          </a>
        </Button>
      </PageHero>
      <p className="container-x -mt-12 mb-12 text-xs text-muted-foreground md:-mt-20">
        Изображение — визуализация WALLERA: фирменная стена с логотипом и прозрачный LED-постер.
      </p>

      <section className="container-x pb-20">
        <div className="grid gap-8 md:grid-cols-3">
          {WHY.map((w, i) => (
            <div key={w.t} className="border-t border-foreground pt-5">
              <span className="text-xs text-muted-foreground">0{i + 1}</span>
              <h2 className="display mt-2 text-3xl">{w.t}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ink-foreground section-y">
        <div className="container-x">
          <div className="eyebrow !text-ink-foreground/60 mb-4">Готовые решения</div>
          <h2 className="display text-4xl md:text-6xl">Выберите формат</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PACKAGES.map((p) => (
              <article key={p.t} className="overflow-hidden rounded-sm bg-ink-foreground/5">
                <img
                  src={IMG[p.img]}
                  alt={`${p.t} — визуализация`}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="display text-3xl">{p.t}</h3>
                    <span className="rounded-full border border-ink-foreground/30 px-3 py-1 text-xs">
                      {p.mode}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-foreground/60">{p.for}</p>
                  <ul className="mt-5 space-y-2 text-sm text-ink-foreground/85">
                    {p.items.map((it) => (
                      <li key={it} className="border-t border-ink-foreground/15 pt-2">
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-sm text-ink-foreground/70">Стоимость — по проекту</span>
                    <Button asChild variant="hero" size="sm">
                      <a
                        href={whatsappUrl(`Здравствуйте! Интересует решение «${p.t}». `)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onWhatsappClick("media_package")}
                      >
                        Хочу такое решение
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x section-y grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHead
            eyebrow="Экран"
            title={POSTER.name}
            text="Покупка или аренда. Монтаж не нужен: достать из кейса, включить, загрузить контент."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/catalog/$slug" params={{ slug: POSTER.slug }}>
                Подробнее об экране
              </Link>
            </Button>
          </div>
        </div>
        <dl className="divide-y divide-border border-y border-border text-sm">
          {POSTER.technical_specifications.map((s) => (
            <div key={s.label} className="flex justify-between gap-6 py-3">
              <dt className="text-muted-foreground">{s.label}</dt>
              <dd className="text-right">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-sand/50 section-y">
        <div className="container-x">
          <SectionHead eyebrow="Материалы" title="Из чего собираем медиа-стены" className="mb-12" />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {MATERIALS.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead eyebrow="Как мы работаем" title="Пять шагов до запуска" className="mb-12" />
        <ol className="grid gap-6 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border-t border-foreground pt-5">
              <span className="display text-4xl text-wood">0{i + 1}</span>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="quote" className="bg-ink text-ink-foreground section-y scroll-mt-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <div className="eyebrow !text-ink-foreground/60 mb-4">Визуализация и смета</div>
            <h2 className="display text-4xl md:text-6xl">Покажем вашу медиа-стену до покупки</h2>
            <p className="mt-5 text-ink-foreground/80">
              Пришлите фото помещения и размеры стены — подготовим визуализацию и смету: материалы,
              экран, монтаж.
            </p>
          </div>
          <div className="rounded-sm bg-background p-6 text-foreground md:p-8">
            <LeadForm
              type="commercial"
              source="media_walls"
              context={{ selected_product: "Медиа-стена" }}
              extraFields={[
                {
                  name: "area",
                  label: "Площадь стены, м²",
                  type: "number",
                  placeholder: "Например, 15",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead eyebrow="Вопросы" title="Частые вопросы о медиа-стенах" className="mb-10" />
        <FaqList items={FAQ_MEDIA} />
      </section>
    </>
  );
}
