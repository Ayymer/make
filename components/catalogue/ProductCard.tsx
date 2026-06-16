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
        "group flex flex-col gap-1 w-full max-w-full no-underline text-neutral-darkest",
        className
      )}
    >
      <div className="overflow-hidden rounded-[2px]">
        <PlaceholderImage
          className="h-[240px] w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          src={design.images[0]}
          index={index}
          alt={design.name}
        />
      </div>
      <p className="text-medium transition-colors duration-200 group-hover:text-bistre">
        {design.name}
      </p>
      <p className="text-tiny text-neutral-light">{design.category}</p>
    </Link>
  );
}
