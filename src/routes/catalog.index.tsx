import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { PRODUCTS, CATEGORIES, COLOURS, STYLES } from "@/data/products";
import { PageHero, ProductCard } from "@/components/site/Blocks";
import { fieldCls } from "@/components/site/LeadForm";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ld, catalogListSchema } from "@/lib/schema";

const search = z.object({ category: z.string().optional() });

export const Route = createFileRoute("/catalog/")({
  validateSearch: (s) => search.parse(s),
  head: () => ({
    ...seo({
      title: "Каталог стеновых панелей в Алматы: бамбуковые WPC, SPC, гибкий камень, рейки — WALLERA",
      description: "Бамбуковые панели WPC 5–18 мм, SPC-плитка для ванной, гибкие панели под травертин, рейки, HD-печать, трудногорючие панели B1 и прозрачные LED-экраны. Панели Alfix — 7 500 ₸ за лист. Расчёт и монтаж в Алматы.",
      path: "/catalog",
    }),
    scripts: [ld(catalogListSchema(PRODUCTS))],
  }),
  component: Catalog,
});

function Catalog() {
  const { category: initialCat } = Route.useSearch();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(initialCat ?? "");
  const [colour, setColour] = useState("");
  const [style, setStyle] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");
  const [view, setView] = useState<"grid" | "list">("grid");

  const items = useMemo(() => {
    const mp = parseFloat(maxPrice);
    const list = PRODUCTS.filter(
      (p) =>
        (!q || (p.name + p.collection + p.description).toLowerCase().includes(q.toLowerCase())) &&
        (!cat || p.category === cat) &&
        (!colour || p.colour === colour) &&
        (!style || p.style === style) &&
        (!mp || (p.price != null && p.price <= mp)),
    );
    if (sort === "default") return list;
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      const pa = a.price ?? Infinity;
      const pb = b.price ?? Infinity;
      return sort === "price_asc" ? pa - pb : (b.price ?? -1) - (a.price ?? -1);
    });
  }, [q, cat, colour, style, maxPrice, sort]);

  const reset = () => { setQ(""); setCat(""); setColour(""); setStyle(""); setMaxPrice(""); setSort("default"); };
  const active = q || cat || colour || style || maxPrice;

  return (
    <>
      <PageHero crumbs={[{ label: "Каталог" }]} eyebrow="Коллекция WALLERA" title="Декоративные стеновые панели" text="Панели Alfix в наличии — 7 500 ₸ за лист 1 200 × 2 900 мм. Под заказ: бамбуковые панели WPC, SPC-плитка для влажных зон, гибкие панели для колонн и арок, рейки, печать любого изображения, трудногорючие панели B1 и прозрачные LED-экраны. Карточки по стилям — концепты интерьеров для подбора." />
      <section className="container-x pb-24">
        <div className="mb-6 flex flex-wrap gap-2">
          <Chip on={!cat} onClick={() => setCat("")}>Все</Chip>
          {CATEGORIES.map((c) => <Chip key={c.id} on={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</Chip>)}
        </div>
        <div className="grid gap-3 border-y border-border py-5 sm:grid-cols-2 lg:grid-cols-6">
          <input aria-label="Поиск" placeholder="Поиск" value={q} onChange={(e) => setQ(e.target.value)} className={cn(fieldCls, "lg:col-span-2")} />
          <select aria-label="Цвет" value={colour} onChange={(e) => setColour(e.target.value)} className={fieldCls}>
            <option value="">Любой цвет</option>{COLOURS.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Стиль" value={style} onChange={(e) => setStyle(e.target.value)} className={fieldCls}>
            <option value="">Любой стиль</option>{STYLES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input aria-label="Цена до, ₸" type="number" min={0} placeholder="Цена до, ₸" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={fieldCls} />
          <select aria-label="Сортировка" value={sort} onChange={(e) => setSort(e.target.value)} className={fieldCls}>
            <option value="default">Рекомендуемые</option>
            <option value="name">По названию</option>
            <option value="price_asc">Цена: по возрастанию</option>
            <option value="price_desc">Цена: по убыванию</option>
          </select>
        </div>
        <div className="flex items-center justify-between py-5 text-sm text-muted-foreground">
          <span>Найдено: {items.length}</span>
          <div className="flex items-center gap-3">
            {active && <button onClick={reset} className="underline underline-offset-4 text-foreground">Сбросить фильтры</button>}
            <button aria-label="Сетка" aria-pressed={view === "grid"} onClick={() => setView("grid")} className={cn("p-2", view === "grid" && "text-foreground")}><LayoutGrid className="h-4 w-4" /></button>
            <button aria-label="Список" aria-pressed={view === "list"} onClick={() => setView("list")} className={cn("p-2", view === "list" && "text-foreground")}><List className="h-4 w-4" /></button>
          </div>
        </div>
        {items.length === 0 ? (
          <div className="py-24 text-center">
            <p className="display text-3xl">Ничего не найдено</p>
            <p className="mt-2 text-muted-foreground">Цены позиций под заказ рассчитываются индивидуально, поэтому фильтр по цене показывает только товары с фиксированной ценой.</p>
            <Button className="mt-6" onClick={reset}>Сбросить фильтры</Button>
          </div>
        ) : (
          <div className={cn(view === "grid" ? "grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" : "space-y-6")}>
            {items.map((p) => <ProductCard key={p.id} p={p} view={view} />)}
          </div>
        )}
        <div className="mt-20 rounded-sm bg-sand/60 p-8 md:p-12 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="display text-3xl md:text-4xl">Нужны образцы?</h2>
            <p className="mt-2 text-muted-foreground">Запросите образцы фактур перед выбором.</p>
          </div>
          <Button asChild size="lg"><Link to="/contacts">Запросить образцы</Link></Button>
        </div>
      </section>
    </>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={on} className={cn("h-10 rounded-sm border px-4 text-sm transition-colors", on ? "border-foreground bg-foreground text-background" : "border-input hover:border-foreground")}>
      {children}
    </button>
  );
}
