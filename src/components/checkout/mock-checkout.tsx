"use client";
// Simulates the payment provider: the user picks success, failure or cancel.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { errorMessage, formatTry, type ApiPayment, type ParticipationStatus } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { cn } from "@/lib/utils";

type Props = { payment: ApiPayment; eventTitle: string; holdExpiresAt: string | null };
type Outcome = "success" | "failure" | "cancel";
type Result = { payment: ApiPayment; participationStatus: ParticipationStatus };

export function MockCheckout({ payment: initial, eventTitle, holdExpiresAt }: Props) {
  const router = useRouter();
  const [payment, setPayment] = useState(initial);
  const [participationStatus, setParticipationStatus] = useState<ParticipationStatus | null>(null);
  const [busy, setBusy] = useState<Outcome | null>(null);
  const [error, setError] = useState("");

  const complete = async (outcome: Outcome) => {
    setBusy(outcome);
    setError("");
    try {
      const { data } = await authedFetch<Result>(`/payments/${payment.id}/mock-complete`, { method: "POST", body: { outcome } });
      setPayment(data.payment);
      setParticipationStatus(data.participationStatus);
      router.refresh();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const holdTime = holdExpiresAt
    ? new Date(holdExpiresAt).toLocaleTimeString("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <div className="space-y-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Test checkout, no real money</p>
        <h1 className="text-2xl font-semibold text-[#1E2939]">{eventTitle}</h1>
        <p className="text-3xl font-bold text-[#3F7D4E]">{formatTry(payment.amountKurus)}</p>
      </div>

      {payment.status === "pending" ? (
        <>
          {holdTime && <p className="text-sm text-[#6A7282]">Your seat is held until {holdTime} (Istanbul time).</p>}
          <div className="grid gap-3">
            <Button onClick={() => complete("success")} disabled={!!busy} className="bg-[#3F7D4E] hover:bg-[#2F6140]">
              {busy === "success" ? "Paying..." : "Pay (simulate success)"}
            </Button>
            <Button onClick={() => complete("failure")} disabled={!!busy} variant="outline">
              Simulate a declined card
            </Button>
            <Button onClick={() => complete("cancel")} disabled={!!busy} variant="ghost">
              Cancel checkout
            </Button>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {payment.status === "succeeded" && participationStatus !== "cancelled" && (
            <p className="rounded-xl bg-green-50 p-4 text-sm text-[#3F7D4E]">Payment received. Your seat is confirmed!</p>
          )}
          {payment.status === "refund_required" && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              Your seat hold expired and the event filled up, so the payment will be refunded.
            </p>
          )}
          {(payment.status === "failed" || payment.status === "cancelled") && (
            <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              The payment did not go through. You can try again from the event page while your seat is still held.
            </p>
          )}
          {payment.status === "refunded" && (
            <p className="rounded-xl bg-gray-50 p-4 text-sm text-[#364153]">This payment was refunded.</p>
          )}
          <div className="flex gap-3">
            <Link href="/bookings" className={cn(buttonVariants(), "flex-1 bg-[#3A5B22] hover:bg-[#2F4A1B]")}>
              My bookings
            </Link>
            <Link href={`/events/${payment.eventId}`} className={cn(buttonVariants({ variant: "outline" }), "flex-1")}>
              Back to event
            </Link>
          </div>
        </div>
      )}

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
