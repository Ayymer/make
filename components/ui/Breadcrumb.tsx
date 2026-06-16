import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d'Ariane" className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 && (
            <span className="text-tiny text-neutral-light" aria-hidden>/</span>
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="text-tiny text-neutral-light no-underline transition-colors duration-200 hover:text-neutral-darkest"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-tiny text-neutral-darkest">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
