// Event helpers: URL filters, API query mapping, and turning API events into UI shapes.
import camping from "@images/images/camping.jpg";
import hiking from "@images/images/hiking.jpg";
import type { ApiEvent } from "@/lib/api";
import type { CategoryFilter, Difficulty, EventDetail, EventFilters, EventItem, TabFilter } from "@/types/event";

const categoryValues: CategoryFilter[] = ["All", "Hiking", "Camping"];
const tabValues: TabFilter[] = ["All", "Free", "Few spots left", "Soonest"];
const TZ = "Europe/Istanbul";

export function parseEventFilters(params: Record<string, string | string[] | undefined>): EventFilters {
  const rawType = typeof params.type === "string" ? params.type : "All";
  const rawTab = typeof params.tab === "string" ? params.tab : "All";
  const rawQuery = typeof params.q === "string" ? params.q : "";
  const rawDate = typeof params.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(params.date) ? params.date : "";

  return {
    when: params.when === "past" ? "past" : "upcoming",
    type: categoryValues.includes(rawType as CategoryFilter) ? (rawType as CategoryFilter) : "All",
    tab: tabValues.includes(rawTab as TabFilter) ? (rawTab as TabFilter) : "All",
    query: rawQuery.slice(0, 100),
    date: rawDate,
  };
}

const tabToApi: Record<TabFilter, string> = {
  All: "all",
  Free: "free",
  "Few spots left": "few_spots_left",
  Soonest: "soonest",
};

/** Query string for GET /api/v1/events. */
export function toApiQuery(filters: EventFilters) {
  return {
    when: filters.when,
    type: filters.type === "All" ? undefined : filters.type.toLowerCase(),
    q: filters.query || undefined,
    date: filters.date || undefined,
    tab: tabToApi[filters.tab],
    pageSize: 60,
  };
}

export function buildEventsHref(filters: EventFilters): string {
  const params = new URLSearchParams();
  if (filters.when === "past") params.set("when", "past");
  if (filters.type !== "All") params.set("type", filters.type);
  if (filters.tab !== "All") params.set("tab", filters.tab);
  if (filters.query) params.set("q", filters.query);
  if (filters.date) params.set("date", filters.date);
  const query = params.toString();
  return query ? `/events?${query}` : "/events";
}

const capitalize = <T extends string>(value: string) => (value.charAt(0).toUpperCase() + value.slice(1)) as T;

function istanbulParts(iso: string) {
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
  return { day, time };
}

function daysUntil(iso: string): number {
  const today = istanbulParts(new Date().toISOString()).day;
  const start = istanbulParts(iso).day;
  return Math.round((Date.parse(start) - Date.parse(today)) / 86_400_000);
}

export function fallbackImage(type: ApiEvent["type"]) {
  return type === "camping" ? camping : hiking;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://natureguard-web.vercel.app";

/** Photos hosted on this site become local paths, so next/image can resize them. */
function coverImage(event: ApiEvent) {
  const url = event.coverImageUrl;
  if (!url) return fallbackImage(event.type);
  for (const origin of [SITE_URL, "https://natureguard-web.vercel.app"]) {
    if (url.startsWith(`${origin}/Assets/`)) return url.slice(origin.length);
  }
  return url;
}

export function toEventItem(event: ApiEvent): EventItem {
  const start = istanbulParts(event.startsAt);
  const end = istanbulParts(event.endsAt);
  const time = start.day === end.day ? `${start.time} - ${end.time}` : `${start.time} - ${formatShortDate(event.endsAt)} ${end.time}`;
  return {
    id: event.id,
    title: event.title,
    type: capitalize(event.type),
    difficulty: capitalize<Difficulty>(event.difficulty),
    startsInDays: daysUntil(event.startsAt),
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    date: start.day,
    time,
    location: event.location,
    meetingPoint: event.meetingPoint,
    distanceFromCenter: event.distanceFromCenter,
    spotsLeft: event.spotsLeft,
    capacity: event.capacity,
    feeKurus: event.feeKurus,
    tools: event.tools,
    image: coverImage(event),
    status: event.status,
    whatsappLink: event.whatsappLink,
    sharedCost: event.estimatedSharedCost,
    myParticipation: event.myParticipation,
  };
}

const joinSteps = [
  {
    title: "Create a free account",
    description: "Sign up, then add your phone number and birth date. You need to be at least 18 to join.",
  },
  {
    title: "Book your seat",
    description: "Free events are confirmed right away. For paid events your seat is held for 30 minutes while you pay.",
  },
  {
    title: "Join the group",
    description: "Once you are booked, the WhatsApp group link appears on this page so you can meet the others.",
  },
];

export function toEventDetail(event: ApiEvent): EventDetail {
  const paragraphs = event.description
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  return {
    host: { name: event.organizer.fullName || "NatureGuard organizer", role: "Event organizer" },
    intro: paragraphs.length ? paragraphs : ["The organizer has not added a description yet."],
    sections: [],
    joinSteps,
    activities: [],
    gear: event.tools,
    cancellationPolicy:
      event.feeKurus > 0
        ? "Cancel at least 48 hours before the start for a full refund. Later cancellations are not refunded. If the organizer cancels, everyone gets a full refund."
        : "This event is free. Please cancel your booking if you cannot come so someone else can take your seat.",
  };
}

export function formatEventDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    timeZone: TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { timeZone: TZ, day: "numeric", month: "short" });
}

/** ISO instant -> value for <input type="datetime-local">, in Istanbul time. */
export function isoToIstanbulInput(iso: string): string {
  const { day, time } = istanbulParts(iso);
  return `${day}T${time}`;
}

/** <input type="datetime-local"> value, read as Istanbul time (fixed UTC+3) -> ISO instant. */
export function istanbulInputToIso(value: string): string {
  return new Date(`${value}:00+03:00`).toISOString();
}

/** Reads the clock; call it outside render-critical memoized code paths. */
export function hasStarted(iso: string): boolean {
  return Date.parse(iso) <= Date.now();
}

export function hoursUntil(iso: string): number {
  return (Date.parse(iso) - Date.now()) / 3_600_000;
}

export function startsInLabel(days: number): string {
  if (days < 0) return "Past";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}
