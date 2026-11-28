// Grid of event cards, or an empty message when no event matches the filters.
import { EventCard } from "@/components/events/event-card";
import type { EventItem } from "@/types/event";

export function EventList({ events, past = false }: { events: EventItem[]; past?: boolean }) {
  if (events.length === 0) {
    return <p className="py-16 text-center text-[#6A7282]">No {past ? "past" : "upcoming"} events match your search.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
