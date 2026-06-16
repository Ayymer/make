"use client";

import Link from "next/link";
import { useState } from "react";
import type { Workshop } from "@/lib/types";
import { fr } from "@/lib/content/fr";
import { Input } from "@/components/ui/Input";
import { Radio } from "@/components/ui/Radio";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";

interface WorkshopPickerProps {
  workshops: Workshop[];
  designId: string;
  selectedWorkshopId?: string;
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
      <Divider className="border-bistre" />
      <p className="text-h5">{fr.product.selectWorkshop}</p>
      <Input
        placeholder={fr.product.cityPlaceholder}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <div className="flex flex-col w-full">
        {filtered.map((workshop, i) => (
          <div
            key={workshop.id}
            className="border-b border-bistre py-6 first:border-t"
          >
            <div className="flex justify-between gap-6">
              <div className="flex-1 flex flex-col gap-6">
                <Radio
                  checked={selectedId === workshop.id}
                  onChange={() => setSelectedId(workshop.id)}
                  label={workshop.name}
                  description={
                    i === 0 && selectedId === workshop.id
                      ? workshop.description.slice(0, 120) + "…"
                      : undefined
                  }
                />
              </div>
              <Link
                href={`/workshops/${workshop.id}?design=${designId}`}
                className="text-tagline text-neutral-darkest no-underline self-end hover:opacity-70"
              >
                {fr.product.learnMore}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 items-end">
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
        <p className="text-tiny text-neutral-light max-w-full">
          {fr.product.bookNote}
        </p>
      </div>
    </div>
  );
}
