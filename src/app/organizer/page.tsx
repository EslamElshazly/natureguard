// Organizer dashboard: every event I organize, grouped by status, with lifecycle actions.
import type { Metadata } from "next";
import Link from "next/link";
import { EventStatusActions } from "@/components/organizer/event-status-actions";
import { OrganizerOnly } from "@/components/organizer/organizer-only";
import { buttonVariants } from "@/components/ui/button";
import { apiFetch, errorMessage, formatTry, type ApiEvent } from "@/lib/api";
import { formatEventDate } from "@/lib/events";
import { canOrganize, getSession } from "@/lib/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Organizer" };

const statusStyle: Record<ApiEvent["status"], string> = {
  draft: "bg-gray-100 text-gray-700",
  published: "bg-green-50 text-[#3F7D4E]",
  completed: "bg-sky-50 text-[#2F6E9E]",
  cancelled: "bg-red-50 text-red-700",
};

const order: ApiEvent["status"][] = ["draft", "published", "completed", "cancelled"];
const heading: Record<ApiEvent["status"], string> = {
  draft: "Drafts",
  published: "Published",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default async function OrganizerPage() {
  const session = await getSession();
  if (!canOrganize(session?.profile)) return <OrganizerOnly />;

  let events: ApiEvent[] = [];
  let loadError = "";
  try {
    ({ data: events } = await apiFetch<ApiEvent[]>("/events/mine", { token: session!.token, query: { pageSize: 100 } }));
  } catch (error) {
    loadError = errorMessage(error);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-[#1E2939]">My events</h1>
          <p className="text-sm text-[#6A7282]">Create drafts, publish them, and manage who is coming.</p>
        </div>
        <Link href="/organizer/events/new" className={cn(buttonVariants(), "bg-[#3A5B22] hover:bg-[#2F4A1B]")}>
          New event
        </Link>
      </div>

      {loadError && <p role="alert" className="text-red-600">{loadError}</p>}

      {!loadError && events.length === 0 && (
        <p className="rounded-2xl border border-dashed border-[#D9D9D9] p-10 text-center text-[#6A7282]">
          You have not created any events yet.
        </p>
      )}

      <div className="space-y-10">
        {order.map((status) => {
          const group = events.filter((event) => event.status === status);
          if (group.length === 0) return null;
          return (
            <section key={status} className="space-y-3">
              <h2 className="text-lg font-semibold text-[#1E2939]">
                {heading[status]} <span className="text-sm font-normal text-[#6A7282]">({group.length})</span>
              </h2>
              <ul className="space-y-3">
                {group.map((event) => (
                  <li
                    key={event.id}
                    className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize", statusStyle[event.status])}>
                          {event.status}
                        </span>
                        <span className="text-xs capitalize text-[#6A7282]">{event.type}</span>
                      </div>
                      <Link href={`/organizer/events/${event.id}`} className="block text-lg font-semibold text-[#1E2939] hover:text-[#3F7D4E]">
                        {event.title}
                      </Link>
                      <p className="text-sm text-[#6A7282]">
                        {formatEventDate(event.startsAt)} · {formatTry(event.feeKurus)} · {event.capacity - event.spotsLeft}/{event.capacity}{" "}
                        booked
                      </p>
                    </div>
                    <EventStatusActions event={{ id: event.id, status: event.status, startsAt: event.startsAt, endsAt: event.endsAt, title: event.title }} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
