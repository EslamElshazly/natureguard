// Shown instead of organizer pages to signed-in users without the organizer role.
import Link from "next/link";

export function OrganizerOnly() {
  return (
    <div className="mx-auto max-w-xl px-4 pb-16 pt-32 text-center">
      <h1 className="mb-3 text-2xl font-semibold text-ink">Organizers only</h1>
      <p className="text-stone">
        This area is for event organizers. If you would like to organize trips with NatureGuard, ask an administrator to give
        your account the organizer role.
      </p>
      <Link href="/events" className="mt-6 inline-block text-sm font-medium text-forest underline">
        Back to events
      </Link>
    </div>
  );
}
