import type { CommunityItem } from "@/lib/data";
import { fr } from "@/lib/content/fr";

export function CommunityCaption({ item }: { item: CommunityItem }) {
  return (
    <p className="text-tiny text-bistre-light text-left w-full">
      {fr.galerie.madeAt} {item.workshop}, {item.city} {fr.galerie.by} {item.maker}.
    </p>
  );
}
