/**
 * Server-only lead delivery: Telegram notification + optional Supabase storage.
 * Import only from server handlers (dynamic import inside createServerFn handlers).
 *
 * Env (set in Cloudflare → Workers → Settings → Variables and Secrets):
 *   TELEGRAM_BOT_TOKEN         — secret, token from @BotFather
 *   TELEGRAM_CHAT_ID           — chat/group id that receives leads (comma-separated for several)
 *   SUPABASE_URL               — your own Supabase project URL (optional)
 *   SUPABASE_SERVICE_ROLE_KEY  — secret, service role / sb_secret_ key (optional)
 */

import { readEnv } from "./runtime-env";

export type LeadRow = {
  name: string;
  phone: string;
  lead_type: string;
  city?: string | undefined;
  selected_product?: string | undefined;
  estimated_area?: number | undefined;
  estimated_budget?: number | undefined;
  installation_requested?: boolean | undefined;
  message?: string | undefined;
  contact_method?: string | undefined;
  consent: true;
  lead_source?: string | undefined;
  utm_source?: string | undefined;
  utm_medium?: string | undefined;
  utm_campaign?: string | undefined;
};

const LEAD_TYPE_LABELS: Record<string, string> = {
  estimate: "Расчёт",
  sample: "Образцы",
  installation: "Монтаж",
  designer: "Дизайнер",
  commercial: "Бизнес",
};

const env = readEnv;

export const telegramConfigured = () =>
  Boolean(env("TELEGRAM_BOT_TOKEN") && env("TELEGRAM_CHAT_ID"));
export const supabaseConfigured = () =>
  Boolean(env("SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY"));

const esc = (s: string) =>
  s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

export function formatLeadMessage(l: LeadRow): string {
  const digits = l.phone.replace(/\D/g, "");
  const lines = [
    `<b>Новая заявка WALLERA</b> · ${esc(LEAD_TYPE_LABELS[l.lead_type] ?? l.lead_type)}`,
    `Имя: ${esc(l.name)}`,
    `Телефон: ${esc(l.phone)}${digits ? ` · <a href="https://wa.me/${digits}">WhatsApp</a>` : ""}`,
    l.city ? `Город: ${esc(l.city)}` : "",
    l.selected_product ? `Товар: ${esc(l.selected_product)}` : "",
    l.estimated_area != null ? `Площадь: ${l.estimated_area} м²` : "",
    l.estimated_budget != null
      ? `Бюджет: ${new Intl.NumberFormat("ru-RU").format(l.estimated_budget)} ₸`
      : "",
    l.installation_requested ? "Нужен монтаж: да" : "",
    l.contact_method ? `Связь: ${esc(l.contact_method)}` : "",
    l.message ? `Комментарий: ${esc(l.message)}` : "",
    l.lead_source ? `Источник: ${esc(l.lead_source)}` : "",
    [l.utm_source, l.utm_medium, l.utm_campaign].some(Boolean)
      ? `UTM: ${esc([l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / "))}`
      : "",
  ];
  return lines.filter(Boolean).join("\n");
}

export async function sendLeadToTelegram(l: LeadRow): Promise<boolean> {
  const token = env("TELEGRAM_BOT_TOKEN");
  const chats = (env("TELEGRAM_CHAT_ID") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!token || chats.length === 0) return false;
  const text = formatLeadMessage(l);
  const results = await Promise.all(
    chats.map(async (chat_id) => {
      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            chat_id,
            text,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        });
        if (!res.ok) {
          const info = (await res.json().catch(() => null)) as { description?: string } | null;
          // description is Telegram's reason, e.g. "Bad Request: chat not found"; never log the token
          console.error("telegram send failed", res.status, info?.description ?? "");
        }
        return res.ok;
      } catch (e) {
        console.error("telegram send error", (e as Error).message);
        return false;
      }
    }),
  );
  return results.some(Boolean);
}

/** Returns number of leads from this phone in the last 10 minutes, or 0 if storage is unavailable. */
export async function recentLeadCount(phone: string): Promise<number> {
  if (!supabaseConfigured()) return 0;
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await supabaseAdmin
      .from("leads")
      .select("id", { count: "exact", head: true })
      .eq("phone", phone)
      .gte("created_at", since);
    return count ?? 0;
  } catch (e) {
    console.error("lead rate check failed", (e as Error).message);
    return 0;
  }
}

export async function saveLeadToSupabase(l: LeadRow): Promise<boolean> {
  if (!supabaseConfigured()) return false;
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").insert({ ...l, status: "new" } as never);
    if (error) {
      console.error("lead insert failed", error.message);
      return false;
    }
    return true;
  } catch (e) {
    console.error("lead insert error", (e as Error).message);
    return false;
  }
}
