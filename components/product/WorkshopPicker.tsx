"use client";

import { useState } from "react";
import type { Workshop } from "@/lib/types";
import { fr } from "@/lib/content/fr";
import {
  formatSessionPrice,
  getSlotCountForWorkshop,
} from "@/lib/data";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface WorkshopPickerProps {
  workshops: Workshop[];
  designId: string;
  selectedWorkshopId?: string;
}

function truncateAddress(address: string, max = 42): string {
  if (address.length <= max) return address;
  return `${address.slice(0, max).trim()}…`;
}

export function WorkshopPicker({
  workshops,
  designId,
  selectedWorkshopId: initialId,
}: WorkshopPickerProps) {
  const [city, setCity] = useState("");
  const [selectedId, setSelectedId] = useState(initialId ?? workshops[0]?.id);

  const filtered = workshops.filter(
    (w) =>
      !city.trim() ||
      w.city.toLowerCase().includes(city.toLowerCase()) ||
      w.address.toLowerCase().includes(city.toLowerCase())
  );

  const selected = workshops.find((w) => w.id === selectedId);

  return (
    <div className="flex flex-col gap-6 w-full">
      <p className="text-h5">{fr.product.selectWorkshop}</p>
      <Input
        placeholder={fr.product.cityPlaceholder}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <div className="flex flex-col w-full">
        {filtered.map((workshop) => {
          const isSelected = selectedId === workshop.id;
          const slotCount = getSlotCountForWorkshop(workshop.id);
          const hasSlots = slotCount > 0;

          return (
            <div
              key={workshop.id}
              className={cn(
                "border-b border-bistre py-6 first:border-t transition-colors duration-200",
                isSelected && "bg-[var(--opacity-neutral-5)]"
              )}
            >
              <div
                className={cn(isSelected && "px-4 sm:px-6")}
              >
              <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-6 items-start">
                <button
                  type="button"
                  onClick={() => setSelectedId(workshop.id)}
                  className="flex gap-3 items-start flex-1 min-w-0 text-left bg-transparent border-0 cursor-pointer p-0 group"
                >
                  <span
                    className={cn(
                      "mt-1 shrink-0 size-[18px] rounded-full border border-[var(--opacity-neutral-15)] bg-[var(--opacity-neutral-5)] flex items-center justify-center transition-all duration-200",
                      isSelected && "border-bistre bg-bistre",
                      !isSelected && "group-hover:border-bistre/40"
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full bg-celeste-lighter transition-transform duration-200",
                        isSelected ? "scale-100" : "scale-0"
                      )}
                    />
                  </span>

                  <span className="flex flex-col gap-2 min-w-0 flex-1">
                    <span className="text-large text-neutral-darkest">
                      {workshop.name}
                    </span>

                    <span className="text-tiny text-bistre-light">
                      {workshop.city} · {truncateAddress(workshop.address)}
                    </span>

                    <span className="text-tiny text-neutral-darkest">
                      {fr.product.sessionPriceLabel} ·{" "}
                      {formatSessionPrice(workshop.sessionPrice)}
                    </span>

                    {isSelected && (
                      <>
                        <span className="text-medium text-neutral-darkest pt-1">
                          {workshop.description}
                        </span>
                        <span
                          className={cn(
                            "flex items-center gap-1.5 text-tiny",
                            hasSlots ? "text-bistre" : "text-bistre-light"
                          )}
                        >
                          <span
                            className={cn(
                              "size-1.5 rounded-full shrink-0",
                              hasSlots ? "bg-bistre" : "bg-neutral-light"
                            )}
                            aria-hidden
                          />
                          {hasSlots
                            ? fr.product.slotsAvailable
                            : fr.product.contactWorkshop}
                        </span>
                      </>
                    )}
                  </span>
                </button>

                <Button
                  variant="link"
                  href={`/workshops/${workshop.id}?design=${designId}`}
                  className="text-tagline text-neutral-darkest shrink-0 self-start sm:self-start mt-2 sm:mt-0"
                >
                  {fr.product.learnMore}
                </Button>
              </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 items-end pt-6">
        {selected && (
          <div className="w-full flex justify-between text-tiny text-bistre-light">
            <span>{fr.product.tarif}</span>
            <span className="text-neutral-darkest">
              {formatSessionPrice(selected.sessionPrice)}
            </span>
          </div>
        )}
        <Button
          variant="primary"
          className="w-full text-center"
          href={
            selected
              ? `/booking?design=${designId}&workshop=${selected.id}`
              : undefined
          }
        >
          {fr.product.bookSession}
        </Button>
        <p className="text-tiny text-bistre-light max-w-full text-right">
          {fr.product.tarifNote}
        </p>
      </div>
    </div>
  );
}
