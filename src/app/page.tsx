// Home page that composes the hero, features, confidence, and favorite trails sections.
import type { Metadata } from "next";
import { ConfidenceSection } from "@/components/home/confidence-section";
import { FavoriteTrails } from "@/components/home/favorite-trails";
import { FeaturesSection } from "@/components/home/features-section";
import { HeroSection } from "@/components/home/hero-section";

export const metadata: Metadata = {
  title: "Home",
  description: "Plan hiking and camping trips around Istanbul with NatureGuard.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ConfidenceSection />
      <FavoriteTrails />
    </>
  );
}
