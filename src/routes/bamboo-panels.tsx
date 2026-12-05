import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHead, ProductCard, FaqList, HowItWorks } from "@/components/site/Blocks";
import { LeadForm } from "@/components/site/LeadForm";
import { PRODUCTS } from "@/data/products";
import { IMG } from "@/data/images";
import { seo, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ld, catalogListSchema } from "@/lib/schema";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";

const LINE = PRODUCTS.filter((p) => ["wpc", "print", "fireproof"].includes(p.category));
const RAILS = PRODUCTS.filter((p) => p.category === "rails");

const BENEFITS = [
  {
    t: "Без «мокрых» работ",
    d: "Не нужны штукатурка, шпаклёвка и покраска. Панель клеится на подготовленное основание — без пыли и долгого ремонта.",
  },
  {
    t: "Лист на всю высоту",
    d: "Длина 2 800–3 000 мм: в квартире с потолком до 3 м стена собирается без горизонтальных стыков.",
  },
  {
    t: "Не боится влаги",
    d: "Полимерная основа не разбухает от воды — подходит для кухни, коридора, прихожей. Для ванной советуем SPC.",
  },
  {
    t: "Более 100 декоров",
    d: "Дерево, мрамор, камень, бетон, ткань, однотонные, металлик и печать любого изображения.",
  },
  {
    t: "Лёгкий и гибкий лист",
    d: "Проще доставить, поднять на этаж и смонтировать, чем камень или керамогранит.",
  },
  {
    t: "Без формальдегида",
    d: "Класс ENF и пожарный класс B1 — по данным производителя. Протоколы испытаний предоставим по запросу.",
  },
];

const THICKNESS = [
  { t: "5 мм", d: "Квартиры и дома: акцентные стены, спальни, гостиные. Легче и доступнее." },
  { t: "8 мм", d: "ТВ-зоны, большие стены, коридоры: жёстче лист, ровнее плоскость и стыки." },
  { t: "12–18 мм", d: "Коммерческие объекты, неровные основания, стены от 4–5 м в ширину." },
  { t: "Противоударная", d: "Места с нагрузкой: коридоры, лестницы, детские, кафе, клиники." },
];

const COMPARE: { k: string; v: [string, string, string, string] }[] = [
  { k: "Сроки", v: ["1–2 дня на стену", "1–2 дня", "1–2 недели", "1–2 недели"] },
  {
    k: "Подготовка стены",
    v: ["Ровное сухое основание", "Ровное основание", "Шпаклёвка, грунт", "Выравнивание"],
  },
  { k: "Влагостойкость", v: ["Да", "Да", "Зависит от краски", "Да"] },
  {
    k: "Жёсткость и вид",
    v: ["Плотный крупный лист", "Обычно тоньше, заметнее стыки", "Гладкая стена", "Швы и затирка"],
  },
  {
    k: "Фактуры",
    v: ["100+ декоров и печать", "Ограниченный выбор", "Только цвет", "Большой выбор"],
  },
  { k: "Грязь при монтаже", v: ["Минимум", "Минимум", "Много", "Много"] },
];

