import Link from "next/link";
import { fr } from "@/lib/content/fr";

interface InfoMenuProps {
  alignLeft: number;
}

export function InfoMenu({ alignLeft }: InfoMenuProps) {
  return (
    <div className="w-full pb-12 pt-8">
      <nav
        className="flex flex-col gap-1 text-left"
        style={{ paddingLeft: alignLeft }}
      >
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
