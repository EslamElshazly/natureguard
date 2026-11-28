"use client";
// Organizer tools for a camping event: seat people in cars and manage meal options.
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { errorMessage, formatTry, type ApiMeals, type ApiTransport } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";

type Props = { eventId: string; editable: boolean };

export function OrganizerLogistics({ eventId, editable }: Props) {
  const router = useRouter();
  const [transport, setTransport] = useState<ApiTransport | null>(null);
  const [meals, setMeals] = useState<ApiMeals | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [t, m] = await Promise.all([
        authedFetch<ApiTransport>(`/events/${eventId}/transport`),
        authedFetch<ApiMeals>(`/events/${eventId}/meals`),
      ]);
      setTransport(t.data);
      setMeals(m.data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  }, [eventId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const run = async (work: () => Promise<unknown>, done?: string): Promise<boolean> => {
    setBusy(true);
    setMessage("");
    try {
      await work();
      await load();
      router.refresh();
      if (done) setMessage(done);
      return true;
    } catch (err) {
      setMessage(errorMessage(err));
      return false;
    } finally {
      setBusy(false);
    }
  };

  if (error) return <p role="alert" className="text-sm text-red-600">{error}</p>;
  if (!transport || !meals) return <p className="text-sm text-[#6A7282]">Loading transport and meals...</p>;

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#1E2939]">Transport</h2>
        {transport.cars.length === 0 && (
          <p className="text-sm text-[#6A7282]">No cars yet. Participants with a car can offer it from the event page.</p>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {transport.cars.map((car) => {
            const free = car.seats - car.taken;
            return (
              <div key={car.id} className="space-y-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#1E2939]">{car.driver.fullName}</p>
                    <p className="text-xs text-[#6A7282]">
                      {car.driver.phone ?? "no phone"} · {[car.vehicleDescription, car.plate].filter(Boolean).join(" · ") || "no vehicle details"}
                    </p>
                    {car.notes && <p className="text-xs text-[#6A7282]">{car.notes}</p>}
                  </div>
                  <span className="rounded-full bg-[#F6F7F4] px-2.5 py-0.5 text-xs font-semibold text-[#364153]">
                    {car.taken}/{car.seats}
                  </span>
                </div>
                <ul className="space-y-1 text-sm">
                  {car.passengers.map((p) => (
                    <li key={p.assignmentId} className="flex items-center justify-between gap-2">
                      <span>
                        {p.fullName} <span className="text-xs text-[#6A7282]">{p.phone}</span>
                      </span>
                      {editable && (
                        <button
                          type="button"
                          disabled={busy}
                          className="cursor-pointer text-xs text-red-600 hover:underline"
                          onClick={() => run(() => authedFetch(`/assignments/${p.assignmentId}`, { method: "DELETE" }))}
                        >
                          Remove
                        </button>
                      )}
                    </li>
                  ))}
                  {car.passengers.length === 0 && <li className="text-[#6A7282]">Empty</li>}
                </ul>
                {editable && free > 0 && transport.unassigned.length > 0 && (
                  <select
                    aria-label={`Add a passenger to ${car.driver.fullName}'s car`}
                    disabled={busy}
                    defaultValue=""
                    className="h-9 w-full rounded-[10px] border border-[#D9D9D9] bg-white px-3 text-sm"
                    onChange={(e) => {
                      const participationId = e.target.value;
                      e.target.value = "";
                      if (participationId) {
                        void run(() => authedFetch(`/cars/${car.id}/assignments`, { method: "POST", body: { participationId } }));
                      }
                    }}
                  >
                    <option value="">Add a passenger ({free} seat{free === 1 ? "" : "s"} free)...</option>
                    {transport.unassigned.map((p) => (
                      <option key={p.participationId} value={p.participationId}>
                        {p.fullName}
                      </option>
                    ))}
                  </select>
                )}
                {editable && (
                  <button
                    type="button"
                    disabled={busy}
                    className="cursor-pointer text-xs text-red-600 hover:underline"
                    onClick={() => run(() => authedFetch(`/cars/${car.id}`, { method: "DELETE" }), "Car removed. Its passengers need a seat again.")}
                  >
                    Remove this car
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <div className="rounded-xl bg-amber-50 p-4 text-sm text-[#8B5E3C]">
          <p className="font-medium">Waiting for a seat ({transport.unassigned.length})</p>
          {transport.unassigned.length === 0 ? (
            <p>Nobody is waiting.</p>
          ) : (
            <ul className="mt-1 list-disc pl-5">
              {transport.unassigned.map((p) => (
                <li key={p.participationId}>
                  {p.fullName} <span className="text-xs">{p.phone}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#1E2939]">Meals</h2>
        {meals.meals.length === 0 && <p className="text-sm text-[#6A7282]">No meal options yet.</p>}
        <ul className="space-y-2">
          {meals.meals.map((meal) => (
            <li key={meal.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm">
              <div>
                <p className="font-medium text-[#1E2939]">
                  {meal.name} {!meal.isActive && <span className="text-xs font-normal text-[#6A7282]">(removed)</span>}
                </p>
                <p className="text-xs text-[#6A7282]">
                  {meal.estimatedCostKurus !== null ? `~${formatTry(meal.estimatedCostKurus)} per person · ` : ""}
                  {meal.selectionCount ?? 0} chosen
                </p>
              </div>
              {editable && meal.isActive && (
                <button
                  type="button"
                  disabled={busy}
                  className="cursor-pointer text-xs text-red-600 hover:underline"
                  onClick={() => run(() => authedFetch(`/meals/${meal.id}`, { method: "DELETE" }))}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
        {editable && <AddMealForm onAdd={(body) => run(() => authedFetch(`/events/${eventId}/meals`, { method: "POST", body }), "Meal added.")} />}
      </section>

      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </div>
  );
}

type MealForm = { name: string; description: string; costTry: string };

function AddMealForm({ onAdd }: { onAdd: (body: object) => Promise<boolean> }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MealForm>({ defaultValues: { name: "", description: "", costTry: "" } });

  // Clear the form right away so typing the next meal cannot race the reset;
  // put the values back if saving fails.
  const submit = async (values: MealForm) => {
    reset();
    const ok = await onAdd({
      name: values.name.trim(),
      description: values.description.trim(),
      estimatedCostKurus: values.costTry.trim() === "" ? null : Math.round(Number(values.costTry) * 100),
    });
    if (!ok) reset(values);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 rounded-xl bg-[#F6F7F4] p-4 md:grid-cols-[1fr_1fr_140px_auto] md:items-end">
      <Field data-invalid={!!errors.name}>
        <FieldLabel htmlFor="mealName">Meal</FieldLabel>
        <Input id="mealName" className="h-9 bg-white" placeholder="Campfire dinner" {...register("name", { required: "Name is required", minLength: { value: 2, message: "Too short" } })} />
        {errors.name && <FieldError errors={[errors.name]} />}
      </Field>
      <Field>
        <FieldLabel htmlFor="mealDescription">Details</FieldLabel>
        <Input id="mealDescription" className="h-9 bg-white" placeholder="Grilled vegetables, bread" {...register("description")} />
      </Field>
      <Field>
        <FieldLabel htmlFor="mealCost">Cost per person (TRY)</FieldLabel>
        <Input id="mealCost" type="number" min={0} step="0.01" className="h-9 bg-white" {...register("costTry")} />
      </Field>
      <Button type="submit" size="sm" disabled={isSubmitting} className="bg-[#3A5B22] hover:bg-[#2F4A1B]">
        Add meal
      </Button>
    </form>
  );
}
