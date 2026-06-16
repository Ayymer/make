import { Header } from "./Header";
import { Footer } from "./Footer";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  headerOverlay?: boolean;
  className?: string;
  noFooter?: boolean;
}

export function PageShell({
  children,
  headerOverlay = false,
  className,
  noFooter,
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header overlay={headerOverlay} />
      <main
        className={cn(
          "flex-1 w-full bg-celeste-lighter",
          headerOverlay && "pt-0",
          className
        )}
      >
        {children}
      </main>
      {!noFooter && <Footer />}
    </div>
  );
}
