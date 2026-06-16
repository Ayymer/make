import designsData from "./designs.json";
import workshopsData from "./workshops.json";
import slotsData from "./slots.json";
import communityData from "./community.json";
import defaultStudioData from "./default-studio.json";
import type { Design, DesignStudio, Workshop, Slot } from "../types";

export interface CommunityItem {
  id: string;
  designId: string;
  image: string;
  workshop: string;
  city: string;
  maker: string;
  title: string;
}

type DesignJson = Omit<Design, "studio"> & { studio?: DesignStudio };

function withStudio(d: DesignJson): Design {
  return {
    ...d,
    studio: d.studio ?? (defaultStudioData as DesignStudio),
  };
}

export const designs = (designsData as DesignJson[]).map(withStudio);
export const workshops = workshopsData as Workshop[];
export const slots = slotsData as Slot[];
export const communityItems = communityData as CommunityItem[];

export function getDesignById(id: string): Design | undefined {
  return designs.find((d) => d.id === id);
}

export function getWorkshopById(id: string): Workshop | undefined {
  return workshops.find((w) => w.id === id);
}

export function getSlotsForWorkshop(workshopId: string): Slot[] {
  return slots.filter((s) => s.workshopId === workshopId && s.available);
}

export function getSlotCountForWorkshop(workshopId: string): number {
  return getSlotsForWorkshop(workshopId).length;
}

export function formatSessionPrice(price: number): string {
  return `${price}\u00a0€`;
}

export function getCommunityItemsForDesign(designId: string): CommunityItem[] {
  const forDesign = communityItems.filter((item) => item.designId === designId);
  if (forDesign.length > 0) return forDesign;
  return communityItems.slice(0, 4);
}
