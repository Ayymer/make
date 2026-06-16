import { cn } from "@/lib/utils";

const hues = [
  "bg-[#d4cfc8]",
  "bg-[#c8c4bc]",
  "bg-[#bdb8ae]",
  "bg-[#b2aca0]",
  "bg-[#a8a194]",
  "bg-[#9d9688]",
  "bg-[#928b7c]",
  "bg-[#878070]",
];

export function PlaceholderImage({
  className,
  index = 0,
  alt = "",
}: {
  className?: string;
  index?: number;
  alt?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[2px] overflow-hidden",
        hues[index % hues.length],
        className
      )}
      role="img"
      aria-label={alt || "Image placeholder"}
    />
  );
}
