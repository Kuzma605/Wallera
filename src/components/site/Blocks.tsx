import { useState, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { IMG, type ImageKey } from "@/data/images";
import { PRODUCTS, unitLabel, type Product } from "@/data/products";
import { SOLUTIONS, PROJECTS } from "@/data/content";
import { formatPrice } from "@/config/site";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function SectionHead({ eyebrow, title, text, align = "left", className }: { eyebrow?: string; title: string; text?: string; align?: "left" | "center"; className?: string }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
      <h2 className="display text-4xl md:text-6xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Хлебные крошки" className="text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link to="/" className="hover:text-foreground">Главная</Link></li>
        {items.map((i) => (
          <li key={i.label} className="flex items-center gap-1">
            <ChevronRight className="h-3 w-3" />
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {i.to ? <Link to={i.to as any} className="hover:text-foreground">{i.label}</Link> : <span aria-current="page" className="text-foreground">{i.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, text, image, crumbs, children }: { eyebrow?: string; title: string; text?: string; image?: ImageKey; crumbs: { label: string; to?: string }[]; children?: React.ReactNode }) {
  if (!image) {
    return (
      <section className="container-x pt-10 pb-12 md:pt-14 md:pb-20">
        <Crumbs items={crumbs} />
        <div className="mt-10 max-w-4xl fade-up">
          {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
          <h1 className="display text-5xl md:text-7xl">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{text}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </section>
    );
  }
  return (
    <section>
      <div className="container-x pt-8"><Crumbs items={crumbs} /></div>
      <div className="container-x mt-8 grid items-end gap-10 pb-16 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-5 fade-up">
          {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
          <h1 className="display text-5xl md:text-7xl">{title}</h1>
          {text && <p className="mt-6 text-lg text-muted-foreground">{text}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <div className="md:col-span-7 overflow-hidden rounded-sm">
          <img src={IMG[image]} alt={title} className="aspect-[4/3] w-full object-cover" width={1200} height={900} />
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ p, view = "grid" }: { p: Product; view?: "grid" | "list" }) {
  return (
    <article className={cn("group flex", view === "grid" ? "flex-col" : "flex-col sm:flex-row gap-6 border-b border-border pb-6")}>
      <Link to="/catalog/$slug" params={{ slug: p.slug }} className={cn("block overflow-hidden rounded-sm bg-muted", view === "list" && "sm:w-64 shrink-0")}>
        <img src={IMG[p.images[0] ?? "samples"]} alt={`Панель ${p.name}, коллекция «${p.collection}»`} loading="lazy" width={600} height={750} className="aspect-[4/5] w-full object-cover img-zoom" />
      </Link>
      <div className={cn("flex flex-1 flex-col", view === "grid" && "pt-5")}>
        <div className="eyebrow">{p.collection}</div>
        <h3 className="display mt-2 text-2xl">{p.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {p.dimensions ? `${p.dimensions.width}×${p.dimensions.height} мм` : "Размеры уточняются"}
        </p>
        <p className="mt-3 text-sm">
          {p.price != null ? <><span className="font-semibold">{formatPrice(p.price)}</span> <span className="text-muted-foreground">{unitLabel(p.pricing_unit)}</span></> : <span className="text-muted-foreground">{p.stock_status === "preorder" ? "Под заказ · цена по запросу" : `Цена уточняется · ${unitLabel(p.pricing_unit)}`}</span>}
        </p>
        {p.placeholder && <p className="mt-1 text-[11px] uppercase tracking-wider text-olive">Образец карточки</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild size="sm" variant="outline"><Link to="/catalog/$slug" params={{ slug: p.slug }}>Подробнее</Link></Button>
          {p.calc !== false && <Button asChild size="sm" variant="ghost"><Link to="/calculator" search={{ product: p.slug }}>Рассчитать для моей стены</Link></Button>}
        </div>
      </div>
    </article>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`f${i}`} className="border-border">
          <AccordionTrigger className="py-6 text-left text-lg font-normal hover:no-underline">{f.q}</AccordionTrigger>
          <AccordionContent className="pb-6 text-base text-muted-foreground max-w-3xl">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const move = useCallback((clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);
  return (
    <div>
      <div
        ref={ref}
        className="relative aspect-[16/10] select-none overflow-hidden rounded-sm touch-none"
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
      >
        <img src={IMG.after} alt="После: стена с панелями в ореховом тоне" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1600} height={1000} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={IMG.before} alt="До: пустая окрашенная стена" className="h-full w-full object-cover" loading="lazy" width={1600} height={1000} />
        </div>
        <div className="absolute inset-y-0 w-px bg-ink-foreground" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink-foreground text-ink text-xs font-semibold shadow-soft">⟷</div>
        </div>
        <span className="absolute left-4 top-4 rounded-sm bg-ink/70 px-3 py-1 text-xs text-ink-foreground">До</span>
        <span className="absolute right-4 top-4 rounded-sm bg-ink/70 px-3 py-1 text-xs text-ink-foreground">После</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Сравнение до и после" className="absolute inset-x-0 bottom-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Концепт-визуализация. Не является фотографией выполненного проекта.</p>
    </div>
  );
}

export function SolutionCards({ group, limit }: { group?: "space" | "material" | "business"; limit?: number } = {}) {
  const items = SOLUTIONS.filter((s) => !group || s.group === group).slice(0, limit);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <Link key={s.slug} to={`/solutions/${s.slug}` as any} className="group relative block overflow-hidden rounded-sm">
          <img src={IMG[s.image]} alt={`${s.title} — декоративные панели`} loading="lazy" width={600} height={800} className="aspect-[3/4] w-full object-cover img-zoom" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
            <h3 className="display text-3xl">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-foreground/80">{s.short}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm">Смотреть <ArrowUpRight className="h-4 w-4" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ProjectGrid({ limit }: { limit?: number }) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((p, i) => (
        <article key={p.id} className={cn("group", i % 3 === 1 && "md:mt-16")}>
          <div className="overflow-hidden rounded-sm">
            <img src={IMG[p.image]} alt={p.title} loading="lazy" width={600} height={750} className="aspect-[4/5] w-full object-cover img-zoom" />
          </div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="display text-2xl">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.type} · {p.collection}</p>
            </div>
            <span className="shrink-0 rounded-sm border border-border px-2 py-1 text-[10px] uppercase tracking-wider text-olive">Концепт</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HowItWorks() {
  const steps = [
    { t: "Вы выбираете стиль", d: "Смотрите коллекцию и решения — или присылаете фото стены и референсы." },
    { t: "Мы рассчитываем количество и стоимость", d: "Считаем площадь, раскрой и комплектацию. Вы получаете понятную смету." },
    { t: "Согласовываем материал и комплектацию", d: "Показываем образцы, уточняем детали: подсветку, торцы, проёмы." },
    { t: "Вы получаете панели или заказываете монтаж", d: "Забираете комплект для самостоятельной установки или доверяете монтаж нам." },
  ];
  return (
    <ol className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.t} className="bg-background p-8">
          <div className="display text-5xl text-wood">0{i + 1}</div>
          <h3 className="mt-6 text-lg font-semibold">{s.t}</h3>
          <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function CostComparison() {
  const [tradDays, setTradDays] = useState(10);
  const [panelDays, setPanelDays] = useState(2);
  const rows = [
    { f: "Этапы работ", a: "Выравнивание, шпаклёвка, грунт, декоративная отделка", b: "Подготовка основания (при необходимости) и монтаж панелей" },
    { f: "Виды материалов", a: "Несколько смесей, грунтов и покрытий", b: "Комплект панелей и монтажных элементов" },
    { f: "Специалисты", a: "Штукатур, маляр, иногда декоратор", b: "Монтажник или самостоятельно — зависит от модели" },
    { f: "Срок проекта", a: `≈ ${tradDays} дн. (ваша оценка)`, b: `≈ ${panelDays} дн. (ваша оценка)` },
    { f: "Стоимость", a: "Рассчитывается по смете подрядчика", b: "Рассчитаем по выбранной коллекции" },
  ];
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-foreground">
              <th className="py-4 pr-4 font-medium text-muted-foreground">Критерий</th>
              <th className="py-4 pr-4 font-medium">Традиционный декоративный ремонт</th>
              <th className="py-4 font-medium">Решение с панелями</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.f} className="border-b border-border align-top">
                <td className="py-5 pr-4 text-muted-foreground">{r.f}</td>
                <td className="py-5 pr-4">{r.a}</td>
                <td className="py-5">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Slider label="Ваша оценка срока традиционного ремонта, дней" v={tradDays} set={setTradDays} />
        <Slider label="Ваша оценка срока с панелями, дней" v={panelDays} set={setPanelDays} />
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Значения редактируемые и служат для сравнения. Фактические сроки зависят от размера стены, состояния основания и сложности проекта.</p>
    </div>
  );
}

function Slider({ label, v, set }: { label: string; v: number; set: (n: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm"><span className="text-muted-foreground">{label}</span><span className="font-semibold">{v}</span></span>
      <input type="range" min={1} max={30} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full accent-foreground" />
    </label>
  );
}

const SCENARIOS = [
  { id: "living", label: "Гостиная" },
  { id: "bedroom", label: "Спальня" },
  { id: "commercial", label: "Коммерческое" },
];
const VIS: Record<string, Record<string, ImageKey>> = {
  living: { "nordic-light": "hero", "walnut-line": "after", "stone-grey": "tvWall", "urban-concrete": "living" },
  bedroom: { "nordic-light": "bedroom", "walnut-line": "bedroom", "stone-grey": "bedroom", "urban-concrete": "bedroom" },
  commercial: { "nordic-light": "commercial", "walnut-line": "commercial", "stone-grey": "commercial", "urban-concrete": "commercial" },
};

/**
 * Static concept viewer. Integration point for future customer photo upload + AI visualisation:
 * replace `VIS` lookup with a server function that receives an uploaded photo and a product slug.
 */
export function Visualizer() {
  const [sc, setSc] = useState("living");
  const [pr, setPr] = useState("nordic-light");
  const options = PRODUCTS.filter((p) => p.slug in (VIS["living"] ?? {}));
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <div className="space-y-8">
        <div>
          <div className="eyebrow mb-3">Пространство</div>
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((s) => (
              <button key={s.id} onClick={() => setSc(s.id)} aria-pressed={sc === s.id} className={cn("h-10 rounded-sm border px-4 text-sm", sc === s.id ? "border-foreground bg-foreground text-background" : "border-input hover:border-foreground")}>{s.label}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow mb-3">Коллекция</div>
          <div className="grid grid-cols-2 gap-2">
            {options.map((p) => (
              <button key={p.slug} onClick={() => setPr(p.slug)} aria-pressed={pr === p.slug} className={cn("rounded-sm border p-3 text-left text-sm", pr === p.slug ? "border-foreground bg-card" : "border-input hover:border-foreground")}>
                <span className="block font-medium">{p.name}</span>
                <span className="text-xs text-muted-foreground">{p.collection}</span>
              </button>
            ))}
          </div>
        </div>
        <Button asChild size="lg"><Link to="/contacts">Обсудить мой интерьер</Link></Button>
      </div>
      <div>
        <div className="overflow-hidden rounded-sm">
          <img key={sc + pr} src={IMG[VIS[sc]?.[pr] ?? "hero"]} alt="Пример интерьера с выбранной коллекцией" loading="lazy" width={1600} height={1000} className="aspect-[16/10] w-full object-cover fade-up" />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Пример интерьера из галереи, а не визуализация вашей комнаты. Персональная визуализация по фото — скоро.</p>
      </div>
    </div>
  );
}

export function FinalCta({ title = "Ваша новая стена начинается с одной идеи", image = "hero" as ImageKey }) {
  return (
    <section className="relative overflow-hidden">
      <img src={IMG[image]} alt="" aria-hidden="true" loading="lazy" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/60" />
      <div className="container-x relative section-y text-center text-ink-foreground">
        <h2 className="display mx-auto max-w-4xl text-5xl md:text-7xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-foreground/80">Расскажите, какое пространство вы хотите изменить. Поможем подобрать решение и подготовим расчёт.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="hero" size="lg"><Link to="/calculator">Рассчитать стоимость</Link></Button>
          <Button asChild variant="heroOutline" size="lg"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={onWhatsappClick("final_cta")}>Написать в WhatsApp</a></Button>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProducts({ slugs }: { slugs?: string[] }) {
  const items = slugs ? PRODUCTS.filter((p) => slugs.includes(p.slug)) : PRODUCTS.filter((p) => p.featured);
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((p) => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}
