import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventForm } from "@/components/organizer/event-form";
import { OrganizerOnly } from "@/components/organizer/organizer-only";
import { ApiError, apiFetch, type ApiEvent } from "@/lib/api";
import { canOrganize, getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Edit Event" };

type Props = { params: Promise<{ id: string }> };

export default async function EditEventPage({ params }: Props) {
  const { id } = await params;
  const session = await getSession();
  if (!canOrganize(session?.profile)) return <OrganizerOnly />;

  let event: ApiEvent;
  try {
    ({ data: event } = await apiFetch<ApiEvent>(`/events/${encodeURIComponent(id)}`, { token: session!.token }));
  } catch (error) {
    if (error instanceof ApiError && (error.code === "RESOURCE_NOT_FOUND" || error.code === "VALIDATION_ERROR")) notFound();
    throw error;
  }
  const isMine = event.organizer.id === session!.profile.id || session!.profile.role === "admin";
  if (!isMine) notFound();

  const editable = event.status === "draft" || event.status === "published";

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-28">
      <Link href={`/organizer/events/${event.id}`} className="text-sm text-[#6A7282] hover:underline">
        ← {event.title}
      </Link>
      <h1 className="mb-8 mt-2 text-3xl font-semibold text-[#1E2939]">Edit event</h1>
      {editable ? (
        <EventForm event={event} />
      ) : (
        <p className="text-[#6A7282]">A {event.status} event cannot be edited.</p>
      )}
    </div>
  );
}
