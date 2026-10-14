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
  /** PLACEHOLDER */
  email: "hello@wallera.kz",
  /** PLACEHOLDER */
  instagram: "https://instagram.com/",
  /** PLACEHOLDER */
  address: "Алматы — адрес шоурума уточняется",
  /** PLACEHOLDER */
  hours: "Часы работы уточняются",
  legal: {
    /** PLACEHOLDER */
    company: "ТОО «Название компании» — уточняется",
    bin: "БИН — уточняется",
  },
  defaultLocale: "ru" as const,
  locales: ["ru"] as const, // kk, en — planned
};

/**
 * Pricing configuration. null = цена не подтверждена → калькулятор не показывает стоимость.
 */
export const PRICING = {
  /** Стоимость монтажа под ключ, ₸ за м². PLACEHOLDER: null до подтверждения. */
  installationPerM2: null as number | null,
  currency: "₸",
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " " + PRICING.currency;
