export interface CategorySubcategory {
  label: string;
  href: string;
}

export interface CategoryGroup {
  label: string;
  href: string;
  subcategories: CategorySubcategory[];
}

export const mainCategories = [
  { label: "All", value: "All", href: "/catalogue" },
  { label: "Furniture", value: "Furniture", href: "/catalogue?cat=Furniture" },
  { label: "Lighting", value: "Lighting", href: "/catalogue?cat=Lighting" },
  { label: "Decor", value: "Decor", href: "/catalogue?cat=Decor" },
  { label: "Storage", value: "Storage", href: "/catalogue?cat=Storage" },
  { label: "Accessories", value: "Accessories", href: "/catalogue?cat=Accessories" },
] as const;

export const megaMenuCategories: CategoryGroup[] = [
  {
    label: "Furniture",
    href: "/catalogue?cat=Furniture",
    subcategories: [
      { label: "Tables", href: "/catalogue?cat=Furniture&sub=Tables" },
      { label: "Seating", href: "/catalogue?cat=Furniture&sub=Seating" },
      { label: "Consoles", href: "/catalogue?cat=Furniture&sub=Consoles" },
      { label: "Storage units", href: "/catalogue?cat=Furniture&sub=Storage units" },
    ],
  },
  {
    label: "Lighting",
    href: "/catalogue?cat=Lighting",
    subcategories: [
      { label: "Pendant lights", href: "/catalogue?cat=Lighting&sub=Pendant lights" },
      { label: "Desk lamps", href: "/catalogue?cat=Lighting&sub=Desk lamps" },
      { label: "Wall lights", href: "/catalogue?cat=Lighting&sub=Wall lights" },
    ],
  },
  {
    label: "Decor",
    href: "/catalogue?cat=Decor",
    subcategories: [
      { label: "Ceramics", href: "/catalogue?cat=Decor&sub=Ceramics" },
      { label: "Textile", href: "/catalogue?cat=Decor&sub=Textile" },
      { label: "Mirrors", href: "/catalogue?cat=Decor&sub=Mirrors" },
      { label: "Wall accessories", href: "/catalogue?cat=Decor&sub=Wall accessories" },
    ],
  },
  {
    label: "Storage",
    href: "/catalogue?cat=Storage",
    subcategories: [
      { label: "Shelves", href: "/catalogue?cat=Storage&sub=Shelves" },
      { label: "Cabinets", href: "/catalogue?cat=Storage&sub=Cabinets" },
      { label: "Panels", href: "/catalogue?cat=Storage&sub=Panels" },
    ],
  },
  {
    label: "Accessories",
    href: "/catalogue?cat=Accessories",
    subcategories: [
      { label: "Organization", href: "/catalogue?cat=Accessories&sub=Organization" },
    ],
  },
];
