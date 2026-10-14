/**
 * Central business configuration.
 * ⚠️ Все значения, помеченные PLACEHOLDER, необходимо заменить реальными данными до запуска.
 */
export const SITE = {
  name: "WALLERA",
  city: "Алматы",
  /** PLACEHOLDER — номер WhatsApp в международном формате без + и пробелов */
  whatsappNumber: "77000000000",
  whatsappIsPlaceholder: true,
  /** PLACEHOLDER — телефон для отображения */
  phoneDisplay: "+7 (700) 000-00-00",
  phoneHref: "tel:+77000000000",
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
