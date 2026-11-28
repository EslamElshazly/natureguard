// Event details page: the event's story, photo and booking sidebar, loaded from the API.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EventContent } from "@/components/events/event-content";
import { EventGallery } from "@/components/events/event-gallery";
import { EventReviews } from "@/components/events/event-reviews";
import { EventPhotos } from "@/components/events/event-photos";
import { EventSidebar } from "@/components/events/event-sidebar";
import { TripLogistics } from "@/components/events/trip-logistics";
import { Badge } from "@/components/ui/badge";
import { ApiError, apiFetch, type ApiEvent } from "@/lib/api";
import { toEventDetail, toEventItem } from "@/lib/events";
import { getSession } from "@/lib/session";

type EventDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Loaded = { event: ApiEvent; signedIn: boolean; manages: boolean };

const loadEvent = cache(async (id: string): Promise<Loaded | null> => {
  if (!uuid.test(id)) return null;
  const session = await getSession();
  try {
    const { data } = await apiFetch<ApiEvent>(`/events/${id}`, { token: session?.token });
    const manages =
      !!session && (session.profile.role === "admin" || (session.profile.role === "organizer" && data.organizer.id === session.profile.id));
    return { event: data, signedIn: !!session, manages };
  } catch (error) {
    if (error instanceof ApiError && error.code === "RESOURCE_NOT_FOUND") return null;
    throw error;
  }
});

export async function generateMetadata({ params }: EventDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const loaded = await loadEvent(id).catch(() => null);
  return { title: loaded ? loaded.event.title : "Event not found" };
}

export default async function EventDetailsPage({ params }: EventDetailsPageProps) {
  const { id } = await params;
  const loaded = await loadEvent(id);
  if (!loaded) notFound();

  const event = toEventItem(loaded.event);
  const details = toEventDetail(loaded.event);

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-28 lg:grid-cols-[1fr_340px]">
      <div className="space-y-10">
        <header className="space-y-3">
          <div className="flex gap-2">
            <Badge>{event.type}</Badge>
            {event.status !== "published" && <Badge variant="outline">{event.status}</Badge>}
          </div>
          <h1 className="text-3xl font-semibold leading-tight text-[#1E2939] md:text-4xl">{event.title}</h1>
          <p className="text-[#6A7282]">{event.location}</p>
        </header>

        <EventPhotos photos={[event.image]} title={event.title} />
        {event.type === "Camping" &&
          !loaded.manages &&
          (event.myParticipation?.status === "confirmed" || event.myParticipation?.status === "pending_payment") && (
            <TripLogistics eventId={event.id} confirmed={event.myParticipation.status === "confirmed"} />
          )}
        <EventContent details={details} />
        <EventGallery eventId={event.id} />
        <EventReviews eventId={event.id} completed={event.status === "completed"} />
      </div>

      <EventSidebar event={event} details={details} signedIn={loaded.signedIn} manages={loaded.manages} />
    </div>
  );
}
