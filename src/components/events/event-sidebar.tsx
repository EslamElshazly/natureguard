// Right-hand panel on the event details page with the host, key facts, price, capacity, and booking.
import Link from "next/link";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaRoute, FaSignal, FaWhatsapp } from "react-icons/fa";
import { BookingPanel } from "@/components/events/booking-panel";
import { LogoMark } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import { formatTry } from "@/lib/api";
import { formatEventDate } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { EventDetail, EventItem } from "@/types/event";

type EventSidebarProps = { event: EventItem; details: EventDetail; signedIn: boolean; manages: boolean };

export function EventSidebar({ event, details, signedIn, manages }: EventSidebarProps) {
  const info = [
    { label: "Date", icon: FaCalendarAlt, value: formatEventDate(event.startsAt) },
    { label: "Meeting time", icon: FaClock, value: event.time },
    { label: "Meeting point", icon: FaMapMarkerAlt, value: event.meetingPoint },
    ...(event.distanceFromCenter ? [{ label: "Distance from center", icon: FaRoute, value: event.distanceFromCenter }] : []),
    { label: "Difficulty", icon: FaSignal, value: event.difficulty },
  ];

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.meetingPoint)}`;

  return (
    <aside className="h-fit space-y-5 rounded-2xl border border-line bg-white p-6 shadow-sm lg:sticky lg:top-22">
      <div className="flex items-center gap-3">
        <LogoMark className="h-12 w-12" />
        <div>
          <p className="text-xs text-stone">Hosted by</p>
          <p className="font-semibold text-ink">{details.host.name}</p>
          <p className="text-xs text-stone">{details.host.role}</p>
        </div>
      </div>

      {manages ? (
        <div className="space-y-2 rounded-xl bg-moss p-4 text-sm text-ink-soft">
          <p className="font-semibold">You manage this event</p>
          <Link href={`/organizer/events/${event.id}`} className="font-medium text-forest underline">
            Participants and settings
          </Link>
        </div>
      ) : (
        <BookingPanel event={event} signedIn={signedIn} />
      )}

      <ul className="space-y-4">
        {info.map((item) => (
          <li key={item.label} className="flex items-start gap-3">
            <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <div>
              <p className="text-xs text-stone">{item.label}</p>
              <p className="text-sm font-medium text-ink">{item.value}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-moss p-4">
          <p className="text-xs text-stone">Price</p>
          <p className="text-xl font-bold text-forest">{formatTry(event.feeKurus)}</p>
        </div>
        <div className="rounded-xl bg-lake/15 p-4">
          <p className="text-xs text-stone">Capacity</p>
          <p className="text-xl font-bold text-lake">
            {event.spotsLeft}/{event.capacity}
          </p>
          <p className="text-xs text-stone">spots left</p>
        </div>
      </div>

      {event.sharedCost && (
        <div className="rounded-xl bg-amber-50 p-4 text-sm text-earth">
          <p className="font-medium">Estimated shared costs (fuel, campsite)</p>
          <p>
            {formatTry(event.sharedCost.totalKurus)} in total
            {event.sharedCost.perPersonKurus !== null && `, about ${formatTry(event.sharedCost.perPersonKurus)} per person`}
          </p>
          <p className="mt-1 text-xs">This is an estimate, separate from the event fee.</p>
        </div>
      )}

      <a
        href={mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline" }), "h-auto min-h-11 w-full py-2.5 whitespace-normal")}
      >
        <FaMapMarkerAlt />
        Open meeting point in Maps
      </a>

      {event.whatsappLink ? (
        <a
          href={event.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants(), "w-full")}
        >
          <FaWhatsapp />
          Join WhatsApp group
        </a>
      ) : (
        !manages && (
          <p className="flex items-center gap-2 text-xs text-stone">
            <FaWhatsapp className="h-4 w-4 text-forest" />
            {event.myParticipation && event.myParticipation.status !== "cancelled"
              ? "The organizer has not shared a WhatsApp group yet."
              : "The WhatsApp group link appears here once you are booked."}
          </p>
        )
      )}
    </aside>
  );
}
