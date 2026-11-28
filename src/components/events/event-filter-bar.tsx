// Search bar on the events page; submits category, text, and date as URL parameters.
import { FaSearch } from "react-icons/fa";
import { eventCategories } from "@/data/events";
import type { EventFilters } from "@/types/event";

export function EventFilterBar({ filters }: { filters: EventFilters }) {
  return (
    <section className="mx-auto -mt-10 max-w-3xl px-4">
      <form
        action="/events"
        method="get"
        className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-md md:flex-row md:items-center"
      >
        <select
          name="type"
          defaultValue={filters.type}
          className="h-11 cursor-pointer rounded-xl bg-[#7DB9E8] px-4 text-sm font-medium text-white md:w-auto"
        >
          {eventCategories.map((category) => (
            <option key={category.label} value={category.label}>
              {category.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="q"
          defaultValue={filters.query}
          placeholder="Search event or location"
          className="h-11 flex-1 rounded-xl border border-[#E5E7EB] px-4 text-sm outline-none focus:border-[#3F7D4E]"
        />

        <input
          type="date"
          name="date"
          defaultValue={filters.date}
          className="h-11 rounded-xl border border-[#E5E7EB] px-3 text-sm text-[#364153] outline-none focus:border-[#3F7D4E]"
        />

        {filters.tab !== "All" && <input type="hidden" name="tab" value={filters.tab} />}
        {filters.when === "past" && <input type="hidden" name="when" value="past" />}

        <button
          type="submit"
          aria-label="Search"
          className="flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#8B5E3C] text-white md:w-11"
        >
          <FaSearch />
        </button>
      </form>
    </section>
  );
}
