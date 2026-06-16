"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CommunityCaption } from "@/components/community/CommunityCaption";
import { CommunitySectionTitle } from "@/components/community/CommunitySectionTitle";
import type { CommunityItem } from "@/lib/data";
import { fr } from "@/lib/content/fr";

interface CommunityGalleryOverlayProps {
  items: CommunityItem[];
  open: boolean;
  onClose: () => void;
}

export function CommunityGalleryOverlay({
  items,
  open,
  onClose,
}: CommunityGalleryOverlayProps) {
  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label={fr.galerie.title}
    >
      <button
        type="button"
        className="absolute inset-0 bg-bistre/60 cursor-pointer"
        aria-label={fr.product.closeGallery}
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-[1200px] max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-6rem)] overflow-y-auto bg-celeste-lighter rounded-[2px] p-4 sm:p-8 flex flex-col gap-6 sm:gap-8"
      >
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-h5">{fr.galerie.title}</h2>
            <p className="text-medium text-bistre-light">{fr.galerie.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-medium text-neutral-darkest bg-transparent border-0 cursor-pointer hover:opacity-70 shrink-0"
          >
            {fr.product.closeGallery}
          </button>
        </div>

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
      </div>
    </div>
  );
}

interface ProductCommunityGalleryProps {
  items: CommunityItem[];
}

const galleryLinkClass =
  "text-tiny text-bistre shrink-0 hover:text-neutral-darkest transition-colors duration-200";

export function ProductCommunityGallery({ items }: ProductCommunityGalleryProps) {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const preview = items.slice(0, 2);

  if (preview.length === 0) return null;

  return (
    <>
      <section className="flex flex-col gap-12 w-full">
        <CommunitySectionTitle />

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start w-full">
          <div className="flex flex-col sm:flex-row gap-3 items-start w-full lg:w-auto">
            {preview.map((item) => (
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

          {items.length > preview.length && (
            <div className="flex lg:h-[440px] items-center shrink-0">
              <Button
                variant="link"
                type="button"
                onClick={() => setOverlayOpen(true)}
                className={galleryLinkClass}
              >
                {fr.product.communityGalleryCta}
              </Button>
            </div>
          )}
        </div>
      </section>

      <CommunityGalleryOverlay
        items={items}
        open={overlayOpen}
        onClose={() => setOverlayOpen(false)}
      />
    </>
  );
}
