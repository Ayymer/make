export interface Design {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategory?: string;
  images: string[];
  description: string;
  materials: string;
  machines: string;
  difficulty: string;
  dimensions: string;
  estimatedTime: string;
  filesIncluded: string;
  machinesOptional?: string;
  studio: DesignStudio;
}

export interface DesignStudio {
  designBy: string;
  description: string;
  href?: string;
  imageIndex?: number;
  image?: string;
}

export interface Workshop {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string[];
  image: string;
  description: string;
  equipment: EquipmentItem[];
  sessionPrice: number;
  sessionPriceNote?: string;
}

export interface EquipmentItem {
  name: string;
  description: string;
}

export interface Slot {
  id: string;
  workshopId: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Booking {
  designId: string;
  workshopId: string;
  date: string;
  time: string;
  status: "confirmed";
  createdAt: string;
}

export interface RegisteredDesign {
  designId: string;
  workshopId: string;
  bookingId: string;
  registeredAt: string;
}
