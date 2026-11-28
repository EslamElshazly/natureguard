"use client";
// Participant list for organizers: contact details, transport needs, cancelling a booking,
// and marking attendance once the event is completed.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage, type ApiEvent, type ParticipationStatus } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { cn } from "@/lib/utils";

export type ParticipantRow = {
  participationId: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: ParticipationStatus;
  hasCar: boolean;
  needsSeat: boolean;
  holdExpiresAt: string | null;
  createdAt: string;
};

type Props = {
  eventId: string;
  eventStatus: ApiEvent["status"];
  camping: boolean;
  paid: boolean;
  participants: ParticipantRow[];
};

const statusStyle: Record<ParticipationStatus, string> = {
  confirmed: "bg-green-50 text-[#3F7D4E]",
  pending_payment: "bg-amber-50 text-amber-800",
  attended: "bg-sky-50 text-[#2F6E9E]",
  cancelled: "bg-gray-100 text-gray-500",
};

const statusText: Record<ParticipationStatus, string> = {
  confirmed: "Confirmed",
  pending_payment: "Waiting for payment",
  attended: "Attended",
  cancelled: "Cancelled",
};

export function ParticipantsTable({ eventId, eventStatus, camping, paid, participants }: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmCancel, setConfirmCancel] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [showCancelled, setShowCancelled] = useState(false);

  const canMarkAttendance = eventStatus === "completed";
  const canCancel = eventStatus === "published";
  const rows = participants.filter((p) => showCancelled || p.status !== "cancelled");
  const cancelledCount = participants.length - participants.filter((p) => p.status !== "cancelled").length;

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const markAttended = async () => {
    setBusy(true);
    setMessage("");
    try {
      const { data } = await authedFetch<{ marked: number }>(`/events/${eventId}/attendance`, {
        method: "POST",
        body: { participationIds: [...selected] },
      });
      setMessage(`${data.marked} marked as attended.`);
      setSelected(new Set());
      router.refresh();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const cancelBooking = async (participationId: string) => {
    setBusy(true);
    setMessage("");
    try {
      await authedFetch(`/participations/${participationId}/cancel`, { method: "POST" });
      setMessage(paid ? "Booking cancelled. The participant gets a full refund." : "Booking cancelled.");
      router.refresh();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setBusy(false);
      setConfirmCancel(null);
    }
  };

  if (participants.length === 0) {
    return <p className="rounded-2xl border border-dashed border-[#D9D9D9] p-8 text-center text-[#6A7282]">No bookings yet.</p>;
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {cancelledCount > 0 ? (
          <label className="flex items-center gap-2 text-sm text-[#6A7282]">
            <input type="checkbox" checked={showCancelled} onChange={(e) => setShowCancelled(e.target.checked)} />
            Show {cancelledCount} cancelled
          </label>
        ) : (
          <span />
        )}
        {canMarkAttendance && (
          <Button size="sm" onClick={markAttended} disabled={busy || selected.size === 0} className="bg-[#2F6E9E] hover:bg-[#245780]">
            Mark {selected.size || ""} as attended
          </Button>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs uppercase text-[#6A7282]">
            <tr>
              {canMarkAttendance && <th className="w-10 p-3" aria-label="Select" />}
              <th className="p-3">Name</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Status</th>
              {camping && <th className="p-3">Transport</th>}
              {canCancel && <th className="p-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.participationId} className="border-b border-[#F3F4F6] last:border-0">
                {canMarkAttendance && (
                  <td className="p-3">
                    {p.status === "confirmed" && (
                      <input
                        type="checkbox"
                        aria-label={`Mark ${p.fullName} as attended`}
                        checked={selected.has(p.participationId)}
                        onChange={() => toggle(p.participationId)}
                      />
                    )}
                  </td>
                )}
                <td className="p-3 font-medium text-[#1E2939]">{p.fullName || "—"}</td>
                <td className="p-3 text-[#364153]">
                  <div>{p.phone ?? "—"}</div>
                  <div className="text-xs text-[#6A7282]">{p.email}</div>
                </td>
                <td className="p-3">
                  <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", statusStyle[p.status])}>{statusText[p.status]}</span>
                </td>
                {camping && (
                  <td className="p-3 text-[#364153]">{p.hasCar ? "Driving" : p.needsSeat ? "Needs a seat" : "Own way"}</td>
                )}
                {canCancel && (
                  <td className="p-3 text-right">
                    {(p.status === "confirmed" || p.status === "pending_payment") &&
                      (confirmCancel === p.participationId ? (
                        <span className="inline-flex gap-2">
                          <Button size="sm" variant="destructive" onClick={() => cancelBooking(p.participationId)} disabled={busy}>
                            Confirm
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setConfirmCancel(null)} disabled={busy}>
                            Keep
                          </Button>
                        </span>
                      ) : (
                        <Button size="sm" variant="ghost" className="text-red-600" onClick={() => setConfirmCancel(p.participationId)} disabled={busy}>
                          Cancel booking
                        </Button>
                      ))}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </div>
  );
}
