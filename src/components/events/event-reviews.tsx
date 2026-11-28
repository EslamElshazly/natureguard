"use client";
// Reviews of a completed event: average, list, the review form for attendees,
// and hide/show controls for admins.
import { Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { errorMessage, type ApiReviews } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { formatShortDate } from "@/lib/events";
import { cn } from "@/lib/utils";

function Stars({ value, size = "h-4 w-4" }: { value: number; size?: string }) {
  return (
    <span className="inline-flex" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn(size, n <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-gray-300")} />
      ))}
    </span>
  );
}

export function EventReviews({ eventId, completed }: { eventId: string; completed: boolean }) {
  const [data, setData] = useState<ApiReviews | null>(null);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const { data: reviews } = await authedFetch<ApiReviews>(`/events/${eventId}/reviews`);
      setData(reviews);
    } catch (err) {
      setMessage(errorMessage(err));
    }
  }, [eventId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const submit = async () => {
    if (rating < 1) return setMessage("Choose a rating from 1 to 5 stars.");
    if (text.trim().length < 3) return setMessage("Write a few words about the trip.");
    setBusy(true);
    setMessage("");
    try {
      await authedFetch(`/events/${eventId}/reviews`, { method: "POST", body: { rating, body: text.trim() } });
      setText("");
      setMessage("Thanks for your review!");
      await load();
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const setHidden = async (id: string, hidden: boolean) => {
    setBusy(true);
    try {
      await authedFetch(`/admin/reviews/${id}`, { method: "PATCH", body: { hidden } });
      await load();
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!data) return null;
  if (!completed && data.reviews.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-semibold text-[#1E2939]">Reviews</h2>
        {data.average !== null && (
          <span className="flex items-center gap-2 text-sm text-[#364153]">
            <Stars value={data.average} /> {data.average.toFixed(1)} · {data.count} review{data.count === 1 ? "" : "s"}
          </span>
        )}
      </div>

      {data.canReview && (
        <div className="space-y-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <p className="text-sm font-medium text-[#1E2939]">How was the trip?</p>
          <div className="flex gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n === 1 ? "" : "s"}`}
                onClick={() => setRating(n)}
                className="cursor-pointer"
              >
                <Star className={cn("h-7 w-7", n <= rating ? "fill-amber-400 text-amber-400" : "text-gray-300")} />
              </button>
            ))}
          </div>
          <Textarea
            rows={3}
            maxLength={2000}
            placeholder="What did you enjoy? Anything others should know?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-[#6A7282]">Reviews are public and cannot be edited later.</p>
            <Button size="sm" disabled={busy} onClick={submit} className="bg-[#3A5B22] hover:bg-[#2F4A1B]">
              {busy ? "Posting..." : "Post review"}
            </Button>
          </div>
        </div>
      )}

      {data.reviews.length === 0 ? (
        <p className="text-sm text-[#6A7282]">No reviews yet.</p>
      ) : (
        <ul className="space-y-3">
          {data.reviews.map((review) => (
            <li key={review.id} className={cn("rounded-2xl border border-[#E5E7EB] bg-white p-4", review.isHidden && "opacity-60")}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <Stars value={review.rating} />
                  <span className="text-sm font-medium text-[#1E2939]">{review.author.fullName}</span>
                  {review.id === data.myReviewId && <span className="text-xs text-[#6A7282]">(you)</span>}
                  {review.isHidden && <span className="rounded-full bg-gray-100 px-2 text-xs text-gray-600">hidden</span>}
                </span>
                <span className="flex items-center gap-3 text-xs text-[#6A7282]">
                  {formatShortDate(review.createdAt)}
                  {review.isHidden !== undefined && (
                    <button
                      type="button"
                      disabled={busy}
                      className="cursor-pointer text-red-600 hover:underline"
                      onClick={() => void setHidden(review.id, !review.isHidden)}
                    >
                      {review.isHidden ? "Show" : "Hide"}
                    </button>
                  )}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-line text-sm text-[#364153]">{review.body}</p>
            </li>
          ))}
        </ul>
      )}
      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </section>
  );
}
