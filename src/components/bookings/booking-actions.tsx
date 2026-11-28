"use client";
// Pay and cancel buttons for one booking. Cancelling asks for confirmation and explains the refund rule.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage, formatTry, type ApiPayment } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { hoursUntil } from "@/lib/events";

type Props = {
  participationId: string;
  status: "confirmed" | "pending_payment";
  paid: boolean;
  startsAt: string;
};

type CancelResult = { refund: { refunded: boolean; amountKurus: number; reason: string } | null };

export function BookingActions({ participationId, status, paid, startsAt }: Props) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const hoursLeft = hoursUntil(startsAt);
  const refundNote =
    status === "confirmed" && paid
      ? hoursLeft >= 48
        ? "You will get a full refund."
        : "The event starts in less than 48 hours, so there is no refund."
      : null;

  const pay = async () => {
    setBusy(true);
    setMessage("");
    try {
      const { data } = await authedFetch<{ payment: ApiPayment }>(`/participations/${participationId}/checkout`, { method: "POST" });
      router.push(new URL(data.payment.checkoutUrl!).pathname);
    } catch (err) {
      setMessage(errorMessage(err));
      setBusy(false);
    }
  };

  const cancel = async () => {
    setBusy(true);
    setMessage("");
    try {
      const { data } = await authedFetch<CancelResult>(`/participations/${participationId}/cancel`, { method: "POST" });
      if (data.refund?.refunded) setMessage(`Cancelled. ${formatTry(data.refund.amountKurus)} refunded.`);
      router.refresh();
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
      setConfirming(false);
    }
  };

  return (
    <div className="flex flex-col items-stretch gap-2 md:items-end">
      {confirming ? (
        <div className="space-y-2 md:text-right">
          <p className="text-sm text-[#364153]">Cancel this booking?{refundNote && ` ${refundNote}`}</p>
          <div className="flex gap-2 md:justify-end">
            <Button size="sm" variant="destructive" onClick={cancel} disabled={busy}>
              {busy ? "Cancelling..." : "Yes, cancel"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => setConfirming(false)} disabled={busy}>
              Keep it
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex gap-2">
          {status === "pending_payment" && (
            <Button size="sm" onClick={pay} disabled={busy} className="bg-[#8B5E3C] hover:bg-[#724C30]">
              Complete payment
            </Button>
          )}
          <Button size="sm" variant="outline" onClick={() => setConfirming(true)} disabled={busy}>
            Cancel booking
          </Button>
        </div>
      )}
      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </div>
  );
}
