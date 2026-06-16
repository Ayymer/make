"use client";

import { useState } from "react";
import { fr } from "@/lib/content/fr";
import { getDesignById, getWorkshopById, getSlotsForWorkshop } from "@/lib/data";
import { createBooking } from "@/lib/store/booking";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { cn } from "@/lib/utils";

interface BookingStepperProps {
  designId: string;
  workshopId: string;
}

export function BookingStepper({ designId, workshopId }: BookingStepperProps) {
  const design = getDesignById(designId);
  const workshop = getWorkshopById(workshopId);
  const slots = getSlotsForWorkshop(workshopId);
  const [step, setStep] = useState(0);
  const [selectedSlotId, setSelectedSlotId] = useState(slots[0]?.id ?? "");
  const [done, setDone] = useState(false);

  if (!design || !workshop) {
    return <p>Design ou atelier introuvable.</p>;
  }

  const selectedSlot = slots.find((s) => s.id === selectedSlotId);

  const steps = [fr.booking.step1, fr.booking.step2, fr.booking.step3];

  function handleConfirm() {
    if (!selectedSlot) return;
    createBooking(designId, workshopId, selectedSlot.date, selectedSlot.time);
    setDone(true);
  }

  if (done) {
    return (
      <div className="max-w-[640px] mx-auto py-16 flex flex-col gap-8">
        <h1 className="text-h3">{fr.booking.successTitle}</h1>
        <p className="text-medium">{fr.booking.successMessage}</p>
        <Button variant="primary" href="/account">{fr.booking.goToAccount}</Button>
      </div>
    );
  }

  return (
    <div className="max-w-[800px] mx-auto py-16 px-6 flex flex-col gap-12">
      <h1 className="text-h3">{fr.booking.title}</h1>

      <div className="flex gap-8">
        {steps.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            className={cn(
              "text-medium border-0 bg-transparent cursor-pointer pb-1 border-b-2",
              step === i
                ? "border-bistre text-neutral-darkest"
                : "border-transparent text-neutral-light"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <Divider className="border-bistre" />

      {step === 0 && (
        <div className="flex flex-col gap-6">
          <p className="text-h5">{fr.booking.summary}</p>
          <div className="grid grid-cols-2 gap-8 text-medium">
            <div>
              <p className="text-tiny text-neutral-light mb-1">{fr.booking.design}</p>
              <p>{design.name}</p>
            </div>
            <div>
              <p className="text-tiny text-neutral-light mb-1">{fr.booking.workshop}</p>
              <p>{workshop.name}</p>
              <p className="text-tiny text-neutral-light mt-1">{workshop.address}</p>
            </div>
          </div>
          <Button variant="primary" onClick={() => setStep(1)}>
            {fr.booking.next}
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-6">
          <p className="text-h5">{fr.booking.selectSlot}</p>
          <div className="flex flex-col gap-2">
            {slots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSelectedSlotId(slot.id)}
                className={cn(
                  "text-left px-4 py-3 border rounded-[2px] cursor-pointer bg-transparent",
                  selectedSlotId === slot.id
                    ? "border-bistre bg-[var(--opacity-neutral-5)]"
                    : "border-[var(--opacity-neutral-15)]"
                )}
              >
                <span className="text-medium">
                  {new Date(slot.date).toLocaleDateString("fr-FR", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </span>
                <span className="text-medium ml-4">{slot.time}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => setStep(0)}>
              {fr.booking.back}
            </Button>
            <Button variant="primary" onClick={() => setStep(2)}>
              {fr.booking.next}
            </Button>
          </div>
        </div>
      )}

      {step === 2 && selectedSlot && (
        <div className="flex flex-col gap-6">
          <p className="text-h5">{fr.booking.confirm}</p>
          <div className="text-medium flex flex-col gap-2">
            <p><strong>{design.name}</strong> — {workshop.name}</p>
            <p>
              {new Date(selectedSlot.date).toLocaleDateString("fr-FR")} à{" "}
              {selectedSlot.time}
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => setStep(1)}>
              {fr.booking.back}
            </Button>
            <Button variant="primary" onClick={handleConfirm}>
              {fr.booking.confirm}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
