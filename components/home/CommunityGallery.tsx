import Link from "next/link";
import { fr } from "@/lib/content/fr";
import { communityItems } from "@/lib/data";
import { PAGE_PADDING } from "@/lib/nav";

interface CommunityGalleryProps {
  preview?: boolean;
}

export function CommunityGallery({ preview = false }: CommunityGalleryProps) {
  const items = preview ? communityItems.slice(0, 2) : communityItems;

  if (!preview) {
    return (
      <section className={`${PAGE_PADDING} w-full pb-12`}>
        <div className="grid grid-cols-3 gap-3 w-full">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <p className="text-medium">{item.title}</p>
              <p className="text-tiny text-neutral-light">
                {fr.galerie.madeAt} {item.workshop}, {item.city} {fr.galerie.by} {item.maker}.
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={`${PAGE_PADDING} w-full flex flex-col gap-12 py-20`}>
      <div className="border-t border-neutral-light w-full" />
      <div className="flex flex-col gap-12 w-full">
        <p className="font-mono-label text-h5 max-w-[640px]">
          {fr.home.communityTitle}
        </p>

        <div className="flex gap-20 items-end w-full">
          <div className="flex gap-3 items-end">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col items-center gap-2">
                <div className="relative w-[420px] h-[440px] shrink-0 overflow-hidden rounded-[2px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <p className="text-tiny text-neutral-light text-center">
                  {fr.galerie.madeAt} {item.workshop}, {item.city} {fr.galerie.by} {item.maker}.
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/galerie"
            className="text-tiny text-neutral-light flex items-center gap-3 shrink-0 hover:opacity-70 no-underline pb-2"
          >
            <span>→</span>
            {fr.home.communityCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
