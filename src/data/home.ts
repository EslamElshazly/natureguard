// Static content for the home page sections.
import { Backpack, FileText, Leaf, Map as MapIcon, Mountain, MessageCircle, Tent, ThumbsUp } from "lucide-react";
import camping2 from "@images/images/camping2.jpg";
import landscape from "@images/images/landscape.jpg";
import stargrazing from "@images/images/stargrazing.jpg";
import tress from "@images/images/tress.jpg";
import type { FavoriteTrail, HomeFeature, HomeHighlight, TrailCard } from "@/types/home";

export const homeFeatures: HomeFeature[] = [
  {
    title: "Trail Planning",
    description: "Get routes matched to your fitness level, with clear distances and elevation gains.",
    icon: MapIcon,
  },
  {
    title: "Camp Setup",
    description: "Sleep under the stars at campsites chosen for views, water access, and safety.",
    icon: Tent,
  },
  {
    title: "Gear Rental",
    description: "Borrow quality packs, boots, and sleeping bags so you travel light and comfortable.",
    icon: Backpack,
  },
  {
    title: "Guided Summits",
    description: "Certified guides lead you to the top and share the story behind every peak.",
    icon: Mountain,
  },
];

export const trailCards: TrailCard[] = [
  { title: "Family Holidays", description: "Fun-filled trails everyone in the family will love.", image: landscape },
  { title: "Romantic Getaways", description: "Create unforgettable memories with your loved one.", image: camping2 },
  { title: "Adventure Escapes", description: "Conquer mountains, forests, and untamed ridgelines.", image: stargrazing },
  { title: "Cultural Journeys", description: "Hike through villages and trails rich in local heritage.", image: tress },
  { title: "Island Retreats", description: "Relax after the trail on sun-drenched coastal paths.", image: landscape },
];

export const homeHighlights: HomeHighlight[] = [
  { title: "Expert Planning", description: "Years of experience designing trails for every fitness level.", icon: FileText },
  { title: "24/7 Support", description: "Assistance whenever and wherever you need it on the trail.", icon: MessageCircle },
  { title: "Exclusive Deals", description: "Get the best prices on guided hikes and camping trips.", icon: ThumbsUp },
  { title: "Sustainable Travel", description: "Low-impact trips that respect and preserve nature.", icon: Leaf },
];

export const favoriteTrail: FavoriteTrail = {
  title: "Dolomites, Italy",
  description:
    "Jagged peaks, alpine huts, and well-marked ridge trails that suit both first-time hikers and seasoned trekkers.",
};
