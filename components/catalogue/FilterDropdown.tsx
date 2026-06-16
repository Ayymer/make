"use client";

import { useState } from "react";
import { fr } from "@/lib/content/fr";
import { cn } from "@/lib/utils";

interface FilterDropdownProps {
  title: string;
}

export function FilterDropdown({ title }: FilterDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="border-t border-bistre pt-1.5 flex items-start justify-between w-full">
        <h1 className="text-h3">{title}</h1>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-large text-bistre bg-transparent border-0 cursor-pointer p-0 shrink-0 hover:opacity-70"
          aria-expanded={open}
        >
          + {fr.catalogue.filters}
        </button>
      </div>

      {open && (
        <div className="flex gap-6 w-full">
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            <p className="text-large text-bistre-light">{fr.catalogue.filterMaterials}</p>
            <div className="flex flex-col gap-1">
              {fr.catalogue.materialOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "text-large text-bistre bg-transparent border-0 cursor-pointer p-0 text-left hover:opacity-70"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-6">
            <p className="text-large text-bistre-light">{fr.catalogue.filterDifficulty}</p>
            <div className="flex flex-col gap-1">
              {fr.catalogue.difficultyOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "text-large text-bistre bg-transparent border-0 cursor-pointer p-0 text-left hover:opacity-70"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
