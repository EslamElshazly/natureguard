// The signed-in user's bookings, newest event first, with cancel and pay actions.
import type { Metadata } from "next";
import Link from "next/link";
import { BookingActions } from "@/components/bookings/booking-actions";
import { buttonVariants } from "@/components/ui/button";
import { apiFetch, errorMessage, formatTry, type ApiMyParticipation } from "@/lib/api";
import { formatEventDate, hasStarted } from "@/lib/events";
import { getAccessToken } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "My Bookings" };

const statusLabel: Record<ApiMyParticipation["status"], { text: string; className: string }> = {
  confirmed: { text: "Confirmed", className: "bg-moss text-forest" },
  pending_payment: { text: "Waiting for payment", className: "bg-amber-50 text-amber-800" },
  attended: { text: "Attended", className: "bg-sky-50 text-lake" },
  cancelled: { text: "Cancelled", className: "bg-moss text-stone" },
};

const cancelReasonLabel: Record<string, string> = {
  cancelled_by_participant: "You cancelled",
  cancelled_by_organizer: "Cancelled by the organizer",
  event_cancelled: "The event was cancelled",
  hold_expired: "Payment time ran out",
  event_completed: "Not paid before the event",
};

export default async function BookingsPage() {
  const token = await getAccessToken();
  let bookings: ApiMyParticipation[] = [];
  let loadError = "";
  try {
    ({ data: bookings } = await apiFetch<ApiMyParticipation[]>("/participations/me", { token, query: { pageSize: 100 } }));
  } catch (error) {
    loadError = errorMessage(error);
  }

  return (
    <div className="shell max-w-4xl pb-20 pt-12">
      <h1 className="mb-8 heading-section text-ink">My bookings</h1>

      {loadError && <p role="alert" className="text-red-600">{loadError}</p>}

      {!loadError && bookings.length === 0 && (
        <div className="space-y-4 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="text-stone">You have not booked any events yet.</p>
          <Link href="/events" className={buttonVariants()}>
            Browse events
          </Link>
        </div>
      )}

      <ul className="space-y-4">
        {bookings.map((booking) => {
          const label = statusLabel[booking.status];
          const upcoming = !hasStarted(booking.event.startsAt);
          return (
            <li
              key={booking.id}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between"
            >
              <div className="space-y-1">
                <span className={cn("inline-block rounded-full px-3 py-1 text-xs font-semibold", label.className)}>{label.text}</span>
                <Link href={`/events/${booking.event.id}`} className="block text-lg font-semibold text-ink hover:text-forest">
                  {booking.event.title}
                </Link>
                <p className="text-sm text-stone">
                  {formatEventDate(booking.event.startsAt)} · {booking.event.location} · {formatTry(booking.event.feeKurus)}
                </p>
                {booking.status === "cancelled" && booking.cancelReason && (
                  <p className="text-xs text-stone">{cancelReasonLabel[booking.cancelReason] ?? booking.cancelReason}</p>
                )}
              </div>
              {upcoming && (booking.status === "confirmed" || booking.status === "pending_payment") && (
                <BookingActions
                  participationId={booking.id}
                  status={booking.status}
                  paid={booking.event.feeKurus > 0}
                  startsAt={booking.event.startsAt}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
