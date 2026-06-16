import { cn } from "@/lib/utils";

export function Divider({
  className,
  dark,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <hr
      className={cn(
        "border-0 border-t border-solid",
        dark ? "border-divider-bistre" : "border-divider",
        className
      )}
    />
  );
}
