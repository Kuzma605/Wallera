import type { ImageKey } from "./images";

/**
 * Реальные объекты WALLERA. Только то, что видно на фото или подтверждено заказчиком:
 * не дописывать площадь, сроки и модели панелей без подтверждения.
 */
export interface Work {
  slug: string;
  title: string;
  city: string;
  summary: string;
  facts: string[];
  photos: { image: ImageKey; alt: string }[];
}


export const WORKS: Work[] = [
  {
    slug: "bathroom-bamboo",
    title: "Ванная комната из бамбуковых панелей",
    city: "Алматы",
    summary:
      "Ванная комната отделана однотонными бамбуковыми панелями на всю высоту, до потолочного карниза. Стыки между листами — тонкие тёмные профили, в углу встроен световой профиль с тёплой подсветкой. Монтаж занял неделю.",
    facts: [
      "Бамбуковые панели WPC светлого серо-бежевого тона с мягким сатиновым блеском",
      "Листы на всю высоту стены, без горизонтальных стыков",
      "Тонкие тёмные профили на стыках вместо широких швов",
      "Световой профиль в углу комнаты",
      "Срок монтажа — неделя",
    ],
    photos: [
      { image: "p1LightCorner", alt: "Ванная из бамбуковых панелей до потолка со световым профилем в углу" },
      { image: "p1WallDoor", alt: "Стена из однотонных панелей над дверным проёмом, тонкие профили на стыках" },
      { image: "p1FullHeight", alt: "Панели на всю высоту стены с тёмным соединительным профилем" },
      { image: "p1TowelRail", alt: "Бамбуковые панели в ванной комнате с полотенцесушителем" },
      { image: "p1Corner", alt: "Угол ванной комнаты, отделанный бамбуковыми панелями" },
      { image: "p1LightDetail", alt: "Световой профиль между стеновыми панелями крупным планом" },
    ],
  },
];

/** Объект для главной и обложки раздела. */
export const getWork = (slug: string) => WORKS.find((w) => w.slug === slug);

export const FEATURED_WORK = WORKS[0]!;
export const FEATURED_COVER = FEATURED_WORK.photos[0]!.image;
export const FEATURED_SECOND = (FEATURED_WORK.photos[1] ?? FEATURED_WORK.photos[0]!).image;
