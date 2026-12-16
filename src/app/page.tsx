// Home page: hero with the next trip, what we offer, upcoming events, and favorite trails.
import type { Metadata } from "next";
import { ConfidenceSection } from "@/components/home/confidence-section";
import { FavoriteTrails } from "@/components/home/favorite-trails";
import { FeaturesSection } from "@/components/home/features-section";
import { HeroSection } from "@/components/home/hero-section";
import { TrailsGrid } from "@/components/home/trails-grid";
import { UpcomingEvents } from "@/components/home/upcoming-events";
import { apiFetch, type ApiEvent } from "@/lib/api";
import { toEventItem } from "@/lib/events";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Home",
  description: "Plan hiking and camping trips around Istanbul with NatureGuard.",
};

/** The home page still works, without its event sections, when the API cannot be reached. */
async function loadUpcoming(): Promise<EventItem[]> {
  try {
    const { data } = await apiFetch<ApiEvent[]>("/events", { query: { when: "upcoming", pageSize: 12 } });
    return data.map(toEventItem).filter((event) => event.spotsLeft > 0);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const upcoming = await loadUpcoming();
  return (
    <>
      <HeroSection nextEvent={upcoming[0]} />
      <FeaturesSection />
      <UpcomingEvents events={upcoming.slice(0, 3)} />
      <TrailsGrid />
      <ConfidenceSection />
      <FavoriteTrails />
    </>
  );
}
