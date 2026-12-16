// Event details page: the event's story, photo and booking sidebar, loaded from the API.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
import { cn } from "@/lib/utils";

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
    <div className="shell pb-20 pt-6 md:pt-8">
      <Link
        href="/events"
        className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-stone transition-colors hover:text-forest"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All events
      </Link>
      <EventPhotos eventId={event.id} photos={[event.image]} title={event.title} />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
      <div className="space-y-10">
        <header className="space-y-3">
          <div className="flex gap-2">
            <Badge className={cn("h-7 rounded-md px-2.5", event.type === "Camping" && "bg-earth")}>{event.type}</Badge>
            {event.status !== "published" && <Badge variant="outline">{event.status}</Badge>}
          </div>
          <h1 className="heading-page text-ink">{event.title}</h1>
          <p className="text-lg text-stone">{event.location}</p>
        </header>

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
    </div>
  );
}
