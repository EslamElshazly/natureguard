// Organizer view of one event: summary, lifecycle actions and the participant list.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventStatusActions } from "@/components/organizer/event-status-actions";
import { OrganizerLogistics } from "@/components/organizer/organizer-logistics";
import { OrganizerOnly } from "@/components/organizer/organizer-only";
import { ParticipantsTable, type ParticipantRow } from "@/components/organizer/participants-table";
import { ApiError, apiFetch, formatTry, type ApiEvent } from "@/lib/api";
import { formatEventDate } from "@/lib/events";
import { canOrganize, getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Manage Event" };

type Props = { params: Promise<{ id: string }> };

export default async function ManageEventPage({ params }: Props) {
  const { id } = await params;
  const session = await getSession();
  if (!canOrganize(session?.profile)) return <OrganizerOnly />;
  const token = session!.token;

  let event: ApiEvent;
  let participants: ParticipantRow[];
  try {
    [{ data: event }, { data: participants }] = await Promise.all([
      apiFetch<ApiEvent>(`/events/${encodeURIComponent(id)}`, { token }),
      apiFetch<ParticipantRow[]>(`/events/${encodeURIComponent(id)}/participants`, { token }),
    ]);
  } catch (error) {
    if (error instanceof ApiError && ["RESOURCE_NOT_FOUND", "VALIDATION_ERROR", "FORBIDDEN"].includes(error.code)) notFound();
    throw error;
  }

  const active = participants.filter((p) => p.status !== "cancelled");
  const confirmed = participants.filter((p) => p.status === "confirmed" || p.status === "attended").length;
  const drivers = active.filter((p) => p.hasCar).length;
  const needSeat = active.filter((p) => p.needsSeat).length;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-28">
      <Link href="/organizer" className="text-sm text-[#6A7282] hover:underline">
        ← My events
      </Link>

      <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#6A7282]">
            {event.type} · {event.status}
          </p>
          <h1 className="text-3xl font-semibold text-[#1E2939]">{event.title}</h1>
          <p className="text-sm text-[#6A7282]">
            {formatEventDate(event.startsAt)} · {event.meetingPoint} · {formatTry(event.feeKurus)}
          </p>
          <Link href={`/events/${event.id}`} className="text-sm font-medium text-[#3F7D4E] underline">
            View public page
          </Link>
        </div>
        <EventStatusActions event={event} afterDelete="/organizer" />
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Confirmed", value: `${confirmed}/${event.capacity}` },
          { label: "Seats left", value: event.spotsLeft },
          ...(event.type === "camping"
            ? [
                { label: "Drivers", value: drivers },
                { label: "Asked for a seat", value: needSeat },
              ]
            : [{ label: "Waiting for payment", value: active.filter((p) => p.status === "pending_payment").length }]),
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-[#F6F7F4] p-4">
            <dt className="text-xs text-[#6A7282]">{stat.label}</dt>
            <dd className="text-2xl font-bold text-[#1E2939]">{stat.value}</dd>
          </div>
        ))}
      </dl>

      {event.type === "camping" && (
        <div className="mt-10">
          <OrganizerLogistics eventId={event.id} editable={event.status === "published" || event.status === "draft"} />
        </div>
      )}

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-semibold text-[#1E2939]">Participants</h2>
        <ParticipantsTable
          eventId={event.id}
          eventStatus={event.status}
          camping={event.type === "camping"}
          paid={event.feeKurus > 0}
          participants={participants}
        />
      </section>
    </div>
  );
}
