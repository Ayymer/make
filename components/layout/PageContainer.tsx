import { cn } from "@/lib/utils";
import { PAGE_PADDING } from "@/lib/nav";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

export function PageContainer({
  children,
  className,
  narrow,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        PAGE_PADDING,
        "mx-auto w-full",
        narrow ? "max-w-[768px]" : "max-w-[1280px]",
        className
      )}
    >
      {children}
    </div>
  );
}
