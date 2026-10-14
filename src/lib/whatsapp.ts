import { SITE } from "@/config/site";
import { track } from "./analytics";

export function whatsappUrl(text?: string) {
  const msg = text ?? "Здравствуйте! Хочу проконсультироваться по декоративным панелям WALLERA.";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function estimateMessage(opts: { area?: number | undefined; product?: string | undefined; install?: boolean | undefined }) {
  const parts = ["Здравствуйте! Хочу рассчитать стоимость декоративных панелей."];
  if (opts.area) parts.push(`Площадь стены: ${opts.area.toFixed(1)} м².`);
  if (opts.product) parts.push(`Коллекция: ${opts.product}.`);
  if (opts.install !== undefined) parts.push(opts.install ? "Нужен монтаж под ключ." : "Монтаж самостоятельно.");
  return parts.join(" ");
}

export const onWhatsappClick = (source: string) => () => track("whatsapp_clicked", { source });
