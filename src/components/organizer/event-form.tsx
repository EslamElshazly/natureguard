"use client";
// Create or edit an event. Times are entered in Istanbul time and money in TRY;
// the form converts them to UTC instants and kuruş for the API.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, errorMessage, type ApiEvent } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { isoToIstanbulInput, istanbulInputToIso } from "@/lib/events";
import { cn } from "@/lib/utils";

type FormValues = {
  type: "hiking" | "camping";
  title: string;
  description: string;
  location: string;
  meetingPoint: string;
  distanceFromCenter: string;
  difficulty: "easy" | "moderate" | "hard";
  startsAt: string;
  endsAt: string;
  capacity: number;
  feeTry: number;
  sharedCostTry: string;
  whatsappLink: string;
  coverImageUrl: string;
  tools: string;
};

const LIMIT = { hiking: 30, camping: 10 } as const;

function toFormValues(event?: ApiEvent): FormValues {
  return {
    type: event?.type ?? "hiking",
    title: event?.title ?? "",
    description: event?.description ?? "",
    location: event?.location ?? "",
    meetingPoint: event?.meetingPoint ?? "",
    distanceFromCenter: event?.distanceFromCenter ?? "",
    difficulty: event?.difficulty ?? "easy",
    startsAt: event ? isoToIstanbulInput(event.startsAt) : "",
    endsAt: event ? isoToIstanbulInput(event.endsAt) : "",
    capacity: event?.capacity ?? 15,
    feeTry: event ? event.feeKurus / 100 : 0,
    sharedCostTry: event?.estimatedSharedCost ? String(event.estimatedSharedCost.totalKurus / 100) : "",
    whatsappLink: event?.whatsappLink ?? "",
    coverImageUrl: event?.coverImageUrl ?? "",
    tools: event?.tools.join("\n") ?? "",
  };
}

const nullIfEmpty = (value: string) => (value.trim() === "" ? null : value.trim());

