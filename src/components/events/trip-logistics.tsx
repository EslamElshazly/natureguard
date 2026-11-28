"use client";
// Camping logistics for a booked participant: getting there (drive, ride, or ask for a seat)
// and meal choices. Contact details only appear for the people sharing your car.
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { errorMessage, formatTry, type ApiCar, type ApiMeals, type ApiTransport } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";

type Props = { eventId: string; confirmed: boolean };

export function TripLogistics({ eventId, confirmed }: Props) {
  const router = useRouter();
  const [transport, setTransport] = useState<ApiTransport | null>(null);
  const [meals, setMeals] = useState<ApiMeals | null>(null);
  const [error, setError] = useState("");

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
    // Loading external data once on mount; the setState calls happen after the awaits.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const refresh = async () => {
    await load();
    router.refresh();
  };

  if (error) return <p role="alert" className="text-sm text-red-600">{error}</p>;
  if (!transport || !meals) return <p className="text-sm text-[#6A7282]">Loading trip details...</p>;

  return (
    <section className="space-y-6 rounded-2xl border border-[#E5E7EB] bg-[#FBFBF8] p-6">
      <h2 className="text-xl font-semibold text-[#1E2939]">Your trip</h2>
      <TransportPanel transport={transport} eventId={eventId} confirmed={confirmed} onChange={refresh} />
      <MealsPanel meals={meals} onChange={refresh} />
    </section>
  );
}

// ---------------- Transport ----------------

