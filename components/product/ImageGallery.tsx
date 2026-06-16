import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface ImageGalleryProps {
  count?: number;
}

export function ImageGallery({ count = 3 }: ImageGalleryProps) {
  return (
    <div className="flex flex-col gap-2 w-[694px] shrink-0">
      {Array.from({ length: count }).map((_, i) => (
        <PlaceholderImage
          key={i}
          className="h-[742px] w-full"
          index={i}
          alt={`Product image ${i + 1}`}
        />
      ))}
    </div>
  );
}
