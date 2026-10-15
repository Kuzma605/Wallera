/**
 * Central business configuration.
 * ⚠️ Все значения, помеченные PLACEHOLDER, необходимо заменить реальными данными до запуска.
 */
export const SITE = {
  name: "WALLERA",
  city: "Алматы",
  /** Номер WhatsApp в международном формате без + и пробелов */
  whatsappNumber: "77473170880",
  whatsappIsPlaceholder: false,
  phoneDisplay: "+7 (747) 317-08-80",
  phoneHref: "tel:+77473170880",
  email: "info@wallera.company",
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
  /** Опубликованная цена «от», только для справки (не участвует в расчёте) */
  priceFrom?: number;
  source: string;
  priceNote: string;
}

/**
 * Модели для калькулятора — ЕДИНСТВЕННОЕ место с ценами панелей.
 * Это публичные ориентиры сторонних поставщиков, не закупочные цены WALLERA.
 */
export const PANEL_MODELS: PanelModel[] = [
  {
    id: "bambuco",
    name: "Гибкая декоративная панель Bambuco",
    sheet: { width: 1220, height: 3000 },
    thickness: 5,
    sheetPrice: 15790,
    source: "https://bambuco.kz/",
    priceNote: "Цена стороннего поставщика; наличие и окончательная стоимость подтверждаются перед заказом.",
  },
  {
    id: "intersnab",
    name: "Бамбуковые панели ИнтерСНАБгрупп",
    sheet: null,
    thickness: null,
    sheetPrice: null,
    priceFrom: 9800,
    source: "https://intersnab.com.kz/bambukovye-paneli",
    priceNote: "Требует уточнения размеров, модели и актуальной цены.",
  },
  {
    id: "bamboo-decor",
    name: "Bamboo Decor",
    sheet: { width: 1220, height: 2810 },
    thickness: null,
    sheetPrice: null,
    priceFrom: 8490,
    source: "https://www.olx.kz/d/obyavlenie/bambukovye-paneli-dlya-sten-v-spalnyu-luvery-sklad-v-almaty-IDraFE4.html",
    priceNote: "Цена «от 8 490 ₸ за лист» из объявления, требует подтверждения продавцом.",
  },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " " + PRICING.currency;