function TransportPanel({
  transport,
  eventId,
  confirmed,
  onChange,
}: {
  transport: ApiTransport;
  eventId: string;
  confirmed: boolean;
  onChange: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [offering, setOffering] = useState(false);
  const me = transport.me;
  const myCar = transport.cars.find((car) => car.driver.participationId === me?.participationId);
  const myRide = transport.cars.find((car) => car.passengers.some((p) => p.participationId === me?.participationId));

  const run = async (work: () => Promise<unknown>, done?: string) => {
    setBusy(true);
    setMessage("");
    try {
      await work();
      await onChange();
      if (done) setMessage(done);
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!me) return null;

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-[#1E2939]">Getting there</h3>

      {myCar ? (
        <CarCard car={myCar} title="You are driving" showPhones>
          <Button
            size="sm"
            variant="ghost"
            className="text-red-600"
            disabled={busy}
            onClick={() => run(() => authedFetch(`/cars/${myCar.id}`, { method: "DELETE" }), "Your car was withdrawn.")}
          >
            Withdraw my car
          </Button>
        </CarCard>
      ) : myRide ? (
        <CarCard car={myRide} title={`You ride with ${myRide.driver.fullName}`} showPhones>
          <Button
            size="sm"
            variant="ghost"
            className="text-red-600"
            disabled={busy}
            onClick={() => {
              const seat = myRide.passengers.find((p) => p.participationId === me.participationId)!;
              return run(() => authedFetch(`/assignments/${seat.assignmentId}`, { method: "DELETE" }), "You left the car.");
            }}
          >
            Leave this car
          </Button>
        </CarCard>
      ) : (
        <div className="space-y-3 rounded-xl bg-white p-4">
          {me.needsSeat ? (
            <p className="text-sm text-[#364153]">
              You asked for a seat. The organizer will put you in a car and the driver&apos;s details will appear here.
            </p>
          ) : (
            <p className="text-sm text-[#364153]">You are arranging your own transport.</p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() =>
                run(() =>
                  authedFetch(`/participations/${me.participationId}/transport`, { method: "PATCH", body: { needsSeat: !me.needsSeat } })
                )
              }
            >
              {me.needsSeat ? "I don't need a seat anymore" : "I need a seat"}
            </Button>
            {confirmed && !offering && (
              <Button size="sm" variant="outline" disabled={busy} onClick={() => setOffering(true)}>
                I can drive
              </Button>
            )}
          </div>
          {!confirmed && <p className="text-xs text-[#6A7282]">You can offer your car once your booking is confirmed.</p>}
          {offering && (
            <OfferCarForm
              onCancel={() => setOffering(false)}
              onSubmit={(values) =>
                run(async () => {
                  await authedFetch(`/events/${eventId}/cars`, { method: "POST", body: values });
                  setOffering(false);
                }, "Thanks! The organizer can now give people seats in your car.")
              }
            />
          )}
        </div>
      )}

      {transport.otherCars.length > 0 && (
        <p className="text-xs text-[#6A7282]">
          Other cars:{" "}
          {transport.otherCars.map((car) => `${car.driverName} (${car.free} of ${car.seats} seats free)`).join(", ")}
        </p>
      )}
      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </div>
  );
}

function CarCard({ car, title, showPhones, children }: { car: ApiCar; title: string; showPhones: boolean; children?: React.ReactNode }) {
  return (
    <div className="space-y-3 rounded-xl bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-medium text-[#1E2939]">{title}</p>
          <p className="text-sm text-[#6A7282]">
            {[car.vehicleDescription, car.plate].filter(Boolean).join(" · ") || "Vehicle details not added"} · {car.taken}/{car.seats} seats
            taken
          </p>
          {car.notes && <p className="text-sm text-[#6A7282]">{car.notes}</p>}
        </div>
        {children}
      </div>
      <ul className="space-y-1 text-sm text-[#364153]">
        <li>
          <span className="font-medium">Driver:</span> {car.driver.fullName}
          {showPhones && car.driver.phone && <a href={`tel:${car.driver.phone}`} className="ml-2 text-[#3F7D4E] underline">{car.driver.phone}</a>}
        </li>
        {car.passengers.map((p) => (
          <li key={p.assignmentId}>
            <span className="font-medium">Passenger:</span> {p.fullName}
            {showPhones && p.phone && <a href={`tel:${p.phone}`} className="ml-2 text-[#3F7D4E] underline">{p.phone}</a>}
          </li>
        ))}
        {car.passengers.length === 0 && <li className="text-[#6A7282]">No passengers yet.</li>}
      </ul>
    </div>
  );
}

type CarForm = { seats: number; vehicleDescription: string; plate: string; notes: string };

function OfferCarForm({ onSubmit, onCancel }: { onSubmit: (values: object) => Promise<void>; onCancel: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CarForm>({ defaultValues: { seats: 3, vehicleDescription: "", plate: "", notes: "" } });

  const submit = (values: CarForm) =>
    onSubmit({
      seats: Number(values.seats),
      vehicleDescription: values.vehicleDescription.trim() || null,
      plate: values.plate.trim() || null,
      notes: values.notes.trim() || null,
    });

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-3 border-t border-[#E5E7EB] pt-3 md:grid-cols-2">
      <Field data-invalid={!!errors.seats}>
        <FieldLabel htmlFor="seats">Free seats (not counting you)</FieldLabel>
        <Input
          id="seats"
          type="number"
          min={1}
          max={8}
          className="h-9"
          {...register("seats", { valueAsNumber: true, min: { value: 1, message: "At least 1" }, max: { value: 8, message: "At most 8" } })}
        />
        {errors.seats && <FieldError errors={[errors.seats]} />}
      </Field>
      <Field>
        <FieldLabel htmlFor="vehicleDescription">Car</FieldLabel>
        <Input id="vehicleDescription" className="h-9" placeholder="White Fiat Egea" {...register("vehicleDescription")} />
      </Field>
      <Field>
        <FieldLabel htmlFor="plate">Plate (optional)</FieldLabel>
        <Input id="plate" className="h-9" placeholder="34 ABC 123" {...register("plate")} />
      </Field>
      <Field>
        <FieldLabel htmlFor="notes">Notes (optional)</FieldLabel>
        <Input id="notes" className="h-9" placeholder="Leaving from Kadıköy at 13:00" {...register("notes")} />
      </Field>
      <p className="text-xs text-[#6A7282] md:col-span-2">Your phone number and car details are shared only with your passengers and the organizer.</p>
      <div className="flex gap-2 md:col-span-2">
        <Button type="submit" size="sm" disabled={isSubmitting} className="bg-[#3A5B22] hover:bg-[#2F4A1B]">
          Offer my car
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ---------------- Meals ----------------

function MealsPanel({ meals, onChange }: { meals: ApiMeals; onChange: () => Promise<void> }) {
  const selection = meals.mySelection;
  const [chosen, setChosen] = useState<Set<string>>(new Set(selection?.mealIds ?? []));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (!selection) return null;

  const toggle = (id: string) =>
    setChosen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const estimate = meals.meals.filter((meal) => chosen.has(meal.id)).reduce((sum, meal) => sum + (meal.estimatedCostKurus ?? 0), 0);
  const dirty = chosen.size !== selection.mealIds.length || selection.mealIds.some((id) => !chosen.has(id));

  const save = async () => {
    setBusy(true);
    setMessage("");
    try {
      await authedFetch(`/participations/${selection.participationId}/meals`, { method: "PUT", body: { mealIds: [...chosen] } });
      await onChange();
      setMessage("Meal choices saved.");
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-[#1E2939]">Meals</h3>
      {meals.meals.length === 0 ? (
        <p className="text-sm text-[#6A7282]">The organizer has not added meal options yet.</p>
      ) : (
        <>
          <ul className="space-y-2">
            {meals.meals.map((meal) => (
              <li key={meal.id}>
                <label className="flex items-start gap-3 rounded-xl bg-white p-3 text-sm">
                  <input type="checkbox" className="mt-1 h-4 w-4 accent-[#3A5B22]" checked={chosen.has(meal.id)} onChange={() => toggle(meal.id)} />
                  <span className="flex-1">
                    <span className="font-medium text-[#1E2939]">{meal.name}</span>
                    {meal.description && <span className="block text-[#6A7282]">{meal.description}</span>}
                  </span>
                  {meal.estimatedCostKurus !== null && <span className="text-[#8B5E3C]">~{formatTry(meal.estimatedCostKurus)}</span>}
                </label>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#364153]">
              Estimated food cost: <span className="font-semibold">{formatTry(estimate)}</span>{" "}
              <span className="text-xs text-[#6A7282]">(estimate, separate from the event fee)</span>
            </p>
            <Button size="sm" onClick={save} disabled={busy || !dirty} className="bg-[#3A5B22] hover:bg-[#2F4A1B]">
              {busy ? "Saving..." : "Save meals"}
            </Button>
          </div>
        </>
      )}
      {message && <p className="text-sm text-[#6A7282]">{message}</p>}
    </div>
  );
}
