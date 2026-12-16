import type { Metadata } from "next";
import Link from "next/link";
import { EventForm } from "@/components/organizer/event-form";
import { OrganizerOnly } from "@/components/organizer/organizer-only";
import { canOrganize, getSession } from "@/lib/session";

export const metadata: Metadata = { title: "New Event" };

export default async function NewEventPage() {
  const session = await getSession();
  if (!canOrganize(session?.profile)) return <OrganizerOnly />;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-12">
      <Link href="/organizer" className="text-sm text-stone hover:underline">
        ← My events
      </Link>
      <h1 className="mb-8 mt-2 heading-section text-ink">New event</h1>
      <EventForm />
    </div>
  );
}
