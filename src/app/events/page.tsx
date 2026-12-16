// Events listing page that reads its filters from the URL and loads matching events from the API.
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { EventFilterBar } from "@/components/events/event-filter-bar";
import { EventList } from "@/components/events/event-list";
import { EventTabs } from "@/components/events/event-tabs";
import { apiFetch, errorMessage, type ApiEvent } from "@/lib/api";
import { parseEventFilters, toApiQuery, toEventItem } from "@/lib/events";
import type { EventItem } from "@/types/event";

export const metadata: Metadata = {
  title: "Events",
  description: "Browse upcoming hiking and camping events around Istanbul.",
};

type EventsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams;
  const filters = parseEventFilters(params);

  let shown: EventItem[] = [];
  let loadError = "";
  try {
    const { data } = await apiFetch<ApiEvent[]>("/events", { query: toApiQuery(filters) });
    shown = data.map(toEventItem);
  } catch (error) {
    loadError = errorMessage(error);
  }

  return (
    <>
      <header className="bg-moss">
        <div className="shell space-y-8 py-12 md:py-16">
          <div className="space-y-3">
            <h1 className="heading-page text-ink">Events</h1>
            <p className="max-w-xl text-lg text-stone">Browse hiking and camping trips from Istanbul and book your seat.</p>
          </div>
          <EventFilterBar filters={filters} />
        </div>
      </header>

      <section className="shell py-10 md:py-12">
        <EventTabs filters={filters} />
        {loadError ? (
          <p role="alert" className="py-16 text-center text-red-600">
            {loadError}
          </p>
        ) : (
          <ViewTransition key={JSON.stringify(filters)} enter="swap" exit="swap" default="none">
            <EventList events={shown} past={filters.when === "past"} />
          </ViewTransition>
        )}
      </section>
    </>
  );
}
