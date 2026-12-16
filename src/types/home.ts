// Types for the home page feature cards, trail cards, and highlights.
import type { LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";

export type HomeFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type TrailCard = {
  title: string;
  description: string;
  image: StaticImageData;
  href: string;
};

export type HomeHighlight = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type FavoriteTrail = {
  title: string;
  description: string;
};
