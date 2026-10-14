import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { calculate, sheetsNeeded } from "@/lib/calc";
import { PRODUCTS } from "@/data/products";
import { PRICING, formatPrice } from "@/config/site";
import { track } from "@/lib/analytics";
import { whatsappUrl, estimateMessage, onWhatsappClick } from "@/lib/whatsapp";
import { LeadForm, fieldCls } from "./LeadForm";
import { cn } from "@/lib/utils";

interface Props {
  compact?: boolean;
  initialProduct?: string;
}

export function Calculator({ compact = false, initialProduct = "" }: Props) {
  const [width, setWidth] = useState("4");
  const [height, setHeight] = useState("2.7");
  const [walls, setWalls] = useState("1");
  const [openW, setOpenW] = useState("");
  const [openH, setOpenH] = useState("");
  const [waste, setWaste] = useState("10");
  const [install, setInstall] = useState<"diy" | "turnkey">("turnkey");
  const [productSlug, setProductSlug] = useState(initialProduct);
  const [showForm, setShowForm] = useState(false);
  const started = useRef(false);
  const completed = useRef(false);

  const num = (s: string) => Math.max(0, parseFloat(s.replace(",", ".")) || 0);
  const res = useMemo(
    () =>
      calculate({
        width: num(width),
        height: num(height),
        walls: num(walls),
        openings: num(openW) * num(openH),
        waste: num(waste),
      }),
    [width, height, walls, openW, openH, waste],
  );
  const product = PRODUCTS.find((p) => p.slug === productSlug);
  const materialCost =
    product?.price != null
      ? product.pricing_unit === "m2"
        ? res.purchase * product.price
        : product.dimensions
          ? sheetsNeeded(res.purchase, product.dimensions) * product.price
          : null
      : null;
  const installCost = install === "turnkey" && PRICING.installationPerM2 != null ? res.net * PRICING.installationPerM2 : null;
  const sheets = product?.pricing_unit === "sheet" && product.dimensions ? sheetsNeeded(res.purchase, product.dimensions) : null;

  const onInput = () => {
    if (!started.current) {
      started.current = true;
      track("calculator_started", { compact });
    }
  };
  useEffect(() => {
    if (started.current && !completed.current && res.net > 0) {
      completed.current = true;
      track("calculator_completed", { compact });
    }
  }, [res.net, compact]);

  const invalidOpen = num(openW) * num(openH) > res.gross && res.gross > 0;

  return (
    <div className={cn("grid gap-8", !compact && "lg:grid-cols-[1.1fr_1fr]")} onInput={onInput}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <NumField label="Ширина стены, м" value={width} onChange={setWidth} />
          <NumField label="Высота стены, м" value={height} onChange={setHeight} />
          <NumField label="Кол-во стен" value={walls} onChange={setWalls} step="1" />
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Проёмы (окна, двери) — суммарно</p>
          <div className="grid grid-cols-2 gap-4">
            <NumField label="Ширина, м" value={openW} onChange={setOpenW} placeholder="0" />
            <NumField label="Высота, м" value={openH} onChange={setOpenH} placeholder="0" />
          </div>
          {invalidOpen && <p className="mt-2 text-sm text-destructive">Площадь проёмов больше площади стен</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Коллекция</span>
            <select className={fieldCls} value={productSlug} onChange={(e) => setProductSlug(e.target.value)}>
              <option value="">Ещё не выбрана</option>
              {PRODUCTS.map((p) => (
                <option key={p.slug} value={p.slug}>{p.name} — {p.collection}</option>
              ))}
            </select>
          </label>
          <NumField label="Запас на подрезку, %" value={waste} onChange={setWaste} step="1" />
        </div>
        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Монтаж</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["diy", "turnkey"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={install === v}
                onClick={() => setInstall(v)}
                className={cn("h-12 rounded-sm border text-sm transition-colors", install === v ? "border-foreground bg-foreground text-background" : "border-input bg-card hover:border-foreground")}
              >
                {v === "diy" ? "Самостоятельно" : "Под ключ"}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col rounded-sm bg-ink p-6 text-ink-foreground md:p-8" aria-live="polite">
        <div className="eyebrow !text-ink-foreground/60">Предварительный расчёт</div>
        <dl className="mt-6 space-y-4">
          <Row label="Площадь стен" value={`${res.gross.toFixed(2)} м²`} />
          <Row label="Чистая площадь" value={`${res.net.toFixed(2)} м²`} />
          <Row label={`С запасом ${num(waste)}%`} value={`${res.purchase.toFixed(2)} м²`} big />
          {sheets != null && <Row label="Ориентировочно листов" value={`${sheets} шт.`} />}
          {materialCost != null && <Row label="Материалы" value={`≈ ${formatPrice(materialCost)}`} />}
          {installCost != null && <Row label="Монтаж под ключ" value={`≈ ${formatPrice(installCost)}`} />}
        </dl>
        {materialCost == null && (
          <p className="mt-6 border-l-2 border-wood pl-4 text-sm text-ink-foreground/80">
            Оставьте заявку — рассчитаем стоимость по выбранной коллекции.
          </p>
        )}
        <p className="mt-4 text-xs text-ink-foreground/50">
          Это предварительная оценка. Итоговое количество зависит от размера панелей, схемы раскроя и условий монтажа.
        </p>
        <div className="mt-auto grid gap-3 pt-6">
          {compact ? (
            <Button asChild variant="hero" size="lg"><Link to="/calculator">Получить точный расчёт</Link></Button>
          ) : (
            <Button variant="hero" size="lg" onClick={() => setShowForm(true)}>Получить точный расчёт</Button>
          )}
          <Button asChild variant="heroOutline" size="lg">
            <a
              href={whatsappUrl(estimateMessage({ area: res.purchase, product: product?.name, install: install === "turnkey" }))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsappClick("calculator")}
            >
              Отправить расчёт в WhatsApp
            </a>
          </Button>
        </div>
      </div>

      {showForm && !compact && (
        <div className="lg:col-span-2 fade-up" id="calc-form">
          <LeadForm
            type="estimate"
            source="calculator"
            title="Получить точный расчёт"
            context={{
              estimated_area: Number(res.purchase.toFixed(2)),
              selected_product: product?.name,
              installation_requested: install === "turnkey",
              ...(materialCost != null ? { estimated_budget: Math.round(materialCost + (installCost ?? 0)) } : {}),
            }}
          />
        </div>
      )}
    </div>
  );
}

function NumField({ label, value, onChange, step = "0.1", placeholder }: { label: string; value: string; onChange: (v: string) => void; step?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
      <input type="number" inputMode="decimal" min={0} step={step} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={fieldCls} />
    </label>
  );
}

function Row({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink-foreground/10 pb-3">
      <dt className="text-sm text-ink-foreground/70">{label}</dt>
      <dd className={big ? "display text-4xl" : "text-lg"}>{value}</dd>
    </div>
  );
}
