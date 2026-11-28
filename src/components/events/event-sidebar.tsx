// Right-hand panel on the event details page with the host, key facts, price, capacity, and booking.
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaRoute, FaSignal, FaWhatsapp } from "react-icons/fa";
import { BookingPanel } from "@/components/events/booking-panel";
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
    <aside className="h-fit space-y-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-100">
          <Image src={details.host.avatar} alt={details.host.name} fill className="object-cover" sizes="48px" />
        </div>
        <div>
          <p className="text-xs text-[#6A7282]">Hosted by</p>
          <p className="font-semibold text-[#1E2939]">{details.host.name}</p>
          <p className="text-xs text-[#6A7282]">{details.host.role}</p>
        </div>
      </div>

      {manages ? (
        <div className="space-y-2 rounded-xl bg-[#F6F7F4] p-4 text-sm text-[#364153]">
          <p className="font-semibold">You manage this event</p>
          <Link href={`/organizer/events/${event.id}`} className="font-medium text-[#3F7D4E] underline">
            Participants and settings
          </Link>
        </div>
      ) : (
        <BookingPanel event={event} signedIn={signedIn} />
      )}

      <ul className="space-y-4">
        {info.map((item) => (
          <li key={item.label} className="flex items-start gap-3">
            <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#3F7D4E]" />
            <div>
              <p className="text-xs text-[#6A7282]">{item.label}</p>
              <p className="text-sm font-medium text-[#1E2939]">{item.value}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-green-50 p-4">
          <p className="text-xs text-[#6A7282]">Price</p>
          <p className="text-xl font-bold text-[#3F7D4E]">{formatTry(event.feeKurus)}</p>
        </div>
        <div className="rounded-xl bg-[#7DB9E8]/15 p-4">
          <p className="text-xs text-[#6A7282]">Capacity</p>
          <p className="text-xl font-bold text-[#2F6E9E]">
            {event.spotsLeft}/{event.capacity}
          </p>
          <p className="text-xs text-[#6A7282]">spots left</p>
        </div>
      </div>

      {event.sharedCost && (
        <div className="rounded-xl bg-amber-50 p-4 text-sm text-[#8B5E3C]">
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
        className={cn(buttonVariants({ variant: "outline" }), "w-full border-[#8B5E3C] text-[#8B5E3C] hover:bg-amber-50")}
      >
        <FaMapMarkerAlt />
        Open meeting point in Google Maps
      </a>

      {event.whatsappLink ? (
        <a
          href={event.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants(), "w-full bg-[#3F7D4E] hover:bg-[#2F6140]")}
        >
          <FaWhatsapp />
          Join WhatsApp group
        </a>
      ) : (
        !manages && (
          <p className="flex items-center gap-2 text-xs text-[#6A7282]">
            <FaWhatsapp className="h-4 w-4 text-[#3F7D4E]" />
            {event.myParticipation && event.myParticipation.status !== "cancelled"
              ? "The organizer has not shared a WhatsApp group yet."
              : "The WhatsApp group link appears here once you are booked."}
          </p>
        )
      )}
    </aside>
  );
}
