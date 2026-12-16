// Upcoming/past switch and the filter row for the events page; each is a link that changes the URL.
import Link from "next/link";
import { eventTabs } from "@/data/events";
import { buildEventsHref } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { EventFilters } from "@/types/event";

export function EventTabs({ filters }: { filters: EventFilters }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="inline-flex w-fit rounded-lg bg-moss p-1 text-sm">
        {(["upcoming", "past"] as const).map((when) => (
          <Link
            key={when}
            scroll={false}
            href={buildEventsHref({ ...filters, when, tab: when === "past" && filters.tab === "Few spots left" ? "All" : filters.tab })}
            aria-current={filters.when === when ? "true" : undefined}
            className={cn(
              "inline-flex h-10 items-center rounded-md px-4 font-medium transition-colors",
              filters.when === when ? "bg-white text-ink shadow-sm" : "text-stone hover:text-ink"
            )}
          >
            {when === "upcoming" ? "Upcoming" : "Past events"}
          </Link>
        ))}
      </div>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1">
        {eventTabs
          .filter((tab) => filters.when === "upcoming" || tab !== "Few spots left")
          .map((tab) => (
            <Link
              key={tab}
              scroll={false}
              href={buildEventsHref({ ...filters, tab })}
              aria-current={filters.tab === tab ? "true" : undefined}
              className={cn(
                "inline-flex h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                filters.tab === tab ? "border-forest bg-forest text-white" : "border-line text-ink-soft hover:border-forest hover:text-forest"
              )}
            >
              {tab === "Soonest" && filters.when === "past" ? "Most recent" : tab}
            </Link>
          ))}
      </div>
    </div>
  );
}
