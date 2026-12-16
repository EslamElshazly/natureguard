// Search bar on the events page; submits category, text, and date as URL parameters.
import Form from "next/form";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventCategories } from "@/data/events";
import type { EventFilters } from "@/types/event";

const control =
  "h-12 rounded-lg border border-input bg-white px-3.5 text-sm text-ink outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export function EventFilterBar({ filters }: { filters: EventFilters }) {
  return (
    <Form action="/events" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto]" key={JSON.stringify(filters)}>
      <div className="relative sm:col-span-2 lg:col-span-1">
        <label htmlFor="event-search" className="sr-only">
          Search event or location
        </label>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden="true" />
        <input
          id="event-search"
          type="search"
          name="q"
          defaultValue={filters.query}
          placeholder="Search event or location"
          className={`${control} w-full pl-10 placeholder:text-stone`}
        />
      </div>

      <div>
        <label htmlFor="event-type" className="sr-only">
          Event type
        </label>
        <select id="event-type" name="type" defaultValue={filters.type} className={`${control} w-full cursor-pointer lg:w-40`}>
          {eventCategories.map((category) => (
            <option key={category.label} value={category.label}>
              {category.label === "All" ? "All types" : category.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="event-date" className="sr-only">
          Date
        </label>
        <input id="event-date" type="date" name="date" defaultValue={filters.date} className={`${control} w-full lg:w-44`} />
      </div>

      {filters.tab !== "All" && <input type="hidden" name="tab" value={filters.tab} />}
      {filters.when === "past" && <input type="hidden" name="when" value="past" />}

      <Button type="submit" size="lg" className="sm:col-span-2 lg:col-span-1">
        Search
      </Button>
    </Form>
  );
}
