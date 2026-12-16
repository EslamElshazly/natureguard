// Event card with photo, type, key facts and price; links to the event details page.
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Mountain, Users } from "lucide-react";
import { ViewTransition } from "react";
import { PendingDot } from "@/components/layout/pending-dot";
import { formatTry } from "@/lib/api";
import { formatShortDate, startsInLabel } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { EventItem, EventType } from "@/types/event";

const typeStyles: Record<EventType, string> = {
  Hiking: "bg-forest text-white",
  Camping: "bg-earth text-white",
};

function spots(event: EventItem): { text: string; className: string } {
  if (event.status === "completed" || event.startsInDays < 0) return { text: "Finished", className: "text-stone" };
  if (event.spotsLeft === 0) return { text: "Full", className: "font-medium text-red-700" };
  if (event.spotsLeft <= 5) return { text: `Only ${event.spotsLeft} left`, className: "font-medium text-earth" };
  return { text: `${event.spotsLeft} spots left`, className: "text-stone" };
}

export function EventCard({ event }: { event: EventItem }) {
  const availability = spots(event);
  return (
    <Link
      href={`/events/${event.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-forest/40 hover:shadow-[0_14px_34px_-16px_rgb(27_42_32/0.35)]"
    >
      <ViewTransition name={`event-${event.id}`} share="morph" default="none">
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-moss">
          <Image
            src={event.image}
            alt=""
            fill
            unoptimized={typeof event.image === "string" && event.image.startsWith("http")}
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
          <span className={cn("absolute left-4 top-4 rounded-md px-2.5 py-1 text-xs font-semibold", typeStyles[event.type])}>
            {event.type}
          </span>
        </div>
      </ViewTransition>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="flex items-start justify-between gap-3 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-forest">
          {event.title}
          <PendingDot className="mt-2 shrink-0" />
        </h3>

        <ul className="mt-3 space-y-2 text-sm text-stone">
          <li className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span className="truncate">{event.location}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <CalendarDays className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span>
              {formatShortDate(event.startsAt)}
              {event.startsInDays >= 0 && `, ${startsInLabel(event.startsInDays).toLowerCase()}`}
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <Mountain className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span>{event.difficulty}</span>
          </li>
        </ul>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-lg font-semibold text-ink">{formatTry(event.feeKurus)}</span>
          <span className={cn("flex items-center gap-2 text-sm", availability.className)}>
            <Users className="h-4 w-4" aria-hidden="true" />
            {availability.text}
          </span>
        </div>
      </div>
    </Link>
  );
}
