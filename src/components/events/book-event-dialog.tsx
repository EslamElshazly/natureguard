"use client";
// Booking popup: completes the profile if needed, then books a seat through the API.
// Paid events continue to checkout; free events are confirmed immediately.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { errorMessage, formatTry, type ApiParticipation, type ApiPayment, type ApiProfile } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/types/event";

type BookingForm = {
  phone: string;
  birthDate: string;
  transport: "none" | "car" | "seat";
};

export function BookEventDialog({ event }: { event: EventItem }) {
  const router = useRouter();
  const [profile, setProfile] = useState<ApiProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const camping = event.type === "Camping";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingForm>({ defaultValues: { phone: "", birthDate: "", transport: "none" } });

  const onOpenChange = async (open: boolean) => {
    if (!open || profile) return;
    setLoadingProfile(true);
    setError("");
    try {
      const { data } = await authedFetch<ApiProfile>("/profiles/me");
      setProfile(data);
      reset({ phone: data.phone ?? "", birthDate: data.birthDate ?? "", transport: "none" });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoadingProfile(false);
    }
  };

  const onSubmit = async (values: BookingForm) => {
    setError("");
    try {
      const changes: Record<string, string> = {};
      if (values.phone.replace(/[\s()-]/g, "") !== (profile?.phone ?? "")) changes.phone = values.phone;
      if (values.birthDate !== (profile?.birthDate ?? "")) changes.birthDate = values.birthDate;
      if (Object.keys(changes).length) {
        const { data } = await authedFetch<ApiProfile>("/profiles/me", { method: "PATCH", body: changes });
        setProfile(data);
      }

      const { data: booking } = await authedFetch<ApiParticipation>(`/events/${event.id}/join`, {
        method: "POST",
        body: camping ? { hasCar: values.transport === "car", needsSeat: values.transport === "seat" } : {},
      });

      if (booking.status === "pending_payment") {
        const { data } = await authedFetch<{ payment: ApiPayment }>(`/participations/${booking.id}/checkout`, { method: "POST" });
        router.push(new URL(data.payment.checkoutUrl!).pathname);
        return;
      }
      setDone(true);
      router.refresh();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger className={cn(buttonVariants(), "w-full bg-[#8B5E3C] hover:bg-[#724C30]")}>
        Book this event
      </DialogTrigger>

      <DialogContent>
        <DialogTitle className="text-[#1E2939]">Book {event.title}</DialogTitle>
        <DialogDescription className="mt-1 text-[#6A7282]">
          {event.feeKurus > 0
            ? `This event costs ${formatTry(event.feeKurus)}. Your seat is held for 30 minutes while you pay.`
            : "This event is free. Your seat is confirmed as soon as you book."}
        </DialogDescription>

        {done ? (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-[#364153]">You are booked for {event.title}. See you there!</p>
            <DialogClose className={cn(buttonVariants(), "w-full bg-[#3F7D4E] hover:bg-[#2F6140]")}>Close</DialogClose>
          </div>
        ) : loadingProfile ? (
          <p className="mt-6 text-sm text-[#6A7282]">Loading your details...</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <p className="text-sm text-[#364153]">
              Booking as <span className="font-medium">{profile?.fullName || profile?.email}</span>
            </p>

            <Field data-invalid={!!errors.phone}>
              <FieldLabel htmlFor="phone" className="text-sm">
                Phone number
              </FieldLabel>
              <Input
                id="phone"
                type="tel"
                placeholder="+90 5xx xxx xx xx"
                aria-invalid={!!errors.phone}
                className="h-9 rounded-[10px] border-[#D9D9D9] placeholder:text-[#D9D9D9]"
                {...register("phone", {
                  required: "Phone number is required",
                  validate: (value) => /^\+?[0-9]{10,15}$/.test(value.replace(/[\s()-]/g, "")) || "Enter a valid phone number",
                })}
              />
              {errors.phone && <FieldError errors={[errors.phone]} />}
            </Field>

            <Field data-invalid={!!errors.birthDate}>
              <FieldLabel htmlFor="birthDate" className="text-sm">
                Birth date
              </FieldLabel>
              <Input
                id="birthDate"
                type="date"
                aria-invalid={!!errors.birthDate}
                className="h-9 rounded-[10px] border-[#D9D9D9]"
                {...register("birthDate", { required: "Birth date is required" })}
              />
              {errors.birthDate && <FieldError errors={[errors.birthDate]} />}
              <p className="text-xs text-[#6A7282]">You must be at least 18 to join events.</p>
            </Field>

            {camping && (
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#1E2939]">Getting there</legend>
                {[
                  { value: "none", label: "I will arrange my own transport" },
                  { value: "car", label: "I have a car and can offer seats" },
                  { value: "seat", label: "I need a seat in someone's car" },
                ].map((option) => (
                  <label key={option.value} className="flex items-center gap-2 text-sm text-[#364153]">
                    <input type="radio" value={option.value} className="h-4 w-4 accent-[#3A5B22]" {...register("transport")} />
                    {option.label}
                  </label>
                ))}
              </fieldset>
            )}

            {event.tools.length > 0 && (
              <p className="text-sm text-[#6A7282]">Please bring: {event.tools.join(", ")}.</p>
            )}

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            <Button type="submit" disabled={isSubmitting || !profile} className="w-full bg-[#8B5E3C] hover:bg-[#724C30]">
              {isSubmitting ? "Booking..." : event.feeKurus > 0 ? "Continue to payment" : "Confirm booking"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
