"use client";

import { useState } from "react";
import { fr } from "@/lib/content/fr";
import { cn } from "@/lib/utils";

type Tab = "description" | "specifications" | "materials" | "machines";

interface ProductTabsProps {
  description: string;
  materials: string;
  machines: string;
  machinesOptional?: string;
  dimensions: string;
  estimatedTime: string;
  filesIncluded: string;
}

function splitList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-1 list-none m-0 p-0">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-bistre-light shrink-0">·</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductDifficultyBadge({ difficulty }: { difficulty: string }) {
  return (
    <p className="text-tiny text-bistre-light">
      {fr.product.difficultyLabel} · {difficulty}
    </p>
  );
}

export function ProductTabs({
  description,
  materials,
  machines,
  machinesOptional,
  dimensions,
  estimatedTime,
  filesIncluded,
}: ProductTabsProps) {
  const [tab, setTab] = useState<Tab>("description");

  const tabs: { key: Tab; label: string }[] = [
    { key: "description", label: fr.product.description },
    { key: "specifications", label: fr.product.specifications },
    { key: "materials", label: fr.product.materials },
    { key: "machines", label: fr.product.machines },
  ];

  const materialsList = splitList(materials);
  const machinesList = splitList(machines);

  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 items-start w-full">
      <div className="flex flex-row sm:flex-col gap-4 sm:gap-2 items-start shrink-0 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
        {tabs.map((t) => {
          const isActive = tab === t.key;

          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "flex items-center gap-2 bg-transparent border-0 cursor-pointer p-0 text-left uppercase tracking-wide text-tiny transition-colors duration-200",
                isActive
                  ? "text-neutral-darkest"
                  : "text-neutral-light hover:text-neutral-darkest"
              )}
            >
              <span
                className={cn(
                  "size-1.5 shrink-0 rounded-full transition-colors duration-200",
                  isActive ? "bg-bistre" : "bg-transparent"
                )}
                aria-hidden
              />
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        key={tab}
        className="text-medium text-neutral-darkest max-w-full lg:max-w-[480px] leading-normal animate-fade-in flex-1 min-w-0"
      >
        {tab === "description" && <p>{description}</p>}

        {tab === "specifications" && (
          <dl className="flex flex-col gap-3 m-0">
            <div className="flex flex-col gap-1">
              <dt className="text-tiny text-bistre-light uppercase tracking-wide">
                {fr.product.dimensionsLabel}
              </dt>
              <dd className="m-0">{dimensions}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-tiny text-bistre-light uppercase tracking-wide">
                {fr.product.estimatedTimeLabel}
              </dt>
              <dd className="m-0">{estimatedTime}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-tiny text-bistre-light uppercase tracking-wide">
                {fr.product.filesIncludedLabel}
              </dt>
              <dd className="m-0">{filesIncluded}</dd>
            </div>
          </dl>
        )}

        {tab === "materials" && <BulletList items={materialsList} />}

        {tab === "machines" && (
          <div className="flex flex-col gap-3">
            <BulletList items={machinesList} />
            {machinesOptional && (
              <p className="text-tiny text-bistre-light">
                {fr.product.machinesOptionalLabel} : {machinesOptional}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
