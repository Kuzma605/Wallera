import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const LEAD_TYPES = ["estimate", "sample", "installation", "designer", "commercial"] as const;

const LeadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,20}$/),
  city: z.string().trim().max(80).optional().default(""),
  lead_type: z.enum(LEAD_TYPES),
  selected_product: z.string().trim().max(120).optional(),
  estimated_area: z.number().min(0).max(100000).optional(),
  estimated_budget: z.number().min(0).max(1e12).optional(),
  installation_requested: z.boolean().optional(),
  message: z.string().trim().max(2000).optional(),
  contact_method: z.enum(["phone", "whatsapp", "telegram"]).optional(),
  consent: z.literal(true),
  lead_source: z.string().trim().max(120).optional(),
  utm_source: z.string().trim().max(120).optional(),
  utm_medium: z.string().trim().max(120).optional(),
  utm_campaign: z.string().trim().max(120).optional(),
  /** honeypot — must stay empty */
  website: z.string().max(0).optional(),
});

export type LeadInput = z.input<typeof LeadSchema>;

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => LeadSchema.parse(d))
  .handler(async ({ data }) => {
    const {
      recentLeadCount,
      saveLeadToSupabase,
      sendLeadToTelegram,
      telegramConfigured,
      supabaseConfigured,
    } = await import("./leads.server");
    const { website: _hp, ...row } = data;

    // basic rate limit: max 3 submissions per phone in 10 minutes (when storage is configured)
    if ((await recentLeadCount(row.phone)) >= 3) {
      throw new Error("Слишком много заявок. Попробуйте позже или напишите нам в WhatsApp.");
    }

    const clean = Object.fromEntries(
      Object.entries(row).filter(([, v]) => v !== undefined && v !== ""),
    ) as typeof row;

    if (!telegramConfigured() && !supabaseConfigured()) {
      console.error(
        "lead delivery is not configured: set TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID or SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY",
      );
      throw new Error("Не удалось отправить заявку. Напишите нам в WhatsApp.");
    }

    // Deliver to every configured channel; the lead counts as accepted if at least one succeeded.
    const [saved, notified] = await Promise.all([
      saveLeadToSupabase(clean),
      sendLeadToTelegram(clean),
    ]);
    if (!saved && !notified) {
      throw new Error("Не удалось отправить заявку. Напишите нам в WhatsApp.");
    }
    return { ok: true as const };
  });