const FAQ_BAMBOO = [
  {
    q: "Что такое бамбуковые панели?",
    a: "Это стеновые панели WPC: основа из волокна бамбукового угля и полимера, сверху — декоративная плёнка PETG с рисунком дерева, камня, мрамора, ткани или однотонная. По сути это не доска из бамбука, а современный композит: лёгкий, влагостойкий и крупноформатный.",
  },
  {
    q: "Чем бамбуковые панели лучше ПВХ-панелей?",
    a: "Они толще и плотнее (5–18 мм против 5–8 мм у типичных ПВХ-панелей), крупнее по формату (лист 1,1 × 2,8 м), выглядят как цельная отделка, а не «пластиковая вагонка», и не прогибаются на стене.",
  },
  {
    q: "Можно ли использовать бамбуковые панели в ванной?",
    a: "Основа не боится воды, но для зон с прямым попаданием воды (душ, фартук у раковины) мы рекомендуем SPC-панели или SPC-плитку — они созданы для влажных помещений.",
  },
  {
    q: "Как монтируются бамбуковые панели?",
    a: "На монтажный клей по ровному сухому основанию, при неровных стенах — на каркас. Стыки и торцы закрываются алюминиевыми профилями. Одну стену, как правило, монтируем за день.",
  },
  {
    q: "Какую толщину выбрать?",
    a: "5 мм — для квартир и акцентных стен, 8 мм — для ТВ-зон и больших стен, 12–18 мм — для коммерческих объектов и неровных оснований. Подскажем по фото стены.",
  },
  {
    q: "Сколько стоят бамбуковые панели?",
    a: "Цена зависит от толщины, декора и объёма. Пришлите размеры стены — в течение дня рассчитаем количество листов, комплектующие и монтаж под ключ.",
  },
  {
    q: "Какие сроки поставки?",
    a: "Панели поставляются под заказ, срок зависит от выбранных декоров и объёма — назовём при расчёте. Панели Alfix есть в наличии.",
  },
  {
    q: "Есть ли образцы?",
    a: "Да. Покажем образцы декоров — оставьте заявку или напишите в WhatsApp.",
  },
];

export const Route = createFileRoute("/bamboo-panels")({
  head: () => ({
    ...seo({
      title: "Бамбуковые стеновые панели в Алматы — WPC 5–18 мм, 100+ декоров | WALLERA",
      description:
        "Бамбуковые панели WPC для стен в Алматы: лист 1,1 × 2,8 м, толщина 5, 8, 12–18 мм, дерево, мрамор, камень, ткань, печать на заказ. Без штукатурки и покраски, монтаж под ключ.",
      path: "/bamboo-panels",
      image: IMG.mediaTvZone,
    }),
    scripts: [
      ld(faqSchema(FAQ_BAMBOO)),
      ld(breadcrumbSchema([["Бамбуковые панели", "/bamboo-panels"]])),
      ld(catalogListSchema(LINE)),
    ],
  }),
  component: BambooPage,
});

function BambooPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Бамбуковые панели" }]}
        eyebrow="Бамбуковые панели WPC · Алматы"
        title="Бамбуковые стеновые панели"
        text="Крупноформатная отделка стен без штукатурки и покраски: лист 1,1 × 2,8 м, толщина от 5 до 18 мм, более 100 декоров — дерево, мрамор, камень, ткань и печать любого изображения."
        image="mediaTvZone"
      >
        <Button asChild size="lg">
          <a href="#quote">Рассчитать стену</a>
        </Button>
        <Button asChild size="lg" variant="whatsapp">
          <a
            href={whatsappUrl(
              "Здравствуйте! Интересуют бамбуковые панели. Хочу расчёт для стены: ",
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsappClick("bamboo_hero")}
          >
            Написать в WhatsApp
          </a>
        </Button>
      </PageHero>
      <p className="container-x -mt-12 mb-12 text-xs text-muted-foreground md:-mt-20">
        Изображение — визуализация ТВ-зоны WALLERA.
      </p>

      <section className="container-x pb-20 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <SectionHead eyebrow="Что это" title="Не доска из бамбука, а современный композит" />
        <div className="space-y-5 text-lg text-muted-foreground">
          <p>
            Основа бамбуковой панели — волокно бамбукового угля, связанное полимером (WPC). Сверху —
            плёнка PETG с рисунком дерева, камня, мрамора или ткани. Получается лёгкий, влагостойкий
            лист, который выглядит как цельная дорогая отделка.
          </p>
          <p>
            Для стен это быстрый способ получить эффект камня или дерева без тяжёлого материала,
            грязного ремонта и долгих сроков.
          </p>
        </div>
      </section>

      <section className="bg-sand/50 section-y">
        <div className="container-x">
          <SectionHead
            eyebrow="Преимущества"
            title="Почему выбирают бамбуковые панели"
            className="mb-12"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <div key={b.t} className="border-t border-foreground pt-5">
                <span className="text-xs text-muted-foreground">0{i + 1}</span>
                <h3 className="display mt-2 text-2xl">{b.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead
          eyebrow="Толщина"
          title="Какую панель выбрать"
          text="Подберём толщину под стену и бюджет — пришлите фото и размеры."
          className="mb-12"
        />
        <div className="grid gap-4 md:grid-cols-4">
          {THICKNESS.map((t) => (
            <div key={t.t} className="rounded-sm border border-border bg-card p-6">
              <div className="display text-4xl">{t.t}</div>
              <p className="mt-3 text-sm text-muted-foreground">{t.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card section-y border-y border-border">
        <div className="container-x">
          <SectionHead
            eyebrow="Сравнение"
            title="Бамбуковые панели или другая отделка"
            className="mb-10"
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-foreground text-left">
                  <th className="py-3 pr-4 font-medium text-muted-foreground"></th>
                  <th className="py-3 pr-4 font-semibold">Бамбуковая панель WPC</th>
                  <th className="py-3 pr-4 font-medium">ПВХ-панель</th>
                  <th className="py-3 pr-4 font-medium">Покраска</th>
                  <th className="py-3 font-medium">Плитка</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.k} className="border-b border-border">
                    <td className="py-3 pr-4 text-muted-foreground">{r.k}</td>
                    <td className="py-3 pr-4 font-medium">{r.v[0]}</td>
                    <td className="py-3 pr-4">{r.v[1]}</td>
                    <td className="py-3 pr-4">{r.v[2]}</td>
                    <td className="py-3">{r.v[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Сравнение ориентировочное: сроки и подготовка зависят от площади и состояния стены.
          </p>
        </div>
      </section>

      <section className="container-x section-y">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Линейка"
            title="Бамбуковые панели и спецпанели"
            text="Позиции под заказ: цену рассчитаем по вашему объёму и декору."
          />
          <Link
            to="/catalog"
            search={{ category: "wpc" }}
            className="text-sm underline underline-offset-4"
          >
            Все в каталоге
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {LINE.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="container-x pb-20 md:pb-32">
        <SectionHead
          eyebrow="Комплект"
          title="Рейки и профили к панелям"
          text="Рейки добавляют ритм и объём, алюминиевые и световые профили делают стыки аккуратными, а стену — архитектурной."
          className="mb-12"
        />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {RAILS.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="bg-sand/50 section-y">
        <div className="container-x">
          <SectionHead
            eyebrow="Где применять"
            title="Идеи для вашего пространства"
            className="mb-10"
          />
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link to="/solutions/tv-wall">ТВ-зона</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/solutions/bedroom">Спальня и изголовье</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/solutions/living-room">Гостиная</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/solutions/commercial">Офисы, кафе, салоны</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/media-walls">Медиа-стены с LED</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead
          eyebrow="Как мы работаем"
          title="От фото стены до готовой отделки"
          className="mb-12"
        />
        <HowItWorks />
      </section>

      <section id="quote" className="bg-ink text-ink-foreground section-y scroll-mt-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <div className="eyebrow !text-ink-foreground/60 mb-4">Расчёт за день</div>
            <h2 className="display text-4xl md:text-6xl">
              Рассчитаем бамбуковые панели для вашей стены
            </h2>
            <p className="mt-5 text-ink-foreground/80">
              Укажите размеры или пришлите фото — посчитаем листы, профили и монтаж под ключ.
            </p>
          </div>
          <div className="rounded-sm bg-background p-6 text-foreground md:p-8">
            <LeadForm
              type="estimate"
              source="bamboo_page"
              context={{ selected_product: "Бамбуковые панели WPC" }}
              extraFields={[
                {
                  name: "area",
                  label: "Площадь стены, м²",
                  type: "number",
                  placeholder: "Например, 12",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHead
          eyebrow="Вопросы"
          title="Частые вопросы о бамбуковых панелях"
          className="mb-10"
        />
        <FaqList items={FAQ_BAMBOO} />
      </section>
    </>
  );
}
