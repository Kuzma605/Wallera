import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { seo } from "@/lib/seo";
import { IMG } from "@/data/images";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/config/site";
import { recommendPanels } from "@/lib/advisor.functions";
import type { AdvisorResult } from "@/lib/advisor.server";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/ai-advisor")({
  head: () =>
    seo({
      title: "AI-подбор панелей по фото комнаты — WALLERA",
      description: "Загрузите фото комнаты, опишите желаемый стиль — AI подберёт подходящие декоративные стеновые панели WALLERA и даст рекомендации.",
      path: "/ai-advisor",
    }),
  component: AdvisorPage,
});

async function resize(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Не удалось обработать фото");
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}

const STYLE_HINTS = ["Сканди", "Минимализм", "Лофт", "Тёплая классика", "Тёмный акцент"];

function AdvisorPage() {
  const [image, setImage] = useState<string | null>(null);
  const [style, setStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<AdvisorResult | null>(null);

  async function onFile(f?: File) {
    setError(null);
    if (!f) return;
    if (!f.type.startsWith("image/")) return setError("Загрузите изображение (JPG, PNG или WebP).");
    try { setImage(await resize(f)); } catch { setError("Не удалось прочитать фото."); }
  }

  async function submit() {
    if (!image) return setError("Сначала загрузите фото комнаты.");
    setLoading(true); setError(null); setRes(null);
    try { setRes(await recommendPanels({ data: { image, style } })); }
    catch (e) { setError((e as Error).message || "Ошибка. Попробуйте ещё раз."); }
    finally { setLoading(false); }
  }

  return (
    <>
      <section className="container-x section-y">
        <p className="eyebrow">AI-подбор</p>
        <h1 className="display mt-4 text-5xl md:text-7xl">Подберём панели по фото вашей комнаты</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Загрузите фото стены или комнаты и опишите, какой стиль вам нравится. AI предложит подходящие коллекции и подскажет, как их лучше разместить.</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <label className="flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-dashed border-input bg-card text-center hover:border-foreground">
              {image ? <img src={image} alt="Ваша комната" className="h-full w-full object-cover" /> : (
                <span className="px-6 text-muted-foreground">Нажмите, чтобы загрузить фото<br /><span className="text-xs">JPG, PNG или WebP</span></span>
              )}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
            </label>
            <div>
              <div className="eyebrow mb-3">Желаемый стиль</div>
              <div className="mb-3 flex flex-wrap gap-2">
                {STYLE_HINTS.map((s) => (
                  <button key={s} type="button" onClick={() => setStyle((v) => (v ? `${v}, ${s}` : s))} className="h-9 rounded-sm border border-input px-3 text-sm hover:border-foreground">{s}</button>
                ))}
              </div>
              <Textarea value={style} onChange={(e) => setStyle(e.target.value)} maxLength={800} rows={4} placeholder="Например: хочу тёплую уютную спальню, светлое дерево, акцент за изголовьем кровати" />
            </div>
            <Button size="lg" onClick={submit} disabled={loading || !image}>{loading ? "Анализируем фото…" : "Подобрать панели"}</Button>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <p className="text-xs text-muted-foreground">Фото используется только для подбора и не сохраняется. Рекомендации AI носят ознакомительный характер — точный подбор сделает наш дизайнер.</p>
          </div>

          <div aria-live="polite">
            {loading && <div className="rounded-sm border border-border bg-card p-8 text-muted-foreground">Смотрим на свет, пропорции и стиль комнаты… Обычно это занимает до минуты.</div>}
            {!loading && !res && <img src={IMG.samples} alt="Образцы фактур WALLERA" className="aspect-[4/3] w-full rounded-sm object-cover" loading="lazy" />}
            {res && (
              <div className="space-y-8 fade-up">
                <div><div className="eyebrow mb-2">Ваша комната</div><p>{res.room_summary}</p></div>
                {res.recommendations.length > 0 && (
                  <div className="space-y-4">
                    <div className="eyebrow">Рекомендуем</div>
                    {res.recommendations.map((r) => {
                      const p = getProduct(r.slug);
                      if (!p) return null;
                      return (
                        <div key={r.slug} className="grid grid-cols-[96px_1fr] gap-4 border-t border-border pt-4">
                          <img src={IMG[p.images[0] ?? "samples"]} alt={p.name} className="aspect-square w-24 rounded-sm object-cover" />
                          <div>
                            <Link to="/catalog/$slug" params={{ slug: p.slug }} className="display text-2xl underline-offset-4 hover:underline">{p.name}</Link>
                            <p className="text-xs text-muted-foreground">{p.collection} · {p.price != null ? `${formatPrice(p.price)} за лист` : "Концепт — цена уточняется"}</p>
                            <p className="mt-2 text-sm">{r.reason}</p>
                            <p className="mt-1 text-sm text-muted-foreground">Где: {r.placement}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {res.tips.length > 0 && (
                  <div><div className="eyebrow mb-2">Советы</div><ul className="list-disc space-y-1 pl-5 text-sm">{res.tips.map((t) => <li key={t}>{t}</li>)}</ul></div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {res && (
        <section className="bg-sand/50 section-y">
          <div className="container-x grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Следующий шаг</p>
              <h2 className="display mt-4 text-4xl md:text-5xl">Получите точный расчёт</h2>
              <p className="mt-4 text-muted-foreground">Оставьте контакты — дизайнер уточнит размеры и подготовит смету по выбранным панелям.</p>
            </div>
            <LeadForm type="estimate" source="ai_advisor" />
          </div>
        </section>
      )}
    </>
  );
}
