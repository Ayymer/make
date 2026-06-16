import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";
import { megaMenuCategories } from "@/lib/data/categories";
import { designs } from "@/lib/data";

const linkLarge =
  "text-large text-celeste-lighter no-underline hover:opacity-70 transition-opacity";
const linkMedium =
  "text-medium text-celeste-lighter opacity-80 no-underline hover:opacity-70 transition-opacity";

const featuredDesign =
  designs.find((d) => d.id === "beside-table") ?? designs[0];

export function MegaMenu() {
  return (
    <div className={`${PAGE_PADDING} pb-12 pt-8 w-full`}>
      <div className="flex gap-3 w-full">
        <div className="w-[300px] shrink-0 flex flex-col gap-12">
          <div className="border-t border-celeste-light py-1.5 flex flex-col gap-1">
            <Link href="/catalogue" className={linkLarge}>
              {fr.nav.allShort}
            </Link>
            <Link href="/catalogue" className={linkLarge}>
              {fr.nav.newShort}
            </Link>
          </div>

          <div className="flex flex-col gap-1">
            <p className="font-mono-label text-celeste-lighter">{fr.nav.featured}</p>
            <PlaceholderImage
              className="w-[285px] h-[358px] mt-1"
              src={featuredDesign.images[0]}
              index={0}
              alt={featuredDesign.name}
            />
            <p className="text-medium text-celeste-lighter">{featuredDesign.name}</p>
            <Link
              href={`/designs/${featuredDesign.id}`}
              className="text-medium text-celeste-lighter no-underline hover:opacity-70 transition-opacity"
            >
              {fr.nav.viewDesign}
            </Link>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          {megaMenuCategories.map((cat) => (
            <div
              key={cat.label}
              className="border-t border-celeste-light py-1.5 flex gap-3 items-start"
            >
              <div className="w-[300px] shrink-0">
                <Link href={cat.href} className={linkLarge}>
                  {cat.label}
                </Link>
              </div>
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                {cat.subcategories.map((sub) => (
                  <Link key={sub.href} href={sub.href} className={linkMedium}>
                    {sub.label}
                  </Link>
                ))}
              </div>
              <Button
                variant="link"
                href={cat.href}
                className="text-medium text-celeste-lighter shrink-0 self-start"
              >
                {fr.nav.seeAll}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
