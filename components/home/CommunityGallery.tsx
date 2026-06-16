import { Button } from "@/components/ui/Button";
import { CommunityCaption } from "@/components/community/CommunityCaption";
import { CommunitySectionTitle } from "@/components/community/CommunitySectionTitle";
import { fr } from "@/lib/content/fr";
import { communityItems } from "@/lib/data";
import { PAGE_PADDING } from "@/lib/nav";

interface CommunityGalleryProps {
  preview?: boolean;
}

const galleryLinkClass =
  "text-tiny text-bistre shrink-0 hover:text-neutral-darkest transition-colors duration-200";

export function CommunityGallery({ preview = false }: CommunityGalleryProps) {
  const items = preview ? communityItems.slice(0, 2) : communityItems;

  if (!preview) {
    return (
      <section className={`${PAGE_PADDING} w-full pb-12`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 items-start">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <p className="text-medium">{item.title}</p>
              <CommunityCaption item={item} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={`${PAGE_PADDING} w-full flex flex-col gap-12 py-12 lg:py-20`}>
      <div className="border-t border-divider w-full" />
      <div className="flex flex-col gap-12 w-full">
        <CommunitySectionTitle />

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start w-full">
          <div className="flex flex-col sm:flex-row gap-3 items-start w-full lg:w-auto">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-start gap-2 w-full sm:w-[calc(50%-6px)] lg:w-[420px] shrink-0"
              >
                <div className="relative h-[320px] sm:h-[400px] lg:h-[440px] w-full overflow-hidden rounded-[2px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <CommunityCaption item={item} />
              </div>
            ))}
          </div>

          <div className="flex lg:h-[440px] items-center shrink-0">
            <Button variant="link" href="/galerie" className={galleryLinkClass}>
              {fr.home.communityCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