export function EventForm({ event }: { event?: ApiEvent }) {
  const router = useRouter();
  const editing = !!event;
  const lockedType = event?.status === "published";
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: toFormValues(event) });
  const type = useWatch({ control, name: "type" });
  const startsAt = useWatch({ control, name: "startsAt" });

  const onSubmit = async (values: FormValues) => {
    setError("");
    const body = {
      ...(!lockedType && { type: values.type }),
      title: values.title.trim(),
      description: values.description.trim(),
      location: values.location.trim(),
      meetingPoint: values.meetingPoint.trim(),
      distanceFromCenter: nullIfEmpty(values.distanceFromCenter),
      difficulty: values.difficulty,
      startsAt: istanbulInputToIso(values.startsAt),
      endsAt: istanbulInputToIso(values.endsAt),
      capacity: Number(values.capacity),
      feeKurus: Math.round(Number(values.feeTry) * 100),
      estimatedSharedCostKurus:
        values.type === "camping" && values.sharedCostTry.trim() !== "" ? Math.round(Number(values.sharedCostTry) * 100) : null,
      whatsappLink: nullIfEmpty(values.whatsappLink),
      coverImageUrl: nullIfEmpty(values.coverImageUrl),
      tools: values.tools
        .split(/[\n,]/)
        .map((tool) => tool.trim())
        .filter(Boolean),
    };
    try {
      const { data } = editing
        ? await authedFetch<ApiEvent>(`/events/${event.id}`, { method: "PATCH", body })
        : await authedFetch<ApiEvent>("/events", { method: "POST", body });
      router.push(`/organizer/events/${data.id}`);
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError && err.code === "VALIDATION_ERROR" && Array.isArray(err.details)) {
        setError((err.details as { path: string; message: string }[]).map((d) => `${d.path}: ${d.message}`).join(" · "));
      } else {
        setError(errorMessage(err));
      }
    }
  };

  const input = "h-9 rounded-[10px] border-[#D9D9D9]";
  const select = "h-9 w-full rounded-[10px] border border-[#D9D9D9] bg-white px-3 text-sm disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="type">Type</FieldLabel>
          <select id="type" className={select} disabled={lockedType} {...register("type")}>
            <option value="hiking">Hiking (up to 30 people)</option>
            <option value="camping">Camping (up to 10 people)</option>
          </select>
          {lockedType && <p className="text-xs text-[#6A7282]">The type cannot change after publishing.</p>}
        </Field>
        <Field>
          <FieldLabel htmlFor="difficulty">Difficulty</FieldLabel>
          <select id="difficulty" className={select} {...register("difficulty")}>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="hard">Hard</option>
          </select>
        </Field>
      </div>

      <Field data-invalid={!!errors.title}>
        <FieldLabel htmlFor="title">Title</FieldLabel>
        <Input id="title" className={input} {...register("title", { required: "Title is required", minLength: { value: 3, message: "At least 3 characters" } })} />
        {errors.title && <FieldError errors={[errors.title]} />}
      </Field>

      <Field>
        <FieldLabel htmlFor="description">Description</FieldLabel>
        <Textarea id="description" rows={6} placeholder="What will people do? Leave a blank line between paragraphs." {...register("description")} />
      </Field>

      <div className="grid gap-4 md:grid-cols-2">
        <Field data-invalid={!!errors.location}>
          <FieldLabel htmlFor="location">Location</FieldLabel>
          <Input id="location" className={input} placeholder="Belgrad Forest, Sarıyer" {...register("location", { required: "Location is required" })} />
          {errors.location && <FieldError errors={[errors.location]} />}
        </Field>
        <Field data-invalid={!!errors.meetingPoint}>
          <FieldLabel htmlFor="meetingPoint">Meeting point</FieldLabel>
          <Input id="meetingPoint" className={input} placeholder="Bahçeköy entrance" {...register("meetingPoint", { required: "Meeting point is required" })} />
          {errors.meetingPoint && <FieldError errors={[errors.meetingPoint]} />}
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field data-invalid={!!errors.startsAt}>
          <FieldLabel htmlFor="startsAt">Starts (Istanbul time)</FieldLabel>
          <Input id="startsAt" type="datetime-local" className={input} {...register("startsAt", { required: "Start time is required" })} />
          {errors.startsAt && <FieldError errors={[errors.startsAt]} />}
        </Field>
        <Field data-invalid={!!errors.endsAt}>
          <FieldLabel htmlFor="endsAt">Ends (Istanbul time)</FieldLabel>
          <Input
            id="endsAt"
            type="datetime-local"
            className={input}
            {...register("endsAt", {
              required: "End time is required",
              validate: (value) => !startsAt || value > startsAt || "Must be after the start",
            })}
          />
          {errors.endsAt && <FieldError errors={[errors.endsAt]} />}
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Field data-invalid={!!errors.capacity}>
          <FieldLabel htmlFor="capacity">Capacity</FieldLabel>
          <Input
            id="capacity"
            type="number"
            min={1}
            max={LIMIT[type]}
            className={input}
            {...register("capacity", {
              valueAsNumber: true,
              required: "Capacity is required",
              min: { value: 1, message: "At least 1" },
              max: { value: LIMIT[type], message: `${type} events allow at most ${LIMIT[type]}` },
            })}
          />
          {errors.capacity && <FieldError errors={[errors.capacity]} />}
        </Field>
        <Field data-invalid={!!errors.feeTry}>
          <FieldLabel htmlFor="feeTry">Fee (TRY, 0 = free)</FieldLabel>
          <Input
            id="feeTry"
            type="number"
            min={0}
            step="0.01"
            className={input}
            {...register("feeTry", { valueAsNumber: true, min: { value: 0, message: "Cannot be negative" } })}
          />
          {errors.feeTry && <FieldError errors={[errors.feeTry]} />}
        </Field>
        <Field>
          <FieldLabel htmlFor="distanceFromCenter">Distance from center</FieldLabel>
          <Input id="distanceFromCenter" className={input} placeholder="25 km (~40 min drive)" {...register("distanceFromCenter")} />
        </Field>
      </div>

      {type === "camping" && (
        <Field>
          <FieldLabel htmlFor="sharedCostTry">Estimated shared costs (TRY, optional)</FieldLabel>
          <Input id="sharedCostTry" type="number" min={0} step="0.01" className={input} placeholder="Fuel, campsite fees..." {...register("sharedCostTry")} />
          <p className="text-xs text-[#6A7282]">Shown to participants as an estimate, split across everyone booked.</p>
        </Field>
      )}

      <Field>
        <FieldLabel htmlFor="tools">Gear to bring (one per line)</FieldLabel>
        <Textarea id="tools" rows={3} placeholder={"Tent\nSleeping bag"} {...register("tools")} />
      </Field>

      <div className="grid gap-4 md:grid-cols-2">
        <Field data-invalid={!!errors.whatsappLink}>
          <FieldLabel htmlFor="whatsappLink">WhatsApp group link</FieldLabel>
          <Input
            id="whatsappLink"
            type="url"
            className={input}
            placeholder="https://chat.whatsapp.com/..."
            {...register("whatsappLink", { pattern: { value: /^https?:\/\/\S+$/, message: "Enter a full link" } })}
          />
          <p className="text-xs text-[#6A7282]">Only people with a booking can see it.</p>
          {errors.whatsappLink && <FieldError errors={[errors.whatsappLink]} />}
        </Field>
        <Field data-invalid={!!errors.coverImageUrl}>
          <FieldLabel htmlFor="coverImageUrl">Cover image URL (optional)</FieldLabel>
          <Input
            id="coverImageUrl"
            type="url"
            className={input}
            placeholder="https://..."
            {...register("coverImageUrl", { pattern: { value: /^https?:\/\/\S+$/, message: "Enter a full link" } })}
          />
          {errors.coverImageUrl && <FieldError errors={[errors.coverImageUrl]} />}
        </Field>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting} className="bg-[#3A5B22] hover:bg-[#2F4A1B]">
          {isSubmitting ? "Saving..." : editing ? "Save changes" : "Create draft"}
        </Button>
        <Link href={editing ? `/organizer/events/${event.id}` : "/organizer"} className={cn(buttonVariants({ variant: "outline" }))}>
          Cancel
        </Link>
      </div>
      {!editing && <p className="text-xs text-[#6A7282]">New events start as drafts. Publish them when you are ready.</p>}
    </form>
  );
}
