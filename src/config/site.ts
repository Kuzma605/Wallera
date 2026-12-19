/**
 * Central business configuration.
 * ⚠️ Все значения, помеченные PLACEHOLDER, необходимо заменить реальными данными до запуска.
 */
export const SITE = {
  name: "WALLERA",
  city: "Алматы",
  /** Номер WhatsApp в международном формате без + и пробелов */
  whatsappNumber: "77076846183",
  whatsappIsPlaceholder: false,
  phoneDisplay: "+7 (707) 684-61-83",
  phoneHref: "tel:+77076846183",
  /** PLACEHOLDER */
  instagram: "https://instagram.com/",
  /** Подтверждено пользователем 15.10.2026 */
  address: "Республика Казахстан, Алматы, проспект Аль-Фараби, 15, БЦ «Нурлы Тау», блок 4В, офис 1602",
  /** null = не подтверждено → не показывается */
  hours: null as string | null,
  legal: {
    /** null = название юрлица не подтверждено → не показывается */
    company: null as string | null,
    bin: "090740010444",
  },
  /** Коды подтверждения для панелей вебмастеров. yandex: null → тег не выводится. */
  verification: {
    google: "GmOnzzNymQiMORkvSDsr816N_F_97LYKt_NZV9YP7d8",
    /** Вставьте код из Яндекс Вебмастера (Настройки → Права доступа → мета-тег) */
    yandex: null as string | null,
  },
  defaultLocale: "ru" as const,
  locales: ["ru"] as const, // kk, en — planned
};

/**
 * Pricing configuration. null = цена не подтверждена → калькулятор не показывает стоимость.
 */
export const PRICING = {
  /** Монтаж под ключ, ₸ за м². null = рассчитывается после уточнения условий. */
  installationPerM2: null as number | null,
  /** Клей и комплектующие, ₸ за м². null = не подтверждено. */
  adhesivePerM2: null as number | null,
  /** Доставка по Алматы, ₸ за заказ. null = не подтверждено. */
  delivery: null as number | null,
  currency: "₸",
};

export interface PanelModel {
  id: string;
  name: string;
  /** Размер листа, мм. null = не подтверждён → листы и стоимость не считаются */
  sheet: { width: number; height: number } | null;
  thickness: number | null;
  /** Цена за лист, ₸. null = не подтверждена */
  sheetPrice: number | null;
  /** Ссылка на поставщика (только для Alfix). null = не показывать */
  source: string | null;
  priceNote: string;
}

const onRequest =
  "Позиция под заказ: цена зависит от декора, объёма и курса — рассчитаем в течение дня. Количество листов посчитано по размеру листа производителя.";
const sheetModel = (id: string, name: string, width: number, height: number, thickness: number | null): PanelModel => ({
  id, name, sheet: { width, height }, thickness, sheetPrice: null, source: null, priceNote: onRequest,
});

/**
 * Модели для калькулятора — ЕДИНСТВЕННОЕ место с ценами панелей.
 * Подтверждённая пользователем цена предложения Alfix.
 */
export const PANEL_MODELS: PanelModel[] = [
  {
    id: "alfix",
    name: "Стеновые панели Alfix",
    sheet: { width: 1200, height: 2900 },
    thickness: null,
    sheetPrice: 7500,
    source: "https://alfix.kz/",
    priceNote: "Согласованная цена — 7 500 ₸ за лист Alfix. Размер 1 200 × 2 900 мм указан на сайте поставщика. Фактура и наличие подтверждаются перед заказом; клей, монтаж и доставка рассчитываются отдельно.",
  },
  // Линейки под заказ (src/data/lines.ts): id = slug товара, цена не подтверждена
  sheetModel("wpc-bamboo-5", "Бамбуковая панель WPC 5 мм", 1100, 2800, 5),
  sheetModel("wpc-bamboo-8", "Бамбуковая панель WPC 8 мм", 1100, 2800, 8),
  sheetModel("wpc-bamboo-12-18", "Панель WPC 12–18 мм", 1100, 2800, 12),
  sheetModel("carbon-crystal", "Панель «Углеродный кристалл»", 1100, 2800, 5),
  sheetModel("impact-resistant", "Противоударная панель", 1100, 2800, 8),
  sheetModel("hd-print", "Панель с HD-печатью", 1100, 2800, 5),
  sheetModel("fireproof-a1", "Панель B1 на стекломагниевой основе", 1220, 2440, 5),
  sheetModel("spc-sheet", "SPC-панель 5 мм", 1220, 2800, 5),
  sheetModel("spc-honeycomb", "SPC на алюминиевых сотах", 1100, 2800, 8),
  sheetModel("flexible-spc", "Гибкая панель F-SPC", 1238, 3000, 2.5),
  sheetModel("spc-wall-tiles", "SPC-плитка 600 × 1200 мм", 600, 1200, 5),
  sheetModel("spc-lightweight-8", "Облегчённая SPC-плитка 8 мм", 600, 1200, 8),
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " " + PRICING.currency;
