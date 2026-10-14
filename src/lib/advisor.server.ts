import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { PRODUCTS } from "@/data/products";

const MODEL = "openai/gpt-6-astra";

export type AdvisorResult = {
  room_summary: string;
  recommendations: { slug: string; reason: string; placement: string }[];
  tips: string[];
};

const INSTRUCTIONS = `Ты — дизайнер-консультант бренда WALLERA (декоративные стеновые панели, Алматы).
Проанализируй фото комнаты и пожелания клиента и подбери 1–3 панели ТОЛЬКО из каталога ниже (используй точный slug).
Пиши по-русски, тепло и конкретно. Не называй цены, сроки монтажа, и не делай заявлений о влаго-/огнестойкости, экологичности, сертификатах, шумоизоляции или долговечности.
Если на фото нет комнаты/стены — скажи об этом в room_summary и верни пустой список рекомендаций.
Каталог:
${PRODUCTS.map((p) => `- ${p.slug}: ${p.name} — ${p.collection}; цвет: ${p.colour}; стиль: ${p.style}; ${p.description}`).join("\n")}

Ответь строго JSON без пояснений вокруг:
{"room_summary": string (2–3 предложения о комнате, свете, стиле), "recommendations": [{"slug": string, "reason": string, "placement": string (какую стену/зону отделать)}], "tips": [string] (2–4 совета по сочетанию с мебелью, светом)}`;

export async function runAdvisor(image: string, style: string): Promise<AdvisorResult> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) throw new Error("AI не настроен");
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
  });
  const result = streamText({
    model: provider.responses(MODEL),
    system: INSTRUCTIONS,
    maxRetries: 0,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: `Пожелания клиента по стилю: ${style || "не указаны"}` },
          { type: "image", image: new URL(image) },
        ],
      },
    ],
    providerOptions: {
      openai: {
        store: false,
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        include: ["reasoning.encrypted_content"],
      },
    },
  });
  let text: string;
  try {
    text = await result.text;
  } catch (e) {
    const status = (e as { statusCode?: number }).statusCode;
    console.error("advisor failed", status, (e as Error).message);
    if (status === 429) throw new Error("Сервис перегружен, попробуйте через минуту.");
    if (status === 402 || status === 403) throw new Error("AI-подбор временно недоступен. Напишите нам в WhatsApp.");
    throw new Error("Не удалось проанализировать фото. Попробуйте ещё раз.");
  }
  const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  let parsed: Partial<AdvisorResult>;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error("Не удалось разобрать ответ. Попробуйте ещё раз.");
  }
  const slugs = new Set(PRODUCTS.map((p) => p.slug));
  return {
    room_summary: String(parsed.room_summary ?? ""),
    recommendations: (parsed.recommendations ?? []).filter((r) => r && slugs.has(r.slug)).slice(0, 3),
    tips: (parsed.tips ?? []).map(String).slice(0, 4),
  };
}
