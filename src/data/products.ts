import type { ImageKey } from "./images";
import { PANEL_MODELS } from "@/config/site";
import { LINE_PRODUCTS } from "./lines";

export type PricingUnit = "m2" | "sheet";
export type StockStatus = "on_request" | "in_stock" | "preorder";

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: string;
  category: string;
  description: string;
  images: ImageKey[];
  colour: string;
  style: string;
  /** Размер листа в мм. null = не подтверждено */
  dimensions: { width: number; height: number } | null;
  thickness: number | null;
  weight: number | null;
  /** null = цена не подтверждена */
  price: number | null;
  pricing_unit: PricingUnit;
  stock_status: StockStatus;
  technical_specifications: { label: string; value: string }[];
  installation_notes: string;
  care_instructions: string;
  certification_documents: { title: string; url: string }[];
  featured: boolean;
  /** true = название/данные — редактируемый образец, не подтверждённые сведения */
  placeholder: boolean;
  /** false = товар не считается калькулятором листов (рейки, профили, экраны) */
  calc?: boolean;
}

const pendingSpecs = [
  { label: "Материал", value: "Бамбуковое волокно — состав уточняется у поставщика" },
  { label: "Размер листа", value: "Уточняется" },
  { label: "Толщина", value: "Уточняется" },
];
const install =
  "Способ монтажа зависит от модели панели, основания и состояния стены. Подберём решение после консультации.";
const care =
  "Рекомендации по уходу зависят от покрытия конкретной модели и будут указаны после подтверждения спецификаций.";

const base = {
  dimensions: null,
  thickness: null,
  weight: null,
  price: null,
  pricing_unit: "sheet" as PricingUnit,
  stock_status: "on_request" as StockStatus,
  technical_specifications: pendingSpecs,
  installation_notes: install,
  care_instructions: care,
  certification_documents: [],
  placeholder: true,
};

export const PRODUCTS: Product[] = [
  {
    ...base,
    id: "alfix", slug: "alfix", name: "Стеновые панели Alfix",
    collection: "Предложение Alfix", category: "supplier",
    description: "Стеновые панели поставщика Alfix: фактуры дерева, камня, текстиля, однотонные и металлик. Согласованная цена за лист; конкретную фактуру и наличие подберём при заказе. Клей, монтаж и доставка оплачиваются отдельно.",
    images: ["samples"], colour: "По выбранной фактуре", style: "По проекту",
    dimensions: PANEL_MODELS[0]?.sheet ?? null,
    price: PANEL_MODELS[0]?.sheetPrice ?? null,
    technical_specifications: [
      { label: "Размер листа", value: "1 200 × 2 900 мм" },
      { label: "Площадь листа", value: "3,48 м²" },
      { label: "Толщина и состав", value: "Уточняются для выбранной фактуры" },
    ],
    placeholder: false, featured: true,
  },
  ...LINE_PRODUCTS,
  { ...base, id: "p1", slug: "nordic-light", name: "Nordic Light", collection: "Светлое дерево", category: "wood", description: "Светлая древесная фактура для спокойных скандинавских интерьеров.", images: ["hero", "samples"], colour: "Светлый", style: "Сканди", featured: true },
  { ...base, id: "p2", slug: "natural-oak", name: "Natural Oak", collection: "Натуральный дуб", category: "wood", description: "Тёплый оттенок дуба с выразительным рельефом ламелей.", images: ["bedroom", "samples"], colour: "Натуральный", style: "Классика", featured: true },
  { ...base, id: "p3", slug: "walnut-line", name: "Walnut Line", collection: "Орех", category: "wood", description: "Глубокий ореховый тон для акцентных стен и ТВ-зон.", images: ["after", "samples"], colour: "Тёмный", style: "Современный", featured: true },
  { ...base, id: "p4", slug: "stone-grey", name: "Stone Grey", collection: "Камень", category: "stone", description: "Крупноформатная поверхность с каменной фактурой.", images: ["tvWall", "samples"], colour: "Серый", style: "Минимализм", featured: true },
  { ...base, id: "p5", slug: "urban-concrete", name: "Urban Concrete", collection: "Бетон", category: "concrete", description: "Мягкая бетонная фактура для лофта и современных пространств.", images: ["living", "samples"], colour: "Серый", style: "Лофт", featured: true },
  { ...base, id: "p6", slug: "travertine-texture", name: "Travertine", collection: "Текстурные поверхности", category: "texture", description: "Светлая травертиновая фактура с натуральным рисунком.", images: ["samples", "living"], colour: "Светлый", style: "Минимализм", featured: true },
  { ...base, id: "p7", slug: "graphite-flute", name: "Graphite Flute", collection: "Тёмные оттенки", category: "dark", description: "Графитовые ламели для смелых, графичных интерьеров.", images: ["samples", "tvWall"], colour: "Тёмный", style: "Современный", featured: true },
  { ...base, id: "p8", slug: "pure-minimal", name: "Pure Minimal", collection: "Современная минималистичная коллекция", category: "minimal", description: "Лаконичная гладкая поверхность — фон для архитектуры пространства.", images: ["commercial", "samples"], colour: "Светлый", style: "Минимализм", featured: true },
];

export const CATEGORIES = [
  { id: "supplier", label: "Alfix" },
  { id: "wpc", label: "Бамбуковые WPC" },
  { id: "spc", label: "SPC панели и плитка" },
  { id: "flexible", label: "Гибкие панели" },
  { id: "rails", label: "Рейки и профили" },
  { id: "print", label: "Печать на заказ" },
  { id: "fireproof", label: "Трудногорючие B1" },
  { id: "led", label: "LED и медиа-стены" },
  { id: "wood", label: "Дерево" },
  { id: "stone", label: "Камень" },
  { id: "concrete", label: "Бетон" },
  { id: "texture", label: "Текстуры" },
  { id: "dark", label: "Тёмные" },
  { id: "minimal", label: "Минимализм" },
];
export const COLOURS = Array.from(new Set(PRODUCTS.map((p) => p.colour)));
export const STYLES = Array.from(new Set(PRODUCTS.map((p) => p.style)));

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const unitLabel = (u: PricingUnit) => (u === "m2" ? "за м²" : "за лист");
export const stockLabel = (s: StockStatus) =>
  ({ on_request: "Наличие по запросу", in_stock: "В наличии", preorder: "Под заказ" })[s];
