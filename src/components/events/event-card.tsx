// Event card with image, type badge, key facts, and price; links to the event details page.
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaSignal, FaTools, FaUsers } from "react-icons/fa";
import { formatTry } from "@/lib/api";
import { formatShortDate, startsInLabel } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { Difficulty, EventItem, EventType } from "@/types/event";

const typeStyles: Record<EventType, string> = {
  Hiking: "bg-[#3F7D4E] text-white",
  Camping: "bg-[#8B5E3C] text-white",
};

const difficultyStyles: Record<Difficulty, string> = {
  Easy: "bg-green-50 text-[#3F7D4E]",
  Moderate: "bg-sky-50 text-[#2F6E9E]",
  Hard: "bg-amber-50 text-[#8B5E3C]",
};

export function EventCard({ event }: { event: EventItem }) {
  const info = [
    { label: "Difficulty", icon: FaSignal, text: event.difficulty, className: difficultyStyles[event.difficulty] },
    {
      label: "Date",
      icon: FaCalendarAlt,
      text: `${formatShortDate(event.startsAt)} · ${startsInLabel(event.startsInDays)}`,
      className: "bg-sky-50 text-[#2F6E9E]",
    },
    event.status === "completed"
      ? { label: "Spots", icon: FaUsers, text: "Completed", className: "bg-gray-100 text-gray-600" }
      : {
          label: "Spots",
          icon: FaUsers,
          text: event.spotsLeft === 0 ? "Full" : `${event.spotsLeft} spots left`,
          className: event.spotsLeft === 0 ? "bg-red-50 text-red-700" : "bg-green-50 text-[#3F7D4E]",
        },
    {
      label: "Tools",
      icon: FaTools,
      text: event.tools.length > 0 ? event.tools.join(", ") : "No tools needed",
      className: "bg-amber-50 text-[#8B5E3C]",
    },
  ];

  return (
    <Link
      href={`/events/${event.id}`}
      className="group block overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-52 w-full bg-gray-100">
        <Image
          src={event.image}
          alt={event.title}
          fill
          unoptimized={typeof event.image === "string"}
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
        <span className={cn("absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-semibold", typeStyles[event.type])}>
          {event.type}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="font-semibold text-[#1E2939] group-hover:text-[#3F7D4E]">{event.title}</h3>
          <p className="text-xs text-[#6A7282]">{event.location}</p>
        </div>

        <ul className="grid grid-cols-2 gap-2">
          {info.map((item) => (
            <li key={item.label}>
              <span className={cn("flex items-center gap-2 truncate rounded-lg px-2.5 py-1.5 text-xs font-medium", item.className)}>
                <item.icon className="shrink-0" />
                <span className="truncate">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="pt-1 text-sm font-bold text-[#3F7D4E]">{formatTry(event.feeKurus)}</p>
      </div>
    </Link>
  );
}
