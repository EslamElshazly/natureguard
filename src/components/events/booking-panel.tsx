"use client";
// Decides what the booking area shows: sign-in prompt, booking dialog, booked state,
// a "complete payment" action, or why booking is closed.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookEventDialog } from "@/components/events/book-event-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { errorMessage, type ApiPayment } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { hasStarted } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export function BookingPanel({ event, signedIn }: { event: EventItem; signedIn: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const mine = event.myParticipation;
  const started = hasStarted(event.startsAt);

  if (mine?.status === "confirmed" || mine?.status === "attended") {
    return (
      <div className="space-y-2 rounded-xl bg-green-50 p-4 text-sm text-[#3F7D4E]">
        <p className="font-semibold">{mine.status === "attended" ? "You attended this event" : "You are booked"}</p>
        <Link href="/bookings" className="underline">
          Manage my bookings
        </Link>
      </div>
    );
  }

  if (mine?.status === "pending_payment") {
    const resume = async () => {
      setBusy(true);
      setError("");
      try {
        const { data } = await authedFetch<{ payment: ApiPayment }>(`/participations/${mine.id}/checkout`, { method: "POST" });
        router.push(new URL(data.payment.checkoutUrl!).pathname);
      } catch (err) {
        setError(errorMessage(err));
        setBusy(false);
      }
    };
    return (
      <div className="space-y-2">
        <p className="text-sm text-[#8B5E3C]">Your seat is held. Complete the payment to confirm it.</p>
        <Button onClick={resume} disabled={busy} className="w-full bg-[#8B5E3C] hover:bg-[#724C30]">
          {busy ? "Opening checkout..." : "Complete payment"}
        </Button>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }

  if (event.status !== "published" || started) {
    return <p className="rounded-xl bg-gray-50 p-4 text-sm text-[#6A7282]">Booking is closed for this event.</p>;
  }

  if (event.spotsLeft === 0) {
    return <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">This event is full.</p>;
  }

  if (!signedIn) {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(`/events/${event.id}`)}`}
        className={cn(buttonVariants(), "w-full bg-[#8B5E3C] hover:bg-[#724C30]")}
      >
        Log in to book
      </Link>
    );
  }

  return <BookEventDialog event={event} />;
}
