import { createFileRoute } from "@tanstack/react-router";

/**
 * Diagnostics for lead delivery. Shows only whether each channel is configured and,
 * for Telegram, whether the bot token is accepted. Never returns secrets or chat ids.
 */
export const Route = createFileRoute("/api/leads-status")({
  server: {
    handlers: {
      GET: async () => {
        const { readEnv } = await import("@/lib/runtime-env");
        const token = readEnv("TELEGRAM_BOT_TOKEN");
        const chat = readEnv("TELEGRAM_CHAT_ID");
        let telegram_token: string = token ? "unchecked" : "missing";
        if (token) {
          try {
            const res = await fetch(`https://api.telegram.org/bot${token}/getMe`);
            const info = (await res.json().catch(() => null)) as { ok?: boolean; description?: string } | null;
            telegram_token = info?.ok ? "ok" : `rejected: ${info?.description ?? res.status}`;
          } catch (e) {
            telegram_token = `error: ${(e as Error).message}`;
          }
        }
        const body = {
          telegram_token,
          telegram_chat_id: chat ? "set" : "missing",
          supabase: readEnv("SUPABASE_URL") && readEnv("SUPABASE_SERVICE_ROLE_KEY") ? "set" : "missing",
        };
        return new Response(JSON.stringify(body, null, 2), {
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
        });
      },
    },
  },
});
