// Events listing page that reads its filters from the URL and loads matching events from the API.
import type { Metadata } from "next";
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
    <div className="pt-24">
      <EventFilterBar filters={filters} />

      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16">
        <EventTabs filters={filters} />
        {loadError ? (
          <p role="alert" className="py-16 text-center text-red-600">
            {loadError}
          </p>
        ) : (
          <EventList events={shown} past={filters.when === "past"} />
        )}
      </section>
    </div>
  );
}
