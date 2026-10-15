import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { submitLead, type LeadInput } from "@/lib/leads.functions";
import { track, type AnalyticsEvent } from "@/lib/analytics";
import { getUtmTags } from "@/lib/utm";
import { cn } from "@/lib/utils";

type LeadType = LeadInput["lead_type"];

const EVENTS: Record<LeadType, AnalyticsEvent> = {
  estimate: "estimate_form_submitted",
  sample: "sample_request_submitted",
  installation: "installation_form_submitted",
  designer: "designer_form_submitted",
  commercial: "commercial_enquiry_submitted",
};

export const fieldCls =
  "w-full h-12 rounded-sm border border-input bg-card px-4 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-foreground transition-colors";

interface ExtraField {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "number";
}

interface Props {
  type: LeadType;
  source: string;
  title?: string;
  submitLabel?: string;
  context?: Partial<Pick<LeadInput, "selected_product" | "estimated_area" | "estimated_budget" | "installation_requested">>;
  extraFields?: ExtraField[];
  /** Готовый текст (например, параметры расчёта), добавляется в начало комментария заявки */
  details?: string;
  className?: string;
  tone?: "light" | "card";
}

export function LeadForm({ type, source, title, submitLabel = "Отправить заявку", context, extraFields = [], details, className, tone = "card" }: Props) {
  const submit = useServerFn(submitLead);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const consent = fd.get("consent") === "on";
    const errs: Record<string, string> = {};
    if (name.length < 2) errs["name"] = "Укажите имя";
    if (!/^[+\d\s()-]{10,20}$/.test(phone)) errs["phone"] = "Укажите корректный номер телефона";
    if (!consent) errs["consent"] = "Необходимо согласие на обработку данных";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const extras = extraFields
      .map((f) => {
        const v = String(fd.get(f.name) ?? "").trim();
        return v ? `${f.label}: ${v}` : "";
      })
      .filter(Boolean);
    const comment = String(fd.get("message") ?? "").trim();
    const areaExtra = extraFields.find((f) => f.name === "area");
    const areaVal = areaExtra ? Number(fd.get("area")) : undefined;

    setState("loading");
    setServerError("");
    try {
      await submit({
        data: {
          name,
          phone,
          city: String(fd.get("city") ?? "Алматы"),
          lead_type: type,
          message: [details, ...extras, comment].filter(Boolean).join("\n").slice(0, 2000) || undefined,
          contact_method: (fd.get("contact_method") as "phone" | "whatsapp" | "telegram") || undefined,
          consent: true,
          lead_source: source,
          ...getUtmTags(),
          website: String(fd.get("website") ?? ""),
          ...context,
          ...(areaVal && areaVal > 0 ? { estimated_area: areaVal } : {}),
        },
      });
      setState("success");
      track(EVENTS[type], { source });
    } catch (err) {
      setState("error");
      const msg = err instanceof Error ? err.message : "";
      setServerError(msg.length < 140 && !msg.includes("{") ? msg : "Не удалось отправить заявку");
    }
  }

  if (state === "success") {
    return (
      <div className={cn("rounded-sm border border-border bg-card p-8 text-center", className)} role="status">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-olive text-ink-foreground">
          <Check />
        </div>
        <h3 className="display text-3xl">Заявка отправлена</h3>
        <p className="mt-2 text-muted-foreground">Мы свяжемся с вами в ближайшее рабочее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn(tone === "card" && "rounded-sm border border-border bg-card p-6 md:p-8", "space-y-4", className)}>
      {title && <h3 className="display text-3xl mb-2">{title}</h3>}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Имя" error={errors["name"]}>
          <input name="name" autoComplete="name" className={fieldCls} placeholder="Как к вам обращаться" />
        </Field>
        <Field label="Телефон" error={errors["phone"]}>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={fieldCls} placeholder="+7 7__ ___ __ __" />
        </Field>
        <Field label="Город">
          <input name="city" defaultValue="Алматы" className={fieldCls} />
        </Field>
        <Field label="Удобный способ связи">
          <select name="contact_method" className={fieldCls} defaultValue="whatsapp">
            <option value="whatsapp">WhatsApp</option>
            <option value="phone">Звонок</option>
            <option value="telegram">Telegram</option>
          </select>
        </Field>
        {extraFields.map((f) => (
          <Field key={f.name} label={f.label}>
            <input name={f.name} type={f.type ?? "text"} min={0} inputMode={f.type === "number" ? "decimal" : undefined} className={fieldCls} placeholder={f.placeholder} />
          </Field>
        ))}
      </div>
      <Field label="Комментарий (необязательно)">
        <textarea name="message" rows={3} maxLength={2000} className={cn(fieldCls, "h-auto py-3")} placeholder="Расскажите о пространстве" />
      </Field>
      <label className="flex items-start gap-3 text-sm text-muted-foreground cursor-pointer">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-foreground" />
        <span>
          Я согласен(на) на обработку персональных данных в соответствии с{" "}
          <Link to="/privacy" className="underline underline-offset-2">политикой конфиденциальности</Link>
        </span>
      </label>
      {errors["consent"] && <p className="text-sm text-destructive">{errors["consent"]}</p>}
      {state === "error" && (
        <p className="text-sm text-destructive" role="alert">
          {serverError || "Не удалось отправить заявку"}. Попробуйте ещё раз или напишите нам в WhatsApp.
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={state === "loading"}>
        {state === "loading" ? <><Loader2 className="animate-spin" /> Отправляем…</> : submitLabel}
      </Button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}
