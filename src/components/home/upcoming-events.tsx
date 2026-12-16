// Home section with the next few events that still have free places.
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { buttonVariants } from "@/components/ui/button";
import type { EventItem } from "@/types/event";

export function UpcomingEvents({ events }: { events: EventItem[] }) {
  if (events.length === 0) return null;
  return (
    <section className="bg-moss py-20 md:py-24">
      <div className="shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="heading-section text-ink">Upcoming trips</h2>
            <p className="max-w-xl text-stone">Pick a date, book your seat, and meet the group at the start point.</p>
          </div>
          <Link href="/events" className={buttonVariants({ variant: "outline" })}>
            See all events
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
