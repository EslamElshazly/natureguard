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
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-28">
      <Link href="/organizer" className="text-sm text-[#6A7282] hover:underline">
        ← My events
      </Link>
      <h1 className="mb-8 mt-2 text-3xl font-semibold text-[#1E2939]">New event</h1>
      <EventForm />
    </div>
  );
}
