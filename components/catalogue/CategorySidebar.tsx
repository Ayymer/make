"use client";

import { mainCategories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";

interface CategorySidebarProps {
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
}

export function CategorySidebar({
  selectedCategory,
  onCategoryChange,
}: CategorySidebarProps) {
  return (
    <aside className="w-full lg:w-[300px] shrink-0 flex flex-col gap-1">
      {mainCategories.map((cat) => (
        <button
          key={cat.value}
          type="button"
          onClick={() => onCategoryChange(cat.value)}
          className={cn(
            "text-large text-left bg-transparent border-0 cursor-pointer p-0 hover:opacity-70",
            selectedCategory === cat.value
              ? "text-neutral-darkest"
              : "text-neutral-light"
          )}
        >
          {cat.label}
        </button>
      ))}
    </aside>
  );
}
