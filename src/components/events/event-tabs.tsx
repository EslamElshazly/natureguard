// Upcoming/past switch and the tab row for the events page; each is a link that changes the URL filter.
import Link from "next/link";
import { eventTabs } from "@/data/events";
import { buildEventsHref } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { EventFilters } from "@/types/event";

export function EventTabs({ filters }: { filters: EventFilters }) {
  return (
    <div className="mb-8 space-y-4">
      <div className="inline-flex rounded-full bg-[#F3F4F6] p-1 text-sm">
        {(["upcoming", "past"] as const).map((when) => (
          <Link
            key={when}
            href={buildEventsHref({ ...filters, when, tab: when === "past" && filters.tab === "Few spots left" ? "All" : filters.tab })}
            className={cn(
              "rounded-full px-4 py-1.5 font-medium capitalize transition",
              filters.when === when ? "bg-white text-[#1E2939] shadow-sm" : "text-[#6A7282] hover:text-[#364153]"
            )}
          >
            {when === "upcoming" ? "Upcoming" : "Past events"}
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-6 border-b border-[#E5E7EB]">
        {eventTabs
          .filter((tab) => filters.when === "upcoming" || tab !== "Few spots left")
          .map((tab) => (
            <Link
              key={tab}
              href={buildEventsHref({ ...filters, tab })}
              className={cn(
                "-mb-px border-b-2 pb-3 text-sm font-medium transition",
                filters.tab === tab
                  ? "border-[#3F7D4E] text-[#3F7D4E]"
                  : "border-transparent text-[#6A7282] hover:text-[#364153]"
              )}
            >
              {tab === "Soonest" && filters.when === "past" ? "Most recent" : tab}
            </Link>
          ))}
      </div>
    </div>
  );
}
