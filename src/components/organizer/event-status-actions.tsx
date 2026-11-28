"use client";
// Lifecycle buttons for one event: edit, publish, complete, cancel, delete.
// Destructive actions ask for confirmation first.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { errorMessage, type ApiEvent } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { hasStarted } from "@/lib/events";
import { cn } from "@/lib/utils";

type Props = {
  event: Pick<ApiEvent, "id" | "status" | "startsAt" | "endsAt" | "title">;
  /** Where to go after deleting a draft. */
  afterDelete?: string;
};

type Action = "publish" | "complete" | "cancel" | "delete";

const confirmText: Partial<Record<Action, string>> = {
  cancel: "Cancel this event? Every booking is cancelled and paid participants get a full refund. This cannot be undone.",
  delete: "Delete this draft? This cannot be undone.",
};

export function EventStatusActions({ event, afterDelete }: Props) {
  const router = useRouter();
  const [pending, setPending] = useState<Action | null>(null);
  const [confirming, setConfirming] = useState<Action | null>(null);
  const [message, setMessage] = useState("");

  const run = async (action: Action) => {
    setPending(action);
    setMessage("");
    try {
      if (action === "delete") {
        await authedFetch(`/events/${event.id}`, { method: "DELETE" });
        if (afterDelete) router.push(afterDelete);
      } else {
        const { data } = await authedFetch<{ cancelledBookings?: number }>(`/events/${event.id}/${action}`, { method: "POST" });
        if (action === "cancel" && data?.cancelledBookings) setMessage(`${data.cancelledBookings} bookings were cancelled and refunded.`);
      }
      router.refresh();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setPending(null);
      setConfirming(null);
    }
  };

  const request = (action: Action) => (confirmText[action] ? setConfirming(action) : run(action));
  const ended = hasStarted(event.endsAt);
  const started = hasStarted(event.startsAt);

  if (confirming) {
    return (
      <div className="max-w-sm space-y-2 md:text-right">
        <p className="text-sm text-[#364153]">{confirmText[confirming]}</p>
        <div className="flex gap-2 md:justify-end">
          <Button size="sm" variant="destructive" onClick={() => run(confirming)} disabled={!!pending}>
            {pending ? "Working..." : confirming === "delete" ? "Yes, delete" : "Yes, cancel event"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setConfirming(null)} disabled={!!pending}>
            Keep it
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 md:items-end">
      <div className="flex flex-wrap gap-2">
        {(event.status === "draft" || (event.status === "published" && !started)) && (
          <Link href={`/organizer/events/${event.id}/edit`} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}>
            Edit
          </Link>
        )}
        {event.status === "draft" && (
          <>
            <Button size="sm" onClick={() => request("publish")} disabled={!!pending} className="bg-[#3F7D4E] hover:bg-[#2F6140]">
              {pending === "publish" ? "Publishing..." : "Publish"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => request("delete")} disabled={!!pending} className="text-red-600">
              Delete
            </Button>
          </>
        )}
        {event.status === "published" && ended && (
          <Button size="sm" onClick={() => request("complete")} disabled={!!pending} className="bg-[#2F6E9E] hover:bg-[#245780]">
            {pending === "complete" ? "Saving..." : "Mark completed"}
          </Button>
        )}
        {event.status === "published" && (
          <Button size="sm" variant="ghost" onClick={() => request("cancel")} disabled={!!pending} className="text-red-600">
            Cancel event
          </Button>
        )}
      </div>
      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </div>
  );
}
