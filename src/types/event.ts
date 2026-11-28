// Event shapes used by the UI. They are built from the API response by lib/events.ts.
import type { IconType } from "react-icons";
import type { StaticImageData } from "next/image";
import type { ApiEvent } from "@/lib/api";

export type EventType = "Hiking" | "Camping";
export type Difficulty = "Easy" | "Moderate" | "Hard";
export type CategoryFilter = "All" | EventType;
export type TabFilter = "All" | "Free" | "Few spots left" | "Soonest";

export type EventItem = {
  id: string;
  title: string;
  type: EventType;
  difficulty: Difficulty;
  /** Whole days until the start; negative once it has started. */
  startsInDays: number;
  startsAt: string;
  endsAt: string;
  /** Istanbul calendar date, YYYY-MM-DD. */
  date: string;
  /** Istanbul local time range, e.g. "07:30 - 13:00". */
  time: string;
  location: string;
  meetingPoint: string;
  distanceFromCenter: string | null;
  spotsLeft: number;
  capacity: number;
  feeKurus: number;
  tools: string[];
  image: StaticImageData | string;
  status: ApiEvent["status"];
  whatsappLink: string | null;
  sharedCost: ApiEvent["estimatedSharedCost"];
  myParticipation: ApiEvent["myParticipation"];
};

export type EventDetail = {
  host: { name: string; role: string; avatar: StaticImageData };
  intro: string[];
  sections: { title: string; paragraphs: string[] }[];
  joinSteps: { title: string; description: string }[];
  activities: string[];
  gear: string[];
  cancellationPolicy: string;
};

export type EventFilters = {
  when: "upcoming" | "past";
  type: CategoryFilter;
  tab: TabFilter;
  query: string;
  date: string;
};

export type CategoryOption = {
  label: CategoryFilter;
  icon: IconType;
};
