import type { HeroConfig } from "@/config/types";
import { PeaceHandSticker } from "stick-it-up";

export const heroConfig: HeroConfig = {
  greeting: "Jubair AL Baky",
  avatar: {
    images: ["/jubair_al_baky.JPG", "/luffy.png"],
    alt: "Jubair's paper-cut avatar",
    intervalMs: 4000,
  },
  waveEmoji: PeaceHandSticker,
  headline: "“The best way to learn is to build.”",
  description:
    "Most days, I'm turning my rough ideas into actual things, figuring out the messy parts, and sharing what I learn along the way.",
  descriptionHighlight: "sharing",
};
