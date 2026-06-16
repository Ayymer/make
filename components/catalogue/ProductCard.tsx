import Link from "next/link";
import type { Design } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface ProductCardProps {
  design: Design;
  index?: number;
  className?: string;
}

export function ProductCard({ design, index = 0, className }: ProductCardProps) {
  return (
    <Link
      href={`/designs/${design.id}`}
      className={cn(
        "flex flex-col gap-1 w-[261px] no-underline text-neutral-darkest hover:opacity-80",
        className
      )}
    >
      <PlaceholderImage className="h-[240px] w-full" index={index} alt={design.name} />
      <p className="text-medium">{design.name}</p>
      <p className="text-tiny text-neutral-light">{design.category}</p>
    </Link>
  );
}
