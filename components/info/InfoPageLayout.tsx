import { PageShell } from "@/components/layout/PageShell";
import { PAGE_PADDING } from "@/lib/nav";
import { cn } from "@/lib/utils";

interface InfoPageLayoutProps {
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}

export function InfoPageLayout({ title, children, wide }: InfoPageLayoutProps) {
  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-12 w-full flex flex-col gap-12`}>
        <div className="border-t border-bistre pt-1.5 w-full">
          <h1 className="text-h3">{title}</h1>
        </div>
        <div className={cn("w-full", !wide && "max-w-[768px]")}>{children}</div>
      </div>
    </PageShell>
  );
}
