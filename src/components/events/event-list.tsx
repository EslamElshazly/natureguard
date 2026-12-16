// Grid of event cards, or directions when no event matches the filters.
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { buttonVariants } from "@/components/ui/button";
import type { EventItem } from "@/types/event";

export function EventList({ events, past = false }: { events: EventItem[]; past?: boolean }) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line py-16 text-center">
        <p className="text-stone">No {past ? "past" : "upcoming"} events match your search.</p>
        <Link href={past ? "/events?when=past" : "/events"} className={buttonVariants({ variant: "outline" })}>
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
