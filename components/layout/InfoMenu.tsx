import Link from "next/link";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";

export function InfoMenu() {
  return (
    <div className={`${PAGE_PADDING} pb-12 pt-8 w-full`}>
      <nav className="flex flex-col gap-1 max-w-[400px]">
        {fr.infoMenu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-large text-celeste-lighter no-underline hover:opacity-70"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
