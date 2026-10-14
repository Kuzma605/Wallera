/**
 * Image registry. Replace these concept visuals with real supplier / project photos
 * by swapping the imports here — components reference images only through this file.
 */
import hero from "@/assets/hero.jpg";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";
import bedroom from "@/assets/bedroom.jpg";
import tvWall from "@/assets/tv-wall.jpg";
import commercial from "@/assets/commercial.jpg";
import living from "@/assets/living.jpg";
import samples from "@/assets/samples.jpg";

export const IMG = { hero, before, after, bedroom, tvWall, commercial, living, samples };
export type ImageKey = keyof typeof IMG;
