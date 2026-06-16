"use client";

import { useState } from "react";
import { fr } from "@/lib/content/fr";
import { cn } from "@/lib/utils";

type Tab = "description" | "materials" | "machines";

interface ProductTabsProps {
  description: string;
  materials: string;
  machines: string;
}

export function ProductTabs({
  description,
  materials,
  machines,
}: ProductTabsProps) {
  const [tab, setTab] = useState<Tab>("description");

  const tabs: { key: Tab; label: string; content: string }[] = [
    { key: "description", label: fr.product.description, content: description },
    { key: "materials", label: fr.product.materials, content: materials },
    { key: "machines", label: fr.product.machines, content: machines },
  ];

  return (
    <div className="flex gap-12 items-start w-full">
      <div className="flex flex-col gap-2 items-end shrink-0">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "text-tiny text-right bg-transparent border-0 cursor-pointer uppercase tracking-wide",
              tab === t.key ? "text-[#666]" : "text-[#ccc]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="text-tiny text-[#444] max-w-[333px] leading-normal">
        {tabs.find((t) => t.key === tab)?.content}
      </p>
    </div>
  );
}
