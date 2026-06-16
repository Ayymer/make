import { fr } from "@/lib/content/fr";
import type { BreadcrumbItem } from "@/components/ui/Breadcrumb";
import type { Design } from "@/lib/types";

export function getProductBreadcrumbs(design: Design): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: fr.catalogue.title, href: "/catalogue" },
    {
      label: design.category,
      href: `/catalogue?cat=${encodeURIComponent(design.category)}`,
    },
  ];

  if (design.subcategory) {
    items.push({
      label: design.subcategory,
      href: `/catalogue?cat=${encodeURIComponent(design.category)}&sub=${encodeURIComponent(design.subcategory)}`,
    });
  }

  items.push({ label: design.name });

  return items;
}
