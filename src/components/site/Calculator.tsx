import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { calculate, sheetArea, sheetsNeeded } from "@/lib/calc";
import { PANEL_MODELS, PRICING, formatPrice } from "@/config/site";
import { track } from "@/lib/analytics";
import { whatsappUrl, estimateMessage, onWhatsappClick } from "@/lib/whatsapp";
import { LeadForm, fieldCls } from "./LeadForm";
import { cn } from "@/lib/utils";

interface Props {
  compact?: boolean;
  initialProduct?: string;
}

type RectStr = { width: string; height: string };
const PENDING = "Рассчитывается после уточнения условий";
const num = (s: string) => Math.max(0, parseFloat(s.replace(",", ".")) || 0);
const fmt = (n: number) => n.toFixed(2).replace(".", ",");
const MAX_WALL_WIDTH = 15; // m
const MAX_WALL_HEIGHT = 6; // m
const MAX_AREA = 500; // m²

export function Calculator({ compact = false, initialProduct = "" }: Props) {
  const [walls, setWalls] = useState<RectStr[]>([{ width: "4", height: "2.7" }]);
  const [openings, setOpenings] = useState<RectStr[]>([]);
  const [waste, setWaste] = useState("10");
  const [install, setInstall] = useState<"diy" | "turnkey">("turnkey");
  const [modelId, setModelId] = useState(PANEL_MODELS.some((m) => m.id === initialProduct) ? initialProduct : PANEL_MODELS[0]?.id ?? "");
  const [showForm, setShowForm] = useState(false);
  const started = useRef(false);
  const completed = useRef(false);
  const { pathname } = useLocation();

  const toRect = (r: RectStr) => ({ width: num(r.width), height: num(r.height) });
  const res = useMemo(
    () => calculate({ walls: walls.map(toRect), openings: openings.map(toRect), waste: num(waste) }),
    [walls, openings, waste],
  );
  const model = PANEL_MODELS.find((m) => m.id === modelId);
  const sheets = model?.sheet ? sheetsNeeded(res.purchase, model.sheet) : null;
  const panelsCost = sheets != null && model?.sheetPrice != null ? sheets * model.sheetPrice : null;
  const adhesiveCost = PRICING.adhesivePerM2 != null ? res.purchase * PRICING.adhesivePerM2 : null;
  const installCost = install === "turnkey" && PRICING.installationPerM2 != null ? res.net * PRICING.installationPerM2 : null;
  const deliveryCost = PRICING.delivery;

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

  const invalidOpen = res.openings > res.gross && res.gross > 0;
  // Typical mistake: sizes typed in centimetres (262 instead of 2.62).
  const suspicious =
    walls.some((w) => num(w.width) > MAX_WALL_WIDTH || num(w.height) > MAX_WALL_HEIGHT) || res.gross > MAX_AREA;
  const toMetres = (list: RectStr[]) =>
    list.map((r) => ({ width: String(+(num(r.width) / 100).toFixed(2)), height: String(+(num(r.height) / 100).toFixed(2)) }));
  const convertFromCm = () => {
    setWalls(toMetres(walls));
    setOpenings(toMetres(openings));
    track("calculator_cm_fix", { compact });
  };

  const details = [
    ...(suspicious ? ["⚠ ПРОВЕРИТЬ РАЗМЕРЫ: похоже, введены сантиметры вместо метров"] : []),
    "Расчёт из калькулятора:",
    ...(initialProduct && initialProduct !== modelId ? [`Выбранный товар: ${initialProduct}; модель для расчёта уточним`] : []),
    `Модель: ${model?.name ?? "не выбрана"}`,
    ...walls.map((w, i) => `Стена ${i + 1}: ${fmt(num(w.width))} × ${fmt(num(w.height))} м`),
    ...openings.map((o, i) => `Проём ${i + 1}: ${fmt(num(o.width))} × ${fmt(num(o.height))} м`),
    `Площадь стен: ${fmt(res.gross)} м²`,
    `Чистая площадь: ${fmt(res.net)} м²`,
    `Запас: ${num(waste)}%, расчётная площадь: ${fmt(res.purchase)} м²`,
    `Листов: ${sheets ?? "уточнить"}`,
    `Предварительная стоимость панелей: ${panelsCost != null ? formatPrice(panelsCost) : "уточнить"}`,
    `Монтаж: ${install === "turnkey" ? "нужен" : "самостоятельно"}`,
    `Страница: ${pathname}`,
  ].join("\n");

  return (
    <div className={cn("grid gap-8", !compact && "lg:grid-cols-[1.1fr_1fr]")} onInput={onInput}>
      <div className="space-y-6">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Модель панели</span>
          <select className={fieldCls} value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {PANEL_MODELS.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
          {model && (
            <span className="mt-2 block text-sm text-muted-foreground">
              {model.sheet ? `Лист ${model.sheet.width} × ${model.sheet.height} мм (${fmt(sheetArea(model.sheet))} м²)` : "Размер листа уточняется"}
              {model.thickness ? `, толщина ${String(model.thickness).replace(".", ",")} мм` : ""}.{" "}
              {model.source && <a href={model.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Поставщик Alfix</a>}
            </span>
          )}
        </label>
        {initialProduct && initialProduct !== modelId && <p className="text-sm text-muted-foreground">Расчёт по выбранной модели панели. Если вы смотрели концепт интерьера, подберём под него фактуру при заказе.</p>}

        <RectList title="Стены" items={walls} onChange={setWalls} min={1} addLabel="Добавить стену" prefix="Стена" />
        <p className="-mt-3 text-sm text-muted-foreground">Размеры вводятся в метрах: 262 см = 2,62 м.</p>
        <RectList title="Проёмы (окна, двери)" items={openings} onChange={setOpenings} min={0} addLabel="Добавить проём" prefix="Проём" />
        {invalidOpen && <p className="text-sm text-destructive">Площадь проёмов больше площади стен</p>}
        {suspicious && (
          <div role="alert" className="rounded-sm border border-destructive/40 bg-destructive/5 p-4 text-sm">
            <p className="font-semibold text-destructive">Проверьте размеры: {fmt(res.gross)} м² — это очень большая площадь.</p>
            <p className="mt-1 text-muted-foreground">Похоже, размеры введены в сантиметрах. Калькулятор считает в метрах.</p>
            <button type="button" onClick={convertFromCm} className="mt-3 inline-flex h-10 items-center rounded-sm border border-foreground px-4 font-medium hover:bg-foreground hover:text-background">
              Да, это сантиметры — пересчитать в метры
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <NumField label="Запас на подрезку, %" value={waste} onChange={setWaste} step="1" />
          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Монтаж</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["diy", "turnkey"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={install === v}
                  onClick={() => setInstall(v)}
                  className={cn("h-12 rounded-sm border text-sm transition-colors", install === v ? "border-foreground bg-foreground text-background" : "border-input bg-card hover:border-foreground")}
                >
                  {v === "diy" ? "Сам" : "Под ключ"}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="flex flex-col rounded-sm bg-ink p-6 text-ink-foreground md:p-8" aria-live="polite">
        <div className="eyebrow !text-ink-foreground/60">Предварительный расчёт</div>
        <dl className="mt-6 space-y-4">
          <Row label="Площадь стен" value={`${fmt(res.gross)} м²`} />
          <Row label="Чистая площадь" value={`${fmt(res.net)} м²`} />
          <Row label={`С запасом ${num(waste)}%`} value={`${fmt(res.purchase)} м²`} big />
          <Row label="Количество листов" value={sheets != null ? `${sheets} шт.` : "Уточнить"} />
          <Row label="Цена листа" value={model?.sheetPrice != null ? formatPrice(model.sheetPrice) : "Уточнить цену"} />
        </dl>

        <div className="mt-8 eyebrow !text-ink-foreground/60">Смета</div>
        <dl className="mt-4 space-y-3">
          <Row label="Панели" value={panelsCost != null ? `≈ ${formatPrice(panelsCost)}` : "Уточнить цену"} />
          <Row label="Клей и комплектующие" value={adhesiveCost != null ? `≈ ${formatPrice(adhesiveCost)}` : PENDING} small />
          <Row label="Монтаж" value={install === "diy" ? "Не требуется" : installCost != null ? `≈ ${formatPrice(installCost)}` : PENDING} small />
          <Row label="Доставка" value={deliveryCost != null ? formatPrice(deliveryCost) : PENDING} small />
        </dl>

        {model && <p className="mt-6 border-l-2 border-wood pl-4 text-sm text-ink-foreground/80">{model.priceNote}</p>}
        <p className="mt-4 text-xs text-ink-foreground/50">
          Количество листов округляется вверх; стоимость панелей = целые листы × цена листа. Итог зависит от схемы раскроя и условий монтажа.
        </p>
        <div className="mt-auto grid gap-3 pt-6">
          {compact ? (
            <Button asChild variant="hero" size="lg"><Link to="/calculator">Получить точный расчёт</Link></Button>
          ) : (
            <Button variant="hero" size="lg" onClick={() => { setShowForm(true); setTimeout(() => document.getElementById("calc-form")?.scrollIntoView({ behavior: "smooth" }), 50); }}>Получить точный расчёт</Button>
          )}
          <Button asChild variant="heroOutline" size="lg">
            <a
              href={whatsappUrl(estimateMessage({ area: res.purchase, product: model?.name, install: install === "turnkey" }))}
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
            details={details}
            context={{
              estimated_area: Number(res.purchase.toFixed(2)),
              ...(model ? { selected_product: model.name } : {}),
              installation_requested: install === "turnkey",
              ...(panelsCost != null ? { estimated_budget: panelsCost } : {}),
            }}
          />
        </div>
      )}
    </div>
  );
}

function RectList({ title, items, onChange, min, addLabel, prefix }: { title: string; items: RectStr[]; onChange: (v: RectStr[]) => void; min: number; addLabel: string; prefix: string }) {
  const set = (i: number, k: keyof RectStr, v: string) => onChange(items.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{title}</p>
      <div className="space-y-3">
        {items.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-end gap-3">
            <NumField label={`${prefix} ${i + 1}: ширина, м`} value={r.width} onChange={(v) => set(i, "width", v)} placeholder="напр. 2,62" />
            <NumField label="высота, м" value={r.height} onChange={(v) => set(i, "height", v)} placeholder="напр. 2,7" />
            <button
              type="button"
              aria-label={`Удалить: ${prefix} ${i + 1}`}
              disabled={items.length <= min}
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              className="flex h-12 w-12 items-center justify-center rounded-sm border border-input text-muted-foreground hover:border-foreground disabled:opacity-30"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...items, { width: "", height: "" }])} className="mt-3 inline-flex items-center gap-2 text-sm underline underline-offset-4">
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </div>
  );
}

function NumField({ label, value, onChange, step = "0.1", placeholder }: { label: string; value: string; onChange: (v: string) => void; step?: string; placeholder?: string | undefined }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
      <input type="number" inputMode="decimal" min={0} step={step} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={fieldCls} />
    </label>
  );
}

function Row({ label, value, big, small }: { label: string; value: string; big?: boolean; small?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink-foreground/10 pb-3">
      <dt className="text-sm text-ink-foreground/70">{label}</dt>
      <dd className={cn("text-right", big ? "display text-4xl" : small ? "text-sm text-ink-foreground/80" : "text-lg")}>{value}</dd>
    </div>
  );
}
