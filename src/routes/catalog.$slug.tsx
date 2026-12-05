import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getProduct, PRODUCTS, unitLabel, stockLabel } from "@/data/products";
import { IMG } from "@/data/images";
import { formatPrice } from "@/config/site";
import { Crumbs, ProductCard } from "@/components/site/Blocks";
import { Calculator } from "@/components/site/Calculator";
import { LeadForm } from "@/components/site/LeadForm";
import { whatsappUrl, onWhatsappClick } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { ld, productSchema, ORIGIN } from "@/lib/schema";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/catalog/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Товар недоступен — WALLERA" }, { name: "robots", content: "noindex" }] };
    const title = `${p.name} — ${p.collection} | Стеновые панели WALLERA`;
    const description = `${p.description}${p.price != null ? ` ${formatPrice(p.price)} за лист.` : ""} Расчёт и монтаж в Алматы.`;
    return {
      ...seo({ title, description, path: `/catalog/${params.slug}`, type: "product", image: IMG[p.images[0] ?? "samples"] }),
      scripts: [
        ...(productSchema(p) ? [ld(productSchema(p)!)] : []),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Главная", item: `${ORIGIN}/` },
              { "@type": "ListItem", position: 2, name: "Каталог", item: `${ORIGIN}/catalog` },
              { "@type": "ListItem", position: 3, name: p.name, item: `${ORIGIN}/catalog/${p.slug}` },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="display text-5xl">Товар недоступен</h1>
      <p className="mt-4 text-muted-foreground">Эта модель не найдена или снята с продажи.</p>
      <Button asChild className="mt-8"><Link to="/catalog">Перейти в каталог</Link></Button>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const [zoom, setZoom] = useState(false);
  useEffect(() => { track("product_viewed", { slug: p.slug }); setImg(0); }, [p.slug]);
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.category === p.category || x.style === p.style)).slice(0, 4);
  const rel = related.length ? related : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);

  return (
    <>
      <div className="container-x pt-8">
        <Crumbs items={[{ label: "Каталог", to: "/catalog" }, { label: p.name }]} />
      </div>
      <section className="container-x grid gap-12 py-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <button onClick={() => setZoom((z) => !z)} className={cn("block w-full overflow-hidden rounded-sm bg-muted", zoom ? "cursor-zoom-out" : "cursor-zoom-in")} aria-label="Увеличить изображение">
            <img src={IMG[p.images[img] ?? "samples"]} alt={`${p.name} — ${p.collection}`} width={1200} height={1000} className={cn("aspect-[6/5] w-full object-cover transition-transform duration-700", zoom && "scale-150")} />
          </button>
          <div className="mt-3 flex gap-3">
            {p.images.map((k, i) => (
              <button key={k} onClick={() => setImg(i)} aria-label={`Фото ${i + 1}`} className={cn("h-20 w-24 overflow-hidden rounded-sm border-2", i === img ? "border-foreground" : "border-transparent")}>
                <img src={IMG[k]} alt={`${p.name} — фото ${i + 1}`} className="h-full w-full object-cover" loading="lazy" width={96} height={80} />
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Изображения — визуализации интерьеров. Образцы и фото реальных декоров покажем по запросу.</p>
        </div>
        <div>
          <div className="eyebrow">{p.collection}</div>
          <h1 className="display mt-3 text-5xl md:text-6xl">{p.name}</h1>
          {p.placeholder && <p className="mt-2 text-xs uppercase tracking-wider text-olive">Концепт интерьера — соответствие фактурам Alfix уточняется</p>}
          <p className="mt-6 text-lg text-muted-foreground">{p.description}</p>
          <div className="mt-8 border-y border-border py-6">
            <div className="text-2xl">{p.price != null ? formatPrice(p.price) : p.stock_status === "preorder" ? "Цена по запросу" : "Цена уточняется"}</div>
            <div className="mt-1 text-sm text-muted-foreground">Единица продажи: {unitLabel(p.pricing_unit)} · {stockLabel(p.stock_status)}</div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <Spec k="Размер" v={p.dimensions ? `${p.dimensions.width}×${p.dimensions.height} мм` : "Уточняется"} />
            <Spec k="Толщина" v={p.thickness ? `${String(p.thickness).replace(".", ",")} мм` : "Уточняется"} />
            <Spec k="Цвет" v={p.colour} />
            <Spec k="Стиль" v={p.style} />
          </dl>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Button asChild size="lg"><a href={p.calc === false ? "#quote" : "#calc"}>{p.calc === false ? "Получить расчёт" : "Рассчитать проект"}</a></Button>
            <Button asChild size="lg" variant="outline"><a href="#quote">Уточнить наличие</a></Button>
            <Button asChild size="lg" variant="whatsapp" className="sm:col-span-2">
              <a href={whatsappUrl(`Здравствуйте! Интересует панель ${p.name} (${p.collection}). Подскажите цену и наличие.`)} target="_blank" rel="noopener noreferrer" onClick={onWhatsappClick("product")}>Спросить в WhatsApp</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 border-t border-border py-16 md:grid-cols-3">
        <Info title="Технические характеристики">
          <ul className="space-y-2">{p.technical_specifications.map((s) => <li key={s.label} className="flex justify-between gap-4 border-b border-border pb-2"><span className="text-muted-foreground">{s.label}</span><span className="text-right">{s.value}</span></li>)}</ul>
          {p.certification_documents.length === 0 && <p className="mt-3 text-xs text-muted-foreground">{p.stock_status === "preorder" ? "Характеристики — по данным производителя. Протоколы испытаний предоставим по запросу." : "Документы предоставляются по запросу после подтверждения поставщиком."}</p>}
        </Info>
        <Info title="Монтаж"><p>{p.installation_notes}</p></Info>
        <Info title="Уход"><p>{p.care_instructions}</p>
          <p className="mt-4 text-muted-foreground">Сопутствующие элементы (торцевые профили, уголки, крепёж) подбираются под проект — уточните у менеджера.</p>
        </Info>
      </section>

      {p.calc !== false && (
        <section id="calc" className="bg-sand/50 section-y scroll-mt-24">
          <div className="container-x">
            <h2 className="display text-4xl md:text-5xl mb-10">Рассчитать для моей стены</h2>
            <Calculator initialProduct={p.slug} />
          </div>
        </section>
      )}

      <section id="quote" className="container-x section-y grid gap-12 lg:grid-cols-2 scroll-mt-24">
        <div>
          <h2 className="display text-4xl md:text-5xl">Уточнить наличие или крупный заказ</h2>
          <p className="mt-4 text-muted-foreground">Для больших объёмов подготовим индивидуальное предложение.</p>
        </div>
        <LeadForm type="estimate" source={`product:${p.slug}`} context={{ selected_product: p.name }} extraFields={[{ name: "area", label: "Площадь, м²", type: "number", placeholder: "Например, 40" }]} />
      </section>

      <section className="container-x pb-24">
        <h2 className="display text-4xl mb-10">Похожие коллекции</h2>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{rel.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </section>
    </>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return <div><dt className="text-muted-foreground">{k}</dt><dd className="mt-1">{v}</dd></div>;
}
function Info({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="text-sm"><h2 className="display text-2xl mb-4">{title}</h2>{children}</div>;
}
