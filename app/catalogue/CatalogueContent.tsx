"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { CategorySidebar } from "@/components/catalogue/CategorySidebar";
import { FilterDropdown } from "@/components/catalogue/FilterDropdown";
import { designs } from "@/lib/data";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";

export function CatalogueContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat");
  const subParam = searchParams.get("sub");

  const [category, setCategory] = useState(fr.catalogue.all);

  useEffect(() => {
    if (catParam) {
      setCategory(catParam);
    } else {
      setCategory(fr.catalogue.all);
    }
  }, [catParam]);

  const filtered = useMemo(() => {
    let list = designs;
    if (category !== fr.catalogue.all) {
      list = list.filter((d) => d.category === category);
    }
    if (subParam) {
      list = list.filter((d) => d.subcategory === subParam);
    }
    return list;
  }, [category, subParam]);

  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-12 w-full flex gap-3`}>
        <aside className="w-[300px] shrink-0 pt-8 flex flex-col gap-12">
          <div className="flex flex-col gap-1 border-t border-bistre pt-1.5">
            <Link
              href="/catalogue"
              className="text-large no-underline text-neutral-darkest hover:opacity-70"
            >
              {fr.nav.allProducts}
            </Link>
            <Link
              href="/catalogue"
              className="text-large text-neutral-light no-underline hover:opacity-70"
            >
              {fr.nav.newArrivals}
            </Link>
          </div>
          <CategorySidebar
            selectedCategory={category}
            onCategoryChange={setCategory}
          />
        </aside>

        <div className="flex-1 min-w-0 flex flex-col gap-12 pt-8">
          <FilterDropdown title={fr.catalogue.title} />

          <div className="grid grid-cols-4 gap-3 w-full">
            {filtered.map((design, i) => (
              <ProductCard key={design.id} design={design} index={i} className="w-full" />
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
