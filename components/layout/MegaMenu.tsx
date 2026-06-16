import Link from "next/link";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";
import { megaMenuCategories } from "@/lib/data/categories";
import { designs } from "@/lib/data";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const featuredDesign = designs.find((d) => d.id === "beside-table") ?? designs[0];

export function MegaMenu() {
  const secondaryCategories = megaMenuCategories.slice(1);

  return (
    <div className={`${PAGE_PADDING} pb-12 pt-8 w-full`}>
      <div className="flex gap-3 w-full">
        <div className="w-[300px] shrink-0 flex flex-col gap-12">
          <div className="border-t border-celeste-light pt-1.5 flex flex-col gap-1">
            <Link
              href="/catalogue"
              className="text-large text-celeste-lighter no-underline hover:opacity-70"
            >
              {fr.nav.allProducts}
            </Link>
            <Link
              href="/catalogue"
              className="text-large text-celeste-lighter no-underline hover:opacity-70"
            >
              {fr.nav.newArrivals}
            </Link>
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-mono-label text-celeste-lighter">{fr.nav.featured}</p>
            <PlaceholderImage className="w-[285px] h-[358px] mt-1" index={0} alt={featuredDesign.name} />
            <p className="text-medium text-celeste-lighter">{featuredDesign.name}</p>
            <Link
              href={`/designs/${featuredDesign.id}`}
              className="text-medium text-celeste-lighter no-underline hover:opacity-70"
            >
              Voir le design
            </Link>
          </div>
        </div>

        <div className="w-[300px] shrink-0">
          <div className="border-t border-celeste-light pt-1.5 flex flex-col gap-1">
            <Link
              href={megaMenuCategories[0].href}
              className="text-large text-celeste-lighter no-underline hover:opacity-70"
            >
              {megaMenuCategories[0].label}
            </Link>
            {megaMenuCategories[0].subcategories.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className="text-medium text-celeste-lighter opacity-80 no-underline hover:opacity-70"
              >
                {sub.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-8">
          {secondaryCategories.map((cat) => (
            <div key={cat.label} className="border-t border-celeste-light pt-1.5 flex gap-3">
              <div className="flex flex-col gap-1 w-[300px] shrink-0">
                <Link
                  href={cat.href}
                  className="text-large text-celeste-lighter no-underline hover:opacity-70"
                >
                  {cat.label}
                </Link>
                {cat.subcategories.slice(0, 2).map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="text-medium text-celeste-lighter opacity-80 no-underline hover:opacity-70"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-1 w-[300px] shrink-0">
                {cat.subcategories.slice(2).map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="text-medium text-celeste-lighter opacity-80 no-underline hover:opacity-70"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
              <Link
                href={cat.href}
                className="text-medium text-celeste-lighter flex items-center gap-3 shrink-0 hover:opacity-70 no-underline self-start"
              >
                <span>→</span>
                Voir tout
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
