import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { fr } from "@/lib/content/fr";
import type { DesignStudio } from "@/lib/types";

interface DesignStudioBannerProps {
  studio: DesignStudio;
}

export function DesignStudioBanner({ studio }: DesignStudioBannerProps) {
  const imageIndex = studio.imageIndex ?? 2;

  return (
    <section className="relative w-full aspect-[2/1] overflow-hidden rounded-[2px]">
      <PlaceholderImage
        className="absolute inset-0 h-full w-full"
        index={imageIndex}
        alt={studio.designBy}
      />
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div
          className="flex flex-col gap-2.5 p-6 w-full max-w-[min(100%,420px)] bg-[rgba(204,204,204,0.6)] text-[14px] leading-normal text-[#666]"
        >
          <p>
            {fr.product.designedByLine1}
            <br />
            {fr.product.designedByLine2} {studio.designBy}
          </p>
          <p>{studio.description}</p>
          {studio.href && (
            <Button
              variant="link"
              href={studio.href}
              className="text-[14px] text-[#666] self-start"
            >
              {fr.product.learnMoreStudio}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
