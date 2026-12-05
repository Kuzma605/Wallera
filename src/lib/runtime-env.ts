/**
 * Read a runtime variable on the server. On Cloudflare Workers, Nitro exposes the Worker's
 * vars and secrets as globalThis.__env__; process.env is filled only when the runtime populates it.
 * Check both so the code works on Cloudflare and in local/Node runs.
 */
export function readEnv(key: string): string | undefined {
  const cf = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const raw = cf?.[key] ?? (typeof process !== "undefined" ? process.env?.[key] : undefined);
  const v = typeof raw === "string" ? raw.trim() : undefined;
  return v ? v : undefined;
}
