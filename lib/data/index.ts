import designsData from "./designs.json";
import workshopsData from "./workshops.json";
import slotsData from "./slots.json";
import communityData from "./community.json";
import type { Design, Workshop, Slot } from "../types";

export interface CommunityItem {
  id: string;
  image: string;
  workshop: string;
  city: string;
  maker: string;
  title: string;
}

export const designs = designsData as Design[];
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
