/**
 * Image registry. Replace these concept visuals with real supplier / project photos
 * by swapping the imports here — components reference images only through this file.
 */
import hero from "@/assets/hero.webp";
import before from "@/assets/before.webp";
import after from "@/assets/after.webp";
import bedroom from "@/assets/bedroom.webp";
import tvWall from "@/assets/tv-wall.webp";
import commercial from "@/assets/commercial.webp";
import living from "@/assets/living.webp";
import samples from "@/assets/samples.webp";
/** Визуализации WALLERA (не фото реальных объектов): ТВ-зона и медиа-стена с прозрачным LED-постером */
import mediaTvZone from "@/assets/media-tv-zone.webp";
import mediaBusiness from "@/assets/media-business.webp";
/** Реальные фото объектов WALLERA (src/data/projects.ts) */
import p1LightCorner from "@/assets/projects/p1-light-corner.webp";
import p1WallDoor from "@/assets/projects/p1-wall-door.webp";
import p1TowelRail from "@/assets/projects/p1-towel-rail.webp";
import p1FullHeight from "@/assets/projects/p1-full-height.webp";
import p1Corner from "@/assets/projects/p1-corner.webp";
import p1LightDetail from "@/assets/projects/p1-light-detail.webp";

export const IMG = {
  hero,
  before,
  after,
  bedroom,
  tvWall,
  commercial,
  living,
  samples,
  mediaTvZone,
  mediaBusiness,
  p1LightCorner,
  p1WallDoor,
  p1TowelRail,
  p1FullHeight,
  p1Corner,
  p1LightDetail,
};
export type ImageKey = keyof typeof IMG;
